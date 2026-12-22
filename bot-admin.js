// =========================================================
// قسم إدارة بوت الذكاء الاصطناعي (AI Bot Admin) - ملك البلايستيشن
// مربوط مباشرةً بـ Supabase Edge Function (smart-function)
// =========================================================
(() => {
  const STORAGE_BOT_SETTINGS = 'kop_ai_bot_settings_v1';
  const STORAGE_BOT_PRODUCTS = 'kop_ai_bot_products_v1';
  const STORAGE_BOT_ORDERS = 'kop_ai_bot_orders_v1';
  const STORAGE_BOT_SB = 'kop_ai_bot_supabase_v2';

  const DEFAULT_SB_CONFIG = {
    url: 'https://dvwnvebrqiztaekpwwtg.supabase.co',
    functionUrl: 'https://dvwnvebrqiztaekpwwtg.supabase.co/functions/v1/smart-function',
    key: ''
  };

  const DEFAULT_BOT_SETTINGS = {
    enabled: true,
    storeName: 'مركز ملك البلايستيشن (King Of Playstation)',
    address: 'دمشق - البحصة - خلف فندق كريستال (لا يوجد فروع أخرى)',
    hours: 'يومياً من 10:30 صباحاً حتى 9:30 مساءً (عدا الجمعة)',
    whatsapp: '963967688822',
    promoText: 'خصم 15% عند تحميل 5 ألعاب و25% عند 10 ألعاب • توصيل متاح ضمن دمشق والمحافظات.',
    tone: 'ودود، سريع، باللهجة السورية المحترمة، مختصر ومباشر مع ذكر السعر والتوفر بوضوح.',
    extraPrompt: 'أكد دائماً للزبون أن ملك البلايستيشن غير ملك الألعاب، وأن جميع الأجهزة مكفولة.'
  };

  const DEFAULT_BOT_PRODUCTS = [
    { id: 'p1', name: 'PlayStation 5 Slim (Disc Edition)', category: 'أجهزة', price: 540, stock: 'available', note: 'جديد بالكرتونة مع يد أصلية وكفالة' },
    { id: 'p2', name: 'PlayStation 5 Slim (Digital)', category: 'أجهزة', price: 475, stock: 'available', note: 'نسخة ديجيتال 1TB' },
    { id: 'p3', name: 'PlayStation 4 Pro 1TB (معدّل 9.00/11.00)', category: 'أجهزة', price: 290, stock: 'low', note: 'نظافة ممتازة مع ألعاب مجانية' },
    { id: 'p4', name: 'يد تحكم PS5 DualSense أصلية', category: 'إكسسوارات', price: 72, stock: 'available', note: 'متوفر أبيض / أسود / أحمر' },
    { id: 'p5', name: 'Dell Precision 3550 / i7', category: 'لابتوبات', price: 420, stock: 'available', note: 'مناسب للأعمال والتصميم، رام 16GB و SSD 512GB' },
    { id: 'p6', name: 'شحن رصيد ستور أمريكي 50$', category: 'بطاقات وألعاب', price: 52, stock: 'available', note: 'تسليم فوري للكود' }
  ];

  const DEFAULT_BOT_ORDERS = [
    { id: 'BOT-101', customer: 'أحمد العلي', phone: '0933112233', item: 'PlayStation 5 Slim (Disc Edition)', status: 'new', source: 'Instagram AI', time: 'منذ 12 دقيقة' },
    { id: 'BOT-102', customer: 'كريم الشامي', phone: '0944556677', item: 'يد تحكم PS5 DualSense أصلية', status: 'contacted', source: 'Instagram AI', time: 'منذ ساعة' }
  ];

  function load(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; }
  }
  function save(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  }
  function escHtml(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function notify(msg) {
    if (typeof window.showToast === 'function') return window.showToast(msg);
    alert(msg);
  }

  let botSettings = { ...DEFAULT_BOT_SETTINGS, ...load(STORAGE_BOT_SETTINGS, {}) };
  let botProducts = load(STORAGE_BOT_PRODUCTS, DEFAULT_BOT_PRODUCTS);
  let botOrders = load(STORAGE_BOT_ORDERS, DEFAULT_BOT_ORDERS);
  let sbConfig = { ...DEFAULT_SB_CONFIG, ...load(STORAGE_BOT_SB, {}) };

  let subTab = 'control';
  let prodSearch = '';
  let prodCat = 'الكل';
  let simSessionId = 'admin_test_' + Date.now();
  let simLoading = false;
  let simMessages = [
    { from: 'bot', text: 'المحاكي مربوط الآن مباشرةً بـ AI مركز ملك البلايستيشن (smart-function). ابعت أي رسالة وجربه!' }
  ];

  function updateBotBadge() {
    const badge = document.getElementById('botTabBadge');
    if (badge) badge.textContent = botOrders.filter(o => o.status === 'new').length;
  }

  function extractAiReply(data) {
    if (typeof data === 'string') return data;
    if (!data || typeof data !== 'object') return 'وصل رد فارغ من البوت.';
    return (
      data.reply ||
      data.response ||
      data.answer ||
      data.text ||
      data.message ||
      data.output ||
      data.data?.reply ||
      data.data?.text ||
      JSON.stringify(data, null, 2)
    );
  }

  async function askRealAiBot(userText) {
    if (!botSettings.enabled) {
      return 'البوت متوقف حالياً من لوحة التحكم (الرد التلقائي معطّل).';
    }

    const endpoint = (sbConfig.functionUrl || DEFAULT_SB_CONFIG.functionUrl).trim();
    const headers = { 'Content-Type': 'application/json' };
    if (sbConfig.key) {
      headers['apikey'] = sbConfig.key;
      headers['Authorization'] = `Bearer ${sbConfig.key}`;
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          message: userText,
          session_id: simSessionId,
          user_id: simSessionId,
          source: 'admin_simulator'
        })
      });

      const raw = await res.text();
      let parsed = raw;
      try { parsed = JSON.parse(raw); } catch {}

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          return 'خطأ صلاحية (401/403): أدخل مفتاح Supabase Anon Key في قسم إعدادات Supabase بالأسفل، أو تأكد من تعطيل Verify JWT في دالة smart-function.';
        }
        return `خطأ من الخادم (${res.status}): ${extractAiReply(parsed)}`;
      }

      return extractAiReply(parsed);
    } catch (err) {
      return 'تعذر الاتصال بدالة smart-function على Supabase. تأكد من الإنترنت أو من تفعيل CORS داخل Edge Function.';
    }
  }

  function buildExportPayload() {
    return {
      updated_at: new Date().toISOString(),
      settings: botSettings,
      products: botProducts
    };
  }

  async function pullFromSupabase() {
    if (!sbConfig.url || !sbConfig.key) {
      notify('أدخل مفتاح Supabase Anon Key أولاً من إعدادات Supabase بالأسفل');
      return;
    }
    const base = sbConfig.url.replace(/\/+$/, '');
    const headers = {
      apikey: sbConfig.key,
      Authorization: `Bearer ${sbConfig.key}`
    };
    try {
      const [r1, r2] = await Promise.all([
        fetch(`${base}/rest/v1/ai_settings?select=*&limit=1`, { headers }),
        fetch(`${base}/rest/v1/ai_products?select=*`, { headers })
      ]);
      if (!r1.ok || !r2.ok) throw new Error('HTTP error');
      const sData = await r1.json();
      const pData = await r2.json();
      if (Array.isArray(sData) && sData[0]) {
        botSettings = { ...botSettings, ...sData[0] };
        save(STORAGE_BOT_SETTINGS, botSettings);
      }
      if (Array.isArray(pData) && pData.length) {
        botProducts = pData;
        save(STORAGE_BOT_PRODUCTS, botProducts);
      }
      notify('تم جلب إعدادات ومنتجات البوت من Supabase بنجاح');
      renderBotSection();
    } catch {
      notify('تعذر الجلب من Supabase — تأكد من Anon Key وصلاحيات الجداول');
    }
  }

  async function syncToSupabase() {
    if (!sbConfig.url || !sbConfig.key) {
      notify('أدخل مفتاح Supabase Anon Key أولاً من إعدادات Supabase بالأسفل');
      return;
    }
    const base = sbConfig.url.replace(/\/+$/, '');
    const headers = {
      apikey: sbConfig.key,
      Authorization: `Bearer ${sbConfig.key}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates'
    };
    try {
      const r1 = await fetch(`${base}/rest/v1/ai_settings`, {
        method: 'POST',
        headers,
        body: JSON.stringify([{ id: 1, ...botSettings, updated_at: new Date().toISOString() }])
      });
      const r2 = await fetch(`${base}/rest/v1/ai_products`, {
        method: 'POST',
        headers,
        body: JSON.stringify(botProducts)
      });
      if (!r1.ok || !r2.ok) throw new Error('HTTP error');
      notify('تمت المزامنة مع Supabase بنجاح');
    } catch {
      notify('تعذرت المزامنة — تأكد من Anon Key وصلاحيات RLS في Supabase');
    }
  }

  function renderBotSection() {
    const root = document.getElementById('tabBot');
    if (!root) return;

    const activeCount = botProducts.filter(p => p.stock !== 'out').length;
    const newOrdersCount = botOrders.filter(o => o.status === 'new').length;
    updateBotBadge();

    root.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
        <div class="bg-[#121824] border ${botSettings.enabled ? 'border-emerald-500/35' : 'border-red-500/35'} rounded-lg px-4 py-3 flex items-center justify-between gap-2">
          <div>
            <span class="block text-[11px] font-bold text-slate-400">حالة بوت الـ AI</span>
            <span class="text-sm font-black ${botSettings.enabled ? 'text-emerald-400' : 'text-red-400'}">${botSettings.enabled ? 'شغّال (متصل بـ AI)' : 'متوقف مؤقتاً'}</span>
          </div>
          <button id="botToggleMaster" type="button" class="px-3 py-1.5 rounded-md text-xs font-extrabold ${botSettings.enabled ? 'bg-red-500/15 text-red-400 border border-red-500/30 hover:bg-red-500/25' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/35 hover:bg-emerald-500/30'} transition">
            ${botSettings.enabled ? 'إيقاف' : 'تشغيل'}
          </button>
        </div>

        <div class="bg-[#121824] border border-white/10 rounded-lg px-4 py-3 flex items-center justify-between">
          <span class="text-xs font-bold text-slate-400">منتجات البوت المتوفرة</span>
          <span class="text-xl font-black text-white tabular-nums">${activeCount} / ${botProducts.length}</span>
        </div>

        <div class="bg-[#121824] border border-white/10 rounded-lg px-4 py-3 flex items-center justify-between">
          <span class="text-xs font-bold text-slate-400">طلبات البوت الجديدة</span>
          <span class="text-xl font-black text-[#FFD600] tabular-nums">${newOrdersCount}</span>
        </div>

        <div class="bg-[#121824] border border-white/10 rounded-lg px-3 py-2.5 flex items-center justify-between gap-1.5">
          <button id="botPullSbBtn" type="button" class="flex-1 py-2 px-2 rounded-md bg-[#182030] hover:bg-[#1E283B] border border-white/10 text-slate-200 text-[11px] font-extrabold flex items-center justify-center gap-1 transition" title="جلب البيانات من Supabase">
            <i data-lucide="cloud-download" class="w-3.5 h-3.5"></i>
            <span>جلب</span>
          </button>
          <button id="botSyncSbBtn" type="button" class="flex-1 py-2 px-2 rounded-md bg-[#008FE5] hover:bg-[#006DB3] text-white text-[11px] font-extrabold flex items-center justify-center gap-1 transition" title="حفظ ومزامنة مع Supabase">
            <i data-lucide="database" class="w-3.5 h-3.5"></i>
            <span>مزامنة</span>
          </button>
          <button id="botExportJsonBtn" type="button" class="py-2 px-2.5 rounded-md bg-[#182030] hover:bg-[#1E283B] border border-white/10 text-[#FFD600] text-[11px] font-extrabold flex items-center justify-center transition" title="تصدير JSON">
            <i data-lucide="download" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>

      <div class="bg-[#121824] border border-white/10 rounded-lg p-2 flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5">
          <button type="button" data-botsub="control" class="bot-sub-btn px-3.5 py-1.5 rounded-md text-xs font-extrabold transition ${subTab === 'control' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:text-white'}">التحكم بالبوت والمحاكي المباشر</button>
          <button type="button" data-botsub="products" class="bot-sub-btn px-3.5 py-1.5 rounded-md text-xs font-extrabold transition ${subTab === 'products' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:text-white'}">منتجات وأسعار البوت (${botProducts.length})</button>
          <button type="button" data-botsub="orders" class="bot-sub-btn px-3.5 py-1.5 rounded-md text-xs font-extrabold transition ${subTab === 'orders' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:text-white'}">طلبات البوت (${botOrders.length})</button>
        </div>
        <button id="botCopyJsonBtn" type="button" class="px-3 py-1.5 rounded-md bg-[#0B0F17] border border-white/10 text-[11px] font-bold text-slate-300 hover:text-white flex items-center gap-1.5 transition">
          <i data-lucide="copy" class="w-3.5 h-3.5"></i>
          <span>نسخ JSON لـ UChat</span>
        </button>
      </div>

      <div id="botSubBody"></div>
    `;

    const subBody = document.getElementById('botSubBody');
    if (subTab === 'control') renderControlSubTab(subBody);
    else if (subTab === 'products') renderProductsSubTab(subBody);
    else renderOrdersSubTab(subBody);

    bindTopEvents();
    if (window.lucide) window.lucide.createIcons();
  }

  function renderControlSubTab(container) {
    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <form id="botSettingsForm" class="lg:col-span-7 bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3 text-xs">
          <h3 class="text-sm font-extrabold text-[#FFD600]">تعليمات ومعلومات بوت الذكاء الاصطناعي</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-slate-300 mb-1">اسم المركز</label>
              <input id="bsName" type="text" value="${escHtml(botSettings.storeName)}" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold" />
            </div>
            <div>
              <label class="block font-bold text-slate-300 mb-1">رقم واتساب التحويل</label>
              <input id="bsWa" type="text" dir="ltr" value="${escHtml(botSettings.whatsapp)}" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold tabular-nums" />
            </div>
          </div>
          <div>
            <label class="block font-bold text-slate-300 mb-1">العنوان</label>
            <input id="bsAddress" type="text" value="${escHtml(botSettings.address)}" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white" />
          </div>
          <div>
            <label class="block font-bold text-slate-300 mb-1">أوقات الدوام</label>
            <input id="bsHours" type="text" value="${escHtml(botSettings.hours)}" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white" />
          </div>
          <div>
            <label class="block font-bold text-slate-300 mb-1">العروض الحالية (يذكرها البوت تلقائياً)</label>
            <textarea id="bsPromo" rows="2" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white">${escHtml(botSettings.promoText)}</textarea>
          </div>
          <div>
            <label class="block font-bold text-slate-300 mb-1">أسلوب الرد وتعليمات إضافية للـ AI</label>
            <textarea id="bsPrompt" rows="2" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white">${escHtml(botSettings.extraPrompt)}</textarea>
          </div>

          <details class="bg-[#0B0F17] border border-white/10 rounded-md p-3" open>
            <summary class="cursor-pointer font-extrabold text-emerald-400">إعدادات الربط المباشر مع Supabase و smart-function</summary>
            <div class="space-y-2.5 mt-3">
              <div>
                <label class="block text-[11px] font-bold text-slate-400 mb-1">رابط دالة الـ AI (Edge Function)</label>
                <input id="sbFnInput" type="url" dir="ltr" value="${escHtml(sbConfig.functionUrl)}" class="w-full px-3 py-2 rounded-md bg-[#121824] border border-white/15 text-white text-xs" />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label class="block text-[11px] font-bold text-slate-400 mb-1">رابط مشروع Supabase</label>
                  <input id="sbUrlInput" type="url" dir="ltr" value="${escHtml(sbConfig.url)}" class="w-full px-3 py-2 rounded-md bg-[#121824] border border-white/15 text-white text-xs" />
                </div>
                <div>
                  <label class="block text-[11px] font-bold text-slate-400 mb-1">Supabase Anon Key</label>
                  <input id="sbKeyInput" type="password" dir="ltr" placeholder="eyJhbGci..." value="${escHtml(sbConfig.key)}" class="w-full px-3 py-2 rounded-md bg-[#121824] border border-white/15 text-white text-xs" />
                </div>
              </div>
            </div>
          </details>

          <button type="submit" class="w-full py-2.5 rounded-md bg-[#FFD600] hover:bg-yellow-300 text-[#0B0F17] font-extrabold text-xs transition">
            حفظ الإعدادات
          </button>
        </form>

        <div class="lg:col-span-5 bg-[#121824] border border-white/10 rounded-lg overflow-hidden flex flex-col h-[535px]">
          <div class="px-4 py-3 bg-[#0B0F17] border-b border-white/10 flex items-center justify-between">
            <div>
              <h3 class="text-xs font-extrabold text-white flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
                <span>تجربة الـ AI الحقيقي (smart-function)</span>
              </h3>
              <p class="text-[10px] text-slate-400">متصل مباشرةً بالبوت الذي درّبته على Supabase</p>
            </div>
            <button id="simResetBtn" type="button" class="text-[11px] font-bold text-slate-400 hover:text-white">محادثة جديدة</button>
          </div>
          <div id="simChatBox" class="flex-1 p-3 overflow-y-auto space-y-2.5 text-xs">
            ${simMessages.map(m => `
              <div class="flex ${m.from === 'user' ? 'justify-start' : 'justify-end'}">
                <div class="max-w-[88%] px-3 py-2 whitespace-pre-line leading-relaxed ${m.from === 'user' ? 'bot-bubble-user font-bold' : 'bot-bubble-ai'}">${escHtml(m.text)}</div>
              </div>
            `).join('')}
            ${simLoading ? `
              <div class="flex justify-end">
                <div class="px-3 py-2 bot-bubble-ai text-slate-400 italic">جاري الرد من الـ AI...</div>
              </div>
            ` : ''}
          </div>
          <form id="simForm" class="p-2.5 bg-[#0B0F17] border-t border-white/10 flex gap-2">
            <input id="simInput" type="text" required ${simLoading ? 'disabled' : ''} placeholder="اكتب رسالتك وجرّب رد الـ AI الحقيقي..." class="flex-1 px-3 py-2 rounded-md bg-[#121824] border border-white/15 text-xs text-white focus:outline-none focus:border-[#008FE5] disabled:opacity-60" />
            <button type="submit" ${simLoading ? 'disabled' : ''} class="px-3.5 py-2 rounded-md bg-[#008FE5] hover:bg-[#006DB3] text-white text-xs font-extrabold transition disabled:opacity-60">إرسال</button>
          </form>
        </div>
      </div>
    `;

    const chatBox = document.getElementById('simChatBox');
    if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;

    document.getElementById('botSettingsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      botSettings.storeName = document.getElementById('bsName').value.trim();
      botSettings.whatsapp = document.getElementById('bsWa').value.trim();
      botSettings.address = document.getElementById('bsAddress').value.trim();
      botSettings.hours = document.getElementById('bsHours').value.trim();
      botSettings.promoText = document.getElementById('bsPromo').value.trim();
      botSettings.extraPrompt = document.getElementById('bsPrompt').value.trim();
      sbConfig = {
        url: document.getElementById('sbUrlInput').value.trim() || DEFAULT_SB_CONFIG.url,
        functionUrl: document.getElementById('sbFnInput').value.trim() || DEFAULT_SB_CONFIG.functionUrl,
        key: document.getElementById('sbKeyInput').value.trim()
      };
      save(STORAGE_BOT_SETTINGS, botSettings);
      save(STORAGE_BOT_SB, sbConfig);
      notify('تم حفظ إعدادات البوت والربط');
      renderBotSection();
    });

    document.getElementById('simForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (simLoading) return;
      const inp = document.getElementById('simInput');
      const txt = inp.value.trim();
      if (!txt) return;
      simMessages.push({ from: 'user', text: txt });
      inp.value = '';
      simLoading = true;
      renderBotSection();

      const reply = await askRealAiBot(txt);
      simMessages.push({ from: 'bot', text: reply });
      simLoading = false;
      renderBotSection();
      document.getElementById('simInput')?.focus();
    });

    document.getElementById('simResetBtn').addEventListener('click', () => {
      simSessionId = 'admin_test_' + Date.now();
      simMessages = [{ from: 'bot', text: 'تم بدء محادثة جديدة مع الـ AI. ابعت أي رسالة للتجربة!' }];
      renderBotSection();
    });
  }

  function renderProductsSubTab(container) {
    const cats = ['الكل', 'أجهزة', 'لابتوبات', 'إكسسوارات', 'بطاقات وألعاب'];
    const filtered = botProducts.filter(p => {
      const okCat = prodCat === 'الكل' || p.category === prodCat;
      const okQ = !prodSearch || (p.name || '').toLowerCase().includes(prodSearch.toLowerCase()) || (p.note || '').toLowerCase().includes(prodSearch.toLowerCase());
      return okCat && okQ;
    });

    container.innerHTML = `
      <div class="space-y-4">
        <form id="botAddProdForm" class="bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3 text-xs">
          <h3 class="text-sm font-extrabold text-[#FFD600]">+ إضافة منتج لقاعدة بيانات البوت</h3>
          <div class="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
            <input id="bpName" type="text" required placeholder="اسم المنتج (مثال: PS5 Pro)" class="sm:col-span-2 px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold" />
            <select id="bpCat" class="px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold">
              <option value="أجهزة">أجهزة</option>
              <option value="لابتوبات">لابتوبات</option>
              <option value="إكسسوارات">إكسسوارات</option>
              <option value="بطاقات وألعاب">بطاقات وألعاب</option>
            </select>
            <input id="bpPrice" type="number" step="0.5" min="0" required placeholder="السعر ($)" class="px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold tabular-nums" />
            <select id="bpStock" class="px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold">
              <option value="available">متوفر</option>
              <option value="low">كمية محدودة</option>
              <option value="out">نفذت الكمية</option>
            </select>
          </div>
          <div class="flex flex-wrap gap-2.5">
            <input id="bpNote" type="text" placeholder="ملاحظة يذكرها البوت للزبون (الكفالة، المواصفات...)" class="flex-1 min-w-[200px] px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white" />
            <button type="submit" class="px-5 py-2 rounded-md bg-[#008FE5] hover:bg-[#006DB3] text-white font-extrabold transition">إضافة المنتج</button>
          </div>
        </form>

        <div class="bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">
              ${cats.map(c => `<button type="button" data-bpcat="${escHtml(c)}" class="bp-cat-btn px-3 py-1 rounded-md text-xs font-bold transition ${prodCat === c ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:text-white'}">${escHtml(c)}</button>`).join('')}
            </div>
            <input id="bpSearch" type="text" value="${escHtml(prodSearch)}" placeholder="بحث بالمنتجات..." class="px-3 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-xs text-white min-w-[180px]" />
          </div>

          <div class="space-y-2">
            ${filtered.map(p => `
              <div class="bg-[#0B0F17] border border-white/10 rounded-md p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div class="min-w-[200px] flex-1">
                  <div class="flex items-center gap-2">
                    <span class="font-extrabold text-white">${escHtml(p.name)}</span>
                    <span class="px-2 py-0.5 rounded bg-white/5 text-[10px] font-bold text-slate-300">${escHtml(p.category || 'عام')}</span>
                  </div>
                  <p class="text-[11px] text-slate-400 mt-0.5">${escHtml(p.note || 'بدون ملاحظات')}</p>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <div class="flex items-center gap-1 bg-[#121824] border border-white/15 rounded-md px-2 py-1">
                    <input type="number" step="0.5" value="${p.price}" data-bpprice="${escHtml(p.id)}" class="bp-price-inp w-16 bg-transparent text-center font-black text-[#FFD600] tabular-nums focus:outline-none" />
                    <span class="text-slate-400 font-bold">$</span>
                  </div>
                  <select data-bpstock="${escHtml(p.id)}" class="bp-stock-sel px-2.5 py-1.5 rounded-md bg-[#121824] border border-white/15 text-xs font-bold ${p.stock === 'available' ? 'text-emerald-400' : p.stock === 'low' ? 'text-[#FFD600]' : 'text-red-400'}">
                    <option value="available" ${p.stock === 'available' ? 'selected' : ''}>متوفر</option>
                    <option value="low" ${p.stock === 'low' ? 'selected' : ''}>كمية محدودة</option>
                    <option value="out" ${p.stock === 'out' ? 'selected' : ''}>نفذت الكمية</option>
                  </select>
                  <button type="button" data-bpdel="${escHtml(p.id)}" class="bp-del-btn px-2.5 py-1.5 rounded-md bg-red-500/15 text-red-400 hover:bg-red-500/25 font-bold transition">حذف</button>
                </div>
              </div>
            `).join('') || '<p class="text-center text-xs text-slate-400 py-6">لا توجد منتجات مطابقة</p>'}
          </div>
        </div>
      </div>
    `;

    document.getElementById('botAddProdForm').addEventListener('submit', (e) => {
      e.preventDefault();
      botProducts.unshift({
        id: 'p_' + Date.now(),
        name: document.getElementById('bpName').value.trim(),
        category: document.getElementById('bpCat').value,
        price: Number(document.getElementById('bpPrice').value) || 0,
        stock: document.getElementById('bpStock').value,
        note: document.getElementById('bpNote').value.trim()
      });
      save(STORAGE_BOT_PRODUCTS, botProducts);
      notify('تمت إضافة المنتج — اضغط "مزامنة" لحفظه في Supabase');
      renderBotSection();
    });

    document.getElementById('bpSearch').addEventListener('input', (e) => {
      prodSearch = e.target.value;
      renderProductsSubTab(container);
    });

    container.querySelectorAll('.bp-cat-btn').forEach(b => {
      b.addEventListener('click', () => {
        prodCat = b.dataset.bpcat;
        renderProductsSubTab(container);
      });
    });

    container.querySelectorAll('.bp-price-inp').forEach(inp => {
      inp.addEventListener('change', () => {
        const item = botProducts.find(x => String(x.id) === String(inp.dataset.bpprice));
        if (item) {
          item.price = Number(inp.value) || 0;
          save(STORAGE_BOT_PRODUCTS, botProducts);
          notify('تم تحديث السعر');
        }
      });
    });

    container.querySelectorAll('.bp-stock-sel').forEach(sel => {
      sel.addEventListener('change', () => {
        const item = botProducts.find(x => String(x.id) === String(sel.dataset.bpstock));
        if (item) {
          item.stock = sel.value;
          save(STORAGE_BOT_PRODUCTS, botProducts);
          notify('تم تحديث حالة التوفر');
          renderBotSection();
        }
      });
    });

    container.querySelectorAll('.bp-del-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        botProducts = botProducts.filter(x => String(x.id) !== String(btn.dataset.bpdel));
        save(STORAGE_BOT_PRODUCTS, botProducts);
        notify('تم حذف المنتج');
        renderBotSection();
      });
    });
  }

  function renderOrdersSubTab(container) {
    container.innerHTML = `
      <div class="bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-extrabold text-white">طلبات الزبائن الواردة من البوت</h3>
          <button id="botAddDemoOrdBtn" type="button" class="px-3 py-1.5 rounded-md bg-[#182030] border border-white/10 text-xs font-bold text-[#FFD600] hover:bg-[#1E283B] transition">+ طلب بوت تجريبي</button>
        </div>
        <div class="space-y-2.5">
          ${botOrders.map(o => `
            <div class="bg-[#0B0F17] border border-white/10 rounded-md p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="px-2 py-0.5 rounded bg-[#121824] border border-[#FFD600]/40 text-[#FFD600] font-black tabular-nums" dir="ltr">${escHtml(o.id)}</span>
                  <span class="font-extrabold text-white">${escHtml(o.customer)}</span>
                  <span class="text-slate-400 tabular-nums" dir="ltr">${escHtml(o.phone)}</span>
                  <span class="text-[10px] text-slate-500">${escHtml(o.time)}</span>
                </div>
                <p class="text-slate-300 font-bold mt-1">${escHtml(o.item)}</p>
              </div>
              <div class="flex items-center gap-2">
                <select data-bordst="${escHtml(o.id)}" class="bot-ord-st px-2.5 py-1.5 rounded-md bg-[#121824] border border-white/15 font-bold ${o.status === 'new' ? 'text-[#FFD600]' : o.status === 'contacted' ? 'text-[#008FE5]' : 'text-emerald-400'}">
                  <option value="new" ${o.status === 'new' ? 'selected' : ''}>جديد</option>
                  <option value="contacted" ${o.status === 'contacted' ? 'selected' : ''}>تم التواصل</option>
                  <option value="done" ${o.status === 'done' ? 'selected' : ''}>مكتمل</option>
                </select>
                <a target="_blank" rel="noopener noreferrer" href="https://wa.me/${escHtml(o.phone.replace(/^0/, '963'))}?text=${encodeURIComponent('مرحباً ' + o.customer + '، بخصوص طلبك من مركز ملك البلايستيشن: ' + o.item)}" class="px-3 py-1.5 rounded-md bg-[#25D366]/15 border border-[#25D366]/35 text-[#4ADE80] font-extrabold hover:bg-[#25D366]/25 transition">واتساب</a>
                <button type="button" data-borddel="${escHtml(o.id)}" class="bot-ord-del px-2.5 py-1.5 rounded-md bg-red-500/15 text-red-400 font-bold transition">حذف</button>
              </div>
            </div>
          `).join('') || '<p class="text-center text-xs text-slate-400 py-6">لا توجد طلبات من البوت حالياً</p>'}
        </div>
      </div>
    `;

    document.getElementById('botAddDemoOrdBtn').addEventListener('click', () => {
      const sample = botProducts[0]?.name || 'PlayStation 5 Slim';
      botOrders.unshift({
        id: 'BOT-' + Math.floor(200 + Math.random() * 799),
        customer: 'زبون إنستغرام',
        phone: '0938001122',
        item: sample,
        status: 'new',
        source: 'Instagram AI',
        time: 'الآن'
      });
      save(STORAGE_BOT_ORDERS, botOrders);
      renderBotSection();
    });

    container.querySelectorAll('.bot-ord-st').forEach(sel => {
      sel.addEventListener('change', () => {
        const o = botOrders.find(x => x.id === sel.dataset.bordst);
        if (o) {
          o.status = sel.value;
          save(STORAGE_BOT_ORDERS, botOrders);
          notify('تم تحديث حالة الطلب');
          renderBotSection();
        }
      });
    });

    container.querySelectorAll('.bot-ord-del').forEach(btn => {
      btn.addEventListener('click', () => {
        botOrders = botOrders.filter(x => x.id !== btn.dataset.borddel);
        save(STORAGE_BOT_ORDERS, botOrders);
        renderBotSection();
      });
    });
  }

  function bindTopEvents() {
    document.getElementById('botToggleMaster')?.addEventListener('click', () => {
      botSettings.enabled = !botSettings.enabled;
      save(STORAGE_BOT_SETTINGS, botSettings);
      notify(botSettings.enabled ? 'تم تشغيل بوت الـ AI' : 'تم إيقاف بوت الـ AI');
      renderBotSection();
    });

    document.querySelectorAll('.bot-sub-btn').forEach(b => {
      b.addEventListener('click', () => {
        subTab = b.dataset.botsub;
        renderBotSection();
      });
    });

    document.getElementById('botExportJsonBtn')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(buildExportPayload(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'kop-ai-bot-config.json';
      a.click();
      notify('تم تنزيل ملف إعدادات البوت JSON');
    });

    document.getElementById('botCopyJsonBtn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(JSON.stringify(buildExportPayload(), null, 2));
        notify('تم نسخ JSON للحافظة');
      } catch {
        notify('تعذر النسخ التلقائي');
      }
    });

    document.getElementById('botPullSbBtn')?.addEventListener('click', pullFromSupabase);
    document.getElementById('botSyncSbBtn')?.addEventListener('click', syncToSupabase);
  }

  window.renderBotSection = renderBotSection;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateBotBadge);
  } else {
    updateBotBadge();
  }
})();
