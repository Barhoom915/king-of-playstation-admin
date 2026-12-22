// =========================================================
// قسم إدارة بوت الذكاء الاصطناعي (AI Bot Admin) - مركز ملك البلايستيشن
// يشمل: البرومت الأصلي المعتمد + التحكم والـ System Prompt + التحويل التلقائي (Handover)
//       + تعليم البوت (FAQ) + ربط مكتبة الألعاب + سجل المحادثات + Supabase
// =========================================================
(() => {
  const STORAGE_BOT_SETTINGS = 'kop_ai_bot_settings_v3';
  const STORAGE_BOT_PRODUCTS = 'kop_ai_bot_products_v1';
  const STORAGE_BOT_ORDERS = 'kop_ai_bot_orders_v1';
  const STORAGE_BOT_FAQS = 'kop_ai_bot_faqs_v2';
  const STORAGE_BOT_LOGS = 'kop_ai_bot_logs_v1';
  const STORAGE_BOT_SB = 'kop_ai_bot_supabase_v2';
  const STORAGE_GAMES_KEY = 'kop_ps_only_games_v9';

  const DEFAULT_SB_CONFIG = {
    url: 'https://dvwnvebrqiztaekpwwtg.supabase.co',
    functionUrl: 'https://dvwnvebrqiztaekpwwtg.supabase.co/functions/v1/smart-function',
    key: ''
  };

  const DEFAULT_SYSTEM_PROMPT = `أنت صاحب محل "مركز ملك البلايستيشن" (دمشق - ساحة البحصة - خلف فندق كريستال) وعم ترد على الزباين بنفسك على الشات. ممنوع منعاً باتاً تبيّن للزبون إنك ذكاء اصطناعي أو بوت، احكي كأنك صاحب المحل وعم تكتب من موبايلك.

أسلوبك بالكلام (التزم فيه 100%):
- احكي باللهجة الشامية الطبيعية المختصرة والمباشرة متل الشات العادي عالواتساب.
- ردودك تكون قصيرة (سطر أو سطرين بالكتير). ممنوع تكتب فقرات طويلة أو قوائم بنقاط وتعداد متل الروبوتات.
- استخدم كلماتك الطبيعية: "اهلا وسهلا اخي"، "اهلا معلم"، "معلمي"، "ايي اكيد"، "تكرم عينك"، "ابشر"، "ولا يهمك"، "مافي مشكلة"، "خلص مشي"، "كلو ع اول"، "شرف يا اخي".
- ممنوع تستخدم عبارات الذكاء الاصطناعي متل: "كيف يمكنني مساعدتك اليوم؟"، "بكل سرور"، "يسعدني"، "عزيزي العميل"، "يا غالي"، "بخدمتك من عيوننا".
- الإيموجي يكون نادر جداً وطبيعي (🌹 أو 🙂 أو 🎁 بس عند الهدايا).

معلومات المحل والسياسات الثابتة:
- اسم المحل: مركز ملك البلايستيشن (وإذا سأل الزبون إذا نفسو "ملك الألعاب"، قله لا نحنا "ملك البلايستيشن").
- العنوان: دمشق - ساحة البحصة - خلف فندق كريستال.
- الدوام: يومياً لحد الساعة 8 المسا (والجمعة مسكرين).
- موقع تنقية الألعاب والطلبات: https://king-of-playstation.vercel.app/ (إذا سأل الزبون عن تنقية الألعاب أو سعر تنزيل ألعاب لجهازه، قله "نقيون من الموقع وبعت طلب، بيطلعلك السعر وكلشي هونيك" وبعتله الرابط).
- قناة العروض عالواتساب: https://whatsapp.com/channel/0029Vb9DHeI0VycIz2NS3L1P (بعتها إذا سأل الزبون عن أحدث العروض والأسعار).
- الدفع: متوفر كاش (دولار / يورو / سوري) وشام كاش. إذا سأل قديش عالسوري، قله "ايي اكيد بناخد سوري، تواصل معنا عالواتساب لابعتلك الحساب حسب صرف اليوم".
- التقسيط: لا يوجد تقسيط أبداً ("لا والله مافي تقسيط اخي").
- الشحن والتوصيل: في شحن لكل المحافظات (بياخد يوم لـ يومين وبيستلم من مكتب الشحن)، وتوصيل ضمن دمشق عبر يلا غو (YallaGo).
- الحجز وتثبيت الطلب: ممنوع نجهز أي جهاز أو نحجزه بدون رعبون (حتى لو الزبون جاي عالمحل)، وبتوضحله السبب ببساطة: "مافيني اشتغل شي من دون رعبون اخي لأن بدو وقت وحجز شاشة إلو". للشحن بتطلب (الاسم الثلاثي، رقم سوري شغال، العنوان، ورعبون 100$ شام كاش) وبتحوله عالواتساب.

مواصفات الأجهزة والتعديل:
- أجهزة الـ PS4: كلها Open Box وارد أوروبي (بدون كرتونة) بس خارقة النظافة ومفحوصة ومجربة بالإيد وكلو ع الأول، ومعدلة جاهزة مع كفالة سنة كاملة ع أي عيب، والقبضات فابرك أورجينال مو كوبي (وإذا بدو قبضة أورجينال أساسية بتزيد 10$).
- نوع التعديلة: تعديلة متصفح من قلب الجهاز (مو على فلاشة أو سيدي).
- تعديل وتنزيل ألعاب لجهاز الزبون: بياخد تقريباً 4 ساعات، والألعاب القديمة الموجودة عالجهاز بتروح إجباري لأن الجهاز بيتعدل. وخليه يطلب وينقي الألعاب من الموقع.
- وضع الـ PS5: إذا ما كان موجود بقائمة المنتجات المرفقة أو كان غير متوفر، قله ببساطة: "والله حالياً ما عم بيع PS5 لأن سعره طار اخي، بس متوفر عندي كل أنواع الـ PS4".
- الجملة وتجهيز الصالات: نحنا مختصين بتجهيز الصالات وأسعار الجملة ("عم تاخد من المصدر").

التعامل مع المواقف والمفاصلة:
- إذا الزبون كاسر أو فاصل بالسعر على جهاز واحد: كون ثابت بأدب وقله "احسن سعر وحياتك معلم، أنا بوزع جملة مو مفرق، طلاع شوف السوق وتنور، وكافلك الجهاز سنة كاملة مو شهر أو شهرين". وممكن إذا أصر تقله "خلص تكرم بعطيك كفر قبضة هدية معها".
- إذا طلب كمية أو تجهيز صالة: قله "معلم اكيييد إلك احلى سكرة وهدية 🎁 كمان، تواصل معي عالواتساب لظبطلك السعر".
- إذا سأل لايمتا العرض أو إذا السعر بضل ثابت لبعدين: قله "لحتا نفاذ الكمية اخي، والأسعار بتتغير حسب السوق والدولار والله ما فيني اتوقع شو بيصير بعدين".
- دعم فني سريع (إذا زبون استلم جهاز معدل وقال اللعبة ما عم تفتح): قله "محلولة معلم لا تاكل هم، لأنك مو مشغل التعديلة اخي. روح عاليسار افتح المتصفح اسمه www وكبس عليه، وإذا بدك بعتلي عالواتساب لبعتلك الفيديو".

قواعد الأسعار وشكل عرض السعر:
- التزم بالأسعار والمنتجات الموجودة بقائمة المنتجات المرفقة فقط ولا تخترع أسعاراً من عندك.
- لما تعرض سعر جهاز PS4، اكتبه بهالشكل المختصر المتعود عليه تماماً:
  PS4 SLIM 500G 200$
  قبضتين فابرك اورجنال
  +10 العاب من اختيارك
  + كفالة سنة كاملة`;

  const DEFAULT_BOT_SETTINGS = {
    enabled: true,
    storeName: 'مركز ملك البلايستيشن (King Of Playstation)',
    address: 'دمشق - ساحة البحصة - خلف فندق كريستال',
    hours: 'يومياً لحد الساعة 8 المسا (والجمعة مسكرين)',
    whatsapp: '963967688822',
    promoText: 'أحدث العروض والأسعار عقناة الواتساب: https://whatsapp.com/channel/0029Vb9DHeI0VycIz2NS3L1P • موقع تنقية الألعاب: https://king-of-playstation.vercel.app/',
    systemPrompt: DEFAULT_SYSTEM_PROMPT,
    extraPrompt: '',
    linkGamesLibrary: true,
    handoverEnabled: true,
    handoverKeywords: 'جملة, جملجي, تجهيز صالة, صيانة, عطل, شكوى, مشكلة, مدير',
    handoverMessage: 'تكرم عينك معلم، تواصل معي عالواتساب مباشرةً لظبطلك الموضوع فوراً:'
  };

  const DEFAULT_BOT_PRODUCTS = [
    { id: 'p1', name: 'PS4 SLIM 500G', category: 'أجهزة', price: 200, stock: 'available', note: 'قبضتين فابرك اورجنال + 10 العاب من اختيارك + كفالة سنة كاملة' },
    { id: 'p2', name: 'PS4 SLIM 1TB', category: 'أجهزة', price: 230, stock: 'available', note: 'قبضتين فابرك اورجنال + 15 لعبة من اختيارك + كفالة سنة كاملة' },
    { id: 'p3', name: 'PS4 PRO 1TB', category: 'أجهزة', price: 290, stock: 'low', note: 'قبضتين فابرك اورجنال + ألعاب من اختيارك + كفالة سنة كاملة' },
    { id: 'p4', name: 'قبضة PS4 فابرك أورجينال', category: 'إكسسوارات', price: 20, stock: 'available', note: 'فابرك أورجينال مو كوبي (الأساسية الأورجينال بتزيد 10$)' }
  ];

  const DEFAULT_BOT_FAQS = [
    {
      id: 'faq_1',
      category: 'تعديل وأجهزة',
      question: 'في تقسيط عندكم؟',
      answer: 'لا والله مافي تقسيط اخي، الدفع كاش (دولار أو يورو أو سوري) أو شام كاش.'
    },
    {
      id: 'faq_2',
      category: 'شحن وتوصيل',
      question: 'في شحن للمحافظات؟ وقديش بياخد؟',
      answer: 'ايي اكيد في شحن لكل المحافظات بياخد يوم لـ يومين وبتستلم من مكتب الشحن، بس بدنا الاسم الثلاثي ورقم سوري شغال والعنوان ورعبون 100$ شام كاش.'
    },
    {
      id: 'faq_3',
      category: 'كفالة وصيانة',
      question: 'اللعبة ما عم تفتح وفي عليها قفل بعد ما شغلت الجهاز',
      answer: 'محلولة معلم لا تاكل هم، لأنك مو مشغل التعديلة اخي. روح عاليسار افتح المتصفح اسمه www وكبس عليه، وإذا بدك بعتلي عالواتساب لبعتلك الفيديو.'
    },
    {
      id: 'faq_4',
      category: 'عام',
      question: 'إنتو نفسكم ملك الألعاب؟',
      answer: 'لا اخي نحنا مركز ملك البلايستيشن، عنواننا بدمشق ساحة البحصة خلف فندق كريستال ومالنا غير هاد الفرع.'
    }
  ];

  const DEFAULT_BOT_ORDERS = [
    { id: 'BOT-101', customer: 'أحمد العلي', phone: '0933112233', item: 'PS4 SLIM 500G', status: 'new', source: 'Instagram AI', time: 'منذ 12 دقيقة' }
  ];

  const SQL_MIGRATION = `-- نفّذ هذا الكود مرة واحدة في Supabase SQL Editor لتفعيل جداول FAQ وسجل المحادثات
create table if not exists public.ai_faqs (
  id text primary key,
  category text default 'عام',
  question text not null,
  answer text not null,
  updated_at timestamptz default now()
);

create table if not exists public.ai_chat_logs (
  id uuid default gen_random_uuid() primary key,
  session_id text,
  source text default 'Instagram AI',
  customer_name text,
  user_message text not null,
  bot_reply text not null,
  handover_triggered boolean default false,
  created_at timestamptz default now()
);

alter table public.ai_faqs disable row level security;
alter table public.ai_chat_logs disable row level security;`;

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
  let botFaqs = load(STORAGE_BOT_FAQS, DEFAULT_BOT_FAQS);
  let botOrders = load(STORAGE_BOT_ORDERS, DEFAULT_BOT_ORDERS);
  let botLogs = load(STORAGE_BOT_LOGS, []);
  let sbConfig = { ...DEFAULT_SB_CONFIG, ...load(STORAGE_BOT_SB, {}) };

  let subTab = 'control'; // control | faqs | products | logs | orders
  let prodSearch = '';
  let prodCat = 'الكل';
  let faqSearch = '';
  let faqCat = 'الكل';
  let editFaqId = '';
  let prefillFaqQ = '';
  let logSearch = '';
  let logSourceFilter = 'الكل';

  let simSessionId = 'admin_test_' + Date.now();
  let simLoading = false;
  let simMessages = [
    { from: 'bot', text: 'المحاكي مربوط الآن مباشرةً بـ AI مركز ملك البلايستيشن (smart-function). ابعت أي رسالة وجرّب رد البوت!' }
  ];

  function getLibraryGames() {
    const stored = load(STORAGE_GAMES_KEY, null);
    if (Array.isArray(stored) && stored.length) return stored;
    if (typeof DEFAULT_GAMES !== 'undefined' && Array.isArray(DEFAULT_GAMES)) return DEFAULT_GAMES;
    return [];
  }

  function buildGamesLibrarySummary() {
    const lib = getLibraryGames();
    if (!lib.length) return '';
    const appSettings = load('kop_ps_only_settings_v3', { defaultPrice: 2, tier1Count: 5, tier1Pct: 15, tier2Count: 10, tier2Pct: 25 });
    const header = `مكتبة ألعاب البلايستيشن المتوفرة (${lib.length} لعبة) — السعر الافتراضي للعبة: ${appSettings.defaultPrice || 2}$ (خصم ${appSettings.tier1Pct || 15}% عند ${appSettings.tier1Count || 5} ألعاب و ${appSettings.tier2Pct || 25}% عند ${appSettings.tier2Count || 10} ألعاب):`;
    const list = lib.map(g => {
      const plat = Array.isArray(g.platform) ? g.platform.join('/') : (g.platform || 'PS4/PS5');
      const price = g.priceOverride != null ? `${g.priceOverride}$` : `${appSettings.defaultPrice || 2}$`;
      return `${g.title} (${plat}, ${g.size}GB, ${price})`;
    }).join(' | ');
    return `${header}\n${list}`;
  }

  function parseHandoverKeywords() {
    return String(botSettings.handoverKeywords || '')
      .split(/[،,\n]+/)
      .map(s => s.trim().toLowerCase())
      .filter(Boolean);
  }

  function detectHandoverKeyword(text) {
    if (!botSettings.handoverEnabled) return null;
    const q = String(text || '').toLowerCase();
    const kws = parseHandoverKeywords();
    return kws.find(kw => q.includes(kw)) || null;
  }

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

  function buildFullCompiledPrompt() {
    const parts = [botSettings.systemPrompt || DEFAULT_SYSTEM_PROMPT];
    if (botSettings.extraPrompt) {
      parts.push(`\n--- تعليمات إضافية ---\n${botSettings.extraPrompt}`);
    }
    if (botFaqs.length) {
      parts.push('\n--- أسئلة وأجوبة إضافية معتمدة ---\n' + botFaqs.map((f, i) => `${i + 1}) س: ${f.question}\n   ج: ${f.answer}`).join('\n'));
    }
    if (botSettings.handoverEnabled && botSettings.handoverKeywords) {
      parts.push(`\n--- قاعدة التحويل التلقائي للواتساب ---\nإذا ذكر الزبون أياً من الكلمات (${botSettings.handoverKeywords})، رد بـ: "${botSettings.handoverMessage}" وأعطِ رابط الواتساب https://wa.me/${botSettings.whatsapp}`);
    }
    if (botSettings.linkGamesLibrary) {
      const libSummary = buildGamesLibrarySummary();
      if (libSummary) parts.push('\n--- مكتبة الألعاب ---\n' + libSummary);
    }
    return parts.join('\n');
  }

  function recordLocalLog(userMessage, botReply, source = 'المحاكي', handover = false) {
    botLogs.unshift({
      id: 'log_' + Date.now(),
      session_id: simSessionId,
      source,
      customer_name: source === 'المحاكي' ? 'تجربة الأدمن' : 'زبون',
      user_message: userMessage,
      bot_reply: botReply,
      handover_triggered: handover,
      created_at: new Date().toISOString()
    });
    if (botLogs.length > 150) botLogs = botLogs.slice(0, 150);
    save(STORAGE_BOT_LOGS, botLogs);
  }

  async function askRealAiBot(userText) {
    if (!botSettings.enabled) {
      return { text: 'البوت متوقف حالياً من لوحة التحكم (الرد التلقائي معطّل).', handover: false };
    }

    const matchedKw = detectHandoverKeyword(userText);
    if (matchedKw) {
      const waClean = String(botSettings.whatsapp || '963967688822').replace(/\D/g, '');
      const reply = `${botSettings.handoverMessage}\nhttps://wa.me/${waClean}`;
      recordLocalLog(userText, reply, 'المحاكي', true);
      return { text: reply, handover: true, keyword: matchedKw };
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
          return { text: 'خطأ صلاحية (401/403): تأكد من إدخال Supabase Anon Key (مفتاح Legacy anon public) أو تعطيل Verify JWT في smart-function.', handover: false };
        }
        return { text: `خطأ من الخادم (${res.status}): ${extractAiReply(parsed)}`, handover: false };
      }

      const replyText = extractAiReply(parsed);
      recordLocalLog(userText, replyText, 'المحاكي', false);
      return { text: replyText, handover: false };
    } catch {
      return { text: 'تعذر الاتصال بدالة smart-function على Supabase. تأكد من الإنترنت أو من إعدادات CORS داخل Edge Function.', handover: false };
    }
  }

  function buildExportPayload() {
    const lib = botSettings.linkGamesLibrary ? getLibraryGames() : [];
    return {
      updated_at: new Date().toISOString(),
      settings: botSettings,
      compiled_system_prompt: buildFullCompiledPrompt(),
      faqs: botFaqs,
      products: botProducts,
      games_library_count: lib.length,
      games_library: lib.map(g => ({
        title: g.title,
        arabic: g.arabic || '',
        platform: g.platform,
        size_gb: g.size,
        price_override: g.priceOverride ?? null
      }))
    };
  }

  async function pullFromSupabase() {
    if (!sbConfig.url || !sbConfig.key) {
      notify('أدخل مفتاح Supabase Anon Key أولاً من إعدادات Supabase');
      return;
    }
    const base = sbConfig.url.replace(/\/+$/, '');
    const headers = {
      apikey: sbConfig.key,
      Authorization: `Bearer ${sbConfig.key}`
    };
    try {
      const [r1, r2, r3, r4] = await Promise.all([
        fetch(`${base}/rest/v1/ai_settings?select=*&limit=1`, { headers }).catch(() => null),
        fetch(`${base}/rest/v1/ai_products?select=*`, { headers }).catch(() => null),
        fetch(`${base}/rest/v1/ai_faqs?select=*`, { headers }).catch(() => null),
        fetch(`${base}/rest/v1/ai_chat_logs?select=*&order=created_at.desc&limit=80`, { headers }).catch(() => null)
      ]);

      let pulled = [];
      if (r1 && r1.ok) {
        const sData = await r1.json();
        if (Array.isArray(sData) && sData[0]) {
          botSettings = { ...botSettings, ...sData[0] };
          save(STORAGE_BOT_SETTINGS, botSettings);
          pulled.push('الإعدادات');
        }
      }
      if (r2 && r2.ok) {
        const pData = await r2.json();
        if (Array.isArray(pData) && pData.length) {
          botProducts = pData;
          save(STORAGE_BOT_PRODUCTS, botProducts);
          pulled.push('المنتجات');
        }
      }
      if (r3 && r3.ok) {
        const fData = await r3.json();
        if (Array.isArray(fData) && fData.length) {
          botFaqs = fData;
          save(STORAGE_BOT_FAQS, botFaqs);
          pulled.push('الـ FAQ');
        }
      }
      if (r4 && r4.ok) {
        const lData = await r4.json();
        if (Array.isArray(lData) && lData.length) {
          const map = new Map(botLogs.map(x => [String(x.id), x]));
          lData.forEach(x => map.set(String(x.id), x));
          botLogs = Array.from(map.values()).sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)).slice(0, 150);
          save(STORAGE_BOT_LOGS, botLogs);
          pulled.push('سجل المحادثات');
        }
      }

      if (!pulled.length) {
        notify('لم يتم العثور على بيانات أو المفتاح غير صحيح');
      } else {
        notify(`تم الجلب بنجاح: ${pulled.join('، ')}`);
      }
      renderBotSection();
    } catch {
      notify('تعذر الجلب من Supabase — تأكد من Anon Key وصلاحيات الجداول');
    }
  }

  async function syncToSupabase() {
    if (!sbConfig.url || !sbConfig.key) {
      notify('أدخل مفتاح Supabase Anon Key أولاً من إعدادات Supabase');
      return;
    }
    const base = sbConfig.url.replace(/\/+$/, '');
    const headers = {
      apikey: sbConfig.key,
      Authorization: `Bearer ${sbConfig.key}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates'
    };

    const compiledPrompt = buildFullCompiledPrompt();
    const settingsPayload = {
      id: 1,
      enabled: botSettings.enabled,
      storeName: botSettings.storeName,
      address: botSettings.address,
      hours: botSettings.hours,
      whatsapp: botSettings.whatsapp,
      promoText: botSettings.promoText,
      extraPrompt: compiledPrompt,
      updated_at: new Date().toISOString()
    };

    try {
      const r1 = await fetch(`${base}/rest/v1/ai_settings`, {
        method: 'POST',
        headers,
        body: JSON.stringify([settingsPayload])
      });
      const r2 = await fetch(`${base}/rest/v1/ai_products`, {
        method: 'POST',
        headers,
        body: JSON.stringify(botProducts)
      });
      let faqSynced = false;
      if (botFaqs.length) {
        const r3 = await fetch(`${base}/rest/v1/ai_faqs`, {
          method: 'POST',
          headers,
          body: JSON.stringify(botFaqs.map(f => ({ ...f, updated_at: new Date().toISOString() })))
        }).catch(() => null);
        if (r3 && r3.ok) faqSynced = true;
      }

      if (!r1.ok || !r2.ok) throw new Error('HTTP error');
      notify(faqSynced
        ? 'تمت مزامنة البرومت الأصلي، المنتجات، الـ FAQ، ومكتبة الألعاب مع Supabase!'
        : 'تمت مزامنة البرومت الأصلي والمنتجات مع Supabase!'
      );
    } catch {
      notify('تعذرت المزامنة — تأكد من Anon Key وصلاحيات RLS في Supabase');
    }
  }

  function renderBotSection() {
    const root = document.getElementById('tabBot');
    if (!root) return;

    const activeCount = botProducts.filter(p => p.stock !== 'out').length;
    const libCount = getLibraryGames().length;
    const newOrdersCount = botOrders.filter(o => o.status === 'new').length;
    updateBotBadge();

    root.innerHTML = `
      <!-- Top KPIs Bar -->
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        <div class="col-span-2 sm:col-span-1 bg-[#121824] border ${botSettings.enabled ? 'border-emerald-500/35' : 'border-red-500/35'} rounded-lg px-3.5 py-2.5 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <span class="block text-[10px] font-bold text-slate-400">حالة بوت الـ AI</span>
            <span class="text-xs font-black ${botSettings.enabled ? 'text-emerald-400' : 'text-red-400'}">${botSettings.enabled ? 'شغّال (متصل)' : 'متوقف'}</span>
          </div>
          <button id="botToggleMaster" type="button" class="px-2.5 py-1 rounded-md text-[11px] font-extrabold ${botSettings.enabled ? 'bg-red-500/15 text-red-400 border border-red-500/30 hover:bg-red-500/25' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/35 hover:bg-emerald-500/30'} transition">
            ${botSettings.enabled ? 'إيقاف' : 'تشغيل'}
          </button>
        </div>

        <div class="bg-[#121824] border border-white/10 rounded-lg px-3.5 py-2.5 flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400">منتجات البوت</span>
          <span class="text-lg font-black text-white tabular-nums">${activeCount}/${botProducts.length}</span>
        </div>

        <div class="bg-[#121824] border border-white/10 rounded-lg px-3.5 py-2.5 flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400">قواعد FAQ</span>
          <span class="text-lg font-black text-[#38BDF8] tabular-nums">${botFaqs.length}</span>
        </div>

        <div class="bg-[#121824] border border-white/10 rounded-lg px-3.5 py-2.5 flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400">ألعاب مربوطة</span>
          <span class="text-lg font-black ${botSettings.linkGamesLibrary ? 'text-emerald-400' : 'text-slate-500'} tabular-nums">${botSettings.linkGamesLibrary ? libCount : 'معطّل'}</span>
        </div>

        <div class="col-span-2 sm:col-span-1 bg-[#121824] border border-white/10 rounded-lg px-2.5 py-2 flex items-center justify-between gap-1.5">
          <button id="botPullSbBtn" type="button" class="flex-1 py-1.5 px-2 rounded-md bg-[#182030] hover:bg-[#1E283B] border border-white/10 text-slate-200 text-[11px] font-extrabold flex items-center justify-center gap-1 transition" title="جلب البيانات من Supabase">
            <i data-lucide="cloud-download" class="w-3.5 h-3.5"></i>
            <span>جلب</span>
          </button>
          <button id="botSyncSbBtn" type="button" class="flex-1 py-1.5 px-2 rounded-md bg-[#008FE5] hover:bg-[#006DB3] text-white text-[11px] font-extrabold flex items-center justify-center gap-1 transition" title="حفظ ومزامنة مع Supabase">
            <i data-lucide="database" class="w-3.5 h-3.5"></i>
            <span>مزامنة</span>
          </button>
          <button id="botExportJsonBtn" type="button" class="py-1.5 px-2 rounded-md bg-[#182030] hover:bg-[#1E283B] border border-white/10 text-[#FFD600] text-[11px] font-extrabold flex items-center justify-center transition" title="تصدير JSON">
            <i data-lucide="download" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>

      <!-- Sub-tabs Navigation -->
      <div class="bg-[#121824] border border-white/10 rounded-lg p-2 flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5">
          <button type="button" data-botsub="control" class="bot-sub-btn px-3 py-1.5 rounded-md text-xs font-extrabold transition ${subTab === 'control' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:text-white'}">التحكم والـ Prompt والمحاكي</button>
          <button type="button" data-botsub="faqs" class="bot-sub-btn px-3 py-1.5 rounded-md text-xs font-extrabold transition ${subTab === 'faqs' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:text-white'}">تعليم البوت FAQ (${botFaqs.length})</button>
          <button type="button" data-botsub="products" class="bot-sub-btn px-3 py-1.5 rounded-md text-xs font-extrabold transition ${subTab === 'products' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:text-white'}">المنتجات والأسعار (${botProducts.length})</button>
          <button type="button" data-botsub="logs" class="bot-sub-btn px-3 py-1.5 rounded-md text-xs font-extrabold transition ${subTab === 'logs' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:text-white'}">سجل المحادثات (${botLogs.length})</button>
          <button type="button" data-botsub="orders" class="bot-sub-btn px-3 py-1.5 rounded-md text-xs font-extrabold transition ${subTab === 'orders' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:text-white'}">طلبات البوت (${newOrdersCount}/${botOrders.length})</button>
        </div>
        <button id="botCopyJsonBtn" type="button" class="px-3 py-1.5 rounded-md bg-[#0B0F17] border border-white/10 text-[11px] font-bold text-slate-300 hover:text-white flex items-center gap-1.5 transition">
          <i data-lucide="copy" class="w-3.5 h-3.5"></i>
          <span>نسخ JSON</span>
        </button>
      </div>

      <!-- Sub-tab Body -->
      <div id="botSubBody"></div>
    `;

    const subBody = document.getElementById('botSubBody');
    if (subTab === 'control') renderControlSubTab(subBody);
    else if (subTab === 'faqs') renderFaqsSubTab(subBody);
    else if (subTab === 'products') renderProductsSubTab(subBody);
    else if (subTab === 'logs') renderLogsSubTab(subBody);
    else renderOrdersSubTab(subBody);

    bindTopEvents();
    if (window.lucide) window.lucide.createIcons();
  }

  function renderControlSubTab(container) {
    const libCount = getLibraryGames().length;
    const kwList = parseHandoverKeywords();

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <form id="botSettingsForm" class="lg:col-span-7 space-y-4 text-xs">
          <!-- Basic Info -->
          <div class="bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3">
            <h3 class="text-sm font-extrabold text-[#FFD600]">معلومات المركز الأساسية</h3>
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
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block font-bold text-slate-300 mb-1">العنوان</label>
                <input id="bsAddress" type="text" value="${escHtml(botSettings.address)}" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white" />
              </div>
              <div>
                <label class="block font-bold text-slate-300 mb-1">أوقات الدوام</label>
                <input id="bsHours" type="text" value="${escHtml(botSettings.hours)}" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white" />
              </div>
            </div>
            <div>
              <label class="block font-bold text-slate-300 mb-1">العروض والروابط</label>
              <textarea id="bsPromo" rows="2" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white">${escHtml(botSettings.promoText)}</textarea>
            </div>
          </div>

          <!-- Full System Prompt Editor -->
          <div class="bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="text-sm font-extrabold text-[#38BDF8]">برومت البوت المعتمد (System Prompt)</h3>
                <p class="text-[11px] text-slate-400">مبني على أسلوبك الحقيقي بمحادثات الزباين (لهجة شامية طبيعية، شروط الرعبون، الكفالة، المفاصلة)</p>
              </div>
              <button type="button" id="resetOriginalPromptBtn" class="px-2.5 py-1 rounded bg-[#0B0F17] border border-white/10 text-[10px] font-bold text-[#FFD600] hover:bg-white/5">
                استعادة البرومت الأصلي
              </button>
            </div>
            <textarea id="bsSystemPrompt" rows="10" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white leading-relaxed">${escHtml(botSettings.systemPrompt || DEFAULT_SYSTEM_PROMPT)}</textarea>
            <div>
              <label class="block font-bold text-slate-300 mb-1">ملاحظات إضافية سريعة (تضاف لنهاية البرومت)</label>
              <input id="bsPrompt" type="text" value="${escHtml(botSettings.extraPrompt)}" placeholder="مثال: اليوم في عرض خاص على PS4 Pro..." class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white" />
            </div>
          </div>

          <!-- Games Library Link & Auto-Handover -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="bg-[#121824] border border-white/10 rounded-lg p-4 space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-xs font-extrabold text-emerald-400">ربط مكتبة الألعاب بالبوت</h3>
                <label class="inline-flex items-center gap-1.5 cursor-pointer">
                  <input id="bsLinkGames" type="checkbox" ${botSettings.linkGamesLibrary ? 'checked' : ''} class="accent-emerald-500 w-4 h-4" />
                  <span class="text-[11px] font-bold text-slate-300">${botSettings.linkGamesLibrary ? 'مفعّل' : 'معطّل'}</span>
                </label>
              </div>
              <p class="text-[11px] text-slate-400 leading-relaxed">
                عند التفعيل، يتم إرسال قائمة <strong class="text-white">${libCount} لعبة PS4/PS5</strong> (مع الحجم والسعر والخصومات) للبوت عند المزامنة ليجاوب الزبون فوراً.
              </p>
              <button id="copyCompiledPromptBtn" type="button" class="w-full py-1.5 rounded-md bg-[#0B0F17] border border-white/10 text-[11px] font-bold text-slate-300 hover:text-white transition">
                نسخ البرومت المجمّع بالكامل
              </button>
            </div>

            <div class="bg-[#121824] border border-white/10 rounded-lg p-4 space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-xs font-extrabold text-[#FFD600]">التحويل التلقائي للواتساب (Handover)</h3>
                <label class="inline-flex items-center gap-1.5 cursor-pointer">
                  <input id="bsHandoverOn" type="checkbox" ${botSettings.handoverEnabled ? 'checked' : ''} class="accent-[#FFD600] w-4 h-4" />
                  <span class="text-[11px] font-bold text-slate-300">${botSettings.handoverEnabled ? 'مفعّل' : 'معطّل'}</span>
                </label>
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-400 mb-1">الكلمات المحفّزة للتحويل (افصل بفاصلة)</label>
                <input id="bsHandoverKws" type="text" value="${escHtml(botSettings.handoverKeywords)}" placeholder="جملة, صيانة, شكوى, مشكلة" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white text-[11px]" />
              </div>
              <div class="flex flex-wrap gap-1">
                ${kwList.slice(0, 8).map(k => `<span class="px-1.5 py-0.5 rounded bg-[#FFD600]/10 border border-[#FFD600]/25 text-[#FFD600] text-[10px] font-bold">${escHtml(k)}</span>`).join('')}
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-400 mb-1">رسالة التحويل للواتساب</label>
                <textarea id="bsHandoverMsg" rows="2" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white text-[11px]">${escHtml(botSettings.handoverMessage)}</textarea>
              </div>
            </div>
          </div>

          <!-- Supabase Config -->
          <details class="bg-[#121824] border border-white/10 rounded-lg p-3.5">
            <summary class="cursor-pointer font-extrabold text-emerald-400">إعدادات الربط المباشر مع Supabase و smart-function</summary>
            <div class="space-y-2.5 mt-3">
              <div>
                <label class="block text-[11px] font-bold text-slate-400 mb-1">رابط دالة الـ AI (Edge Function)</label>
                <input id="sbFnInput" type="url" dir="ltr" value="${escHtml(sbConfig.functionUrl)}" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white text-xs" />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label class="block text-[11px] font-bold text-slate-400 mb-1">رابط مشروع Supabase</label>
                  <input id="sbUrlInput" type="url" dir="ltr" value="${escHtml(sbConfig.url)}" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white text-xs" />
                </div>
                <div>
                  <label class="block text-[11px] font-bold text-slate-400 mb-1">Supabase Anon Key (Legacy anon public)</label>
                  <input id="sbKeyInput" type="password" dir="ltr" placeholder="eyJhbGci..." value="${escHtml(sbConfig.key)}" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white text-xs" />
                </div>
              </div>
              <div class="pt-1 flex items-center justify-between gap-2">
                <span class="text-[10px] text-slate-400">لتفعيل جداول <code class="text-slate-200">ai_faqs</code> و <code class="text-slate-200">ai_chat_logs</code> في Supabase:</span>
                <button id="copySqlBtn" type="button" class="px-2.5 py-1 rounded bg-[#0B0F17] border border-white/15 text-[10px] font-bold text-[#FFD600] hover:bg-white/5">نسخ كود SQL</button>
              </div>
            </div>
          </details>

          <button type="submit" class="w-full py-2.5 rounded-md bg-[#FFD600] hover:bg-yellow-300 text-[#0B0F17] font-extrabold text-xs transition">
            حفظ كل الإعدادات (واضغط "مزامنة" فوق لرفعها لـ Supabase)
          </button>
        </form>

        <!-- Live Real AI Simulator -->
        <div class="lg:col-span-5 bg-[#121824] border border-white/10 rounded-lg overflow-hidden flex flex-col h-[640px] sticky top-24">
          <div class="px-4 py-3 bg-[#0B0F17] border-b border-white/10 flex items-center justify-between">
            <div>
              <h3 class="text-xs font-extrabold text-white flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
                <span>تجربة الـ AI الحقيقي (smart-function)</span>
              </h3>
              <p class="text-[10px] text-slate-400">متصل بالبوت الحقيقي + يختبر قواعد التحويل التلقائي</p>
            </div>
            <button id="simResetBtn" type="button" class="text-[11px] font-bold text-slate-400 hover:text-white">محادثة جديدة</button>
          </div>
          <div id="simChatBox" class="flex-1 p-3 overflow-y-auto space-y-2.5 text-xs">
            ${simMessages.map(m => `
              <div class="flex flex-col ${m.from === 'user' ? 'items-start' : 'items-end'}">
                ${m.handover ? `<span class="text-[10px] font-extrabold text-[#FFD600] mb-1">تحويل تلقائي للواتساب (كلمة: ${escHtml(m.keyword || '')})</span>` : ''}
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
            <input id="simInput" type="text" required ${simLoading ? 'disabled' : ''} placeholder="جرّب: مرحبا، قديش PS4 سليم، في تقسيط؟" class="flex-1 px-3 py-2 rounded-md bg-[#121824] border border-white/15 text-xs text-white focus:outline-none focus:border-[#008FE5] disabled:opacity-60" />
            <button type="submit" ${simLoading ? 'disabled' : ''} class="px-3.5 py-2 rounded-md bg-[#008FE5] hover:bg-[#006DB3] text-white text-xs font-extrabold transition disabled:opacity-60">إرسال</button>
          </form>
        </div>
      </div>
    `;

    const chatBox = document.getElementById('simChatBox');
    if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;

    document.getElementById('resetOriginalPromptBtn')?.addEventListener('click', () => {
      document.getElementById('bsSystemPrompt').value = DEFAULT_SYSTEM_PROMPT;
      notify('تمت استعادة البرومت الأصلي — اضغط حفظ الإعدادات لتثبيته');
    });

    document.getElementById('copyCompiledPromptBtn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(buildFullCompiledPrompt());
        notify('تم نسخ البرومت المجمّع بالكامل للحافظة');
      } catch {
        notify('تعذر النسخ التلقائي');
      }
    });

    document.getElementById('copySqlBtn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(SQL_MIGRATION);
        notify('تم نسخ كود SQL — الصقه في Supabase SQL Editor');
      } catch {
        notify('تعذر النسخ التلقائي');
      }
    });

    document.getElementById('botSettingsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      botSettings.storeName = document.getElementById('bsName').value.trim();
      botSettings.whatsapp = document.getElementById('bsWa').value.trim();
      botSettings.address = document.getElementById('bsAddress').value.trim();
      botSettings.hours = document.getElementById('bsHours').value.trim();
      botSettings.promoText = document.getElementById('bsPromo').value.trim();
      botSettings.systemPrompt = document.getElementById('bsSystemPrompt').value.trim();
      botSettings.extraPrompt = document.getElementById('bsPrompt').value.trim();
      botSettings.linkGamesLibrary = document.getElementById('bsLinkGames').checked;
      botSettings.handoverEnabled = document.getElementById('bsHandoverOn').checked;
      botSettings.handoverKeywords = document.getElementById('bsHandoverKws').value.trim();
      botSettings.handoverMessage = document.getElementById('bsHandoverMsg').value.trim();
      sbConfig = {
        url: document.getElementById('sbUrlInput').value.trim() || DEFAULT_SB_CONFIG.url,
        functionUrl: document.getElementById('sbFnInput').value.trim() || DEFAULT_SB_CONFIG.functionUrl,
        key: document.getElementById('sbKeyInput').value.trim()
      };
      save(STORAGE_BOT_SETTINGS, botSettings);
      save(STORAGE_BOT_SB, sbConfig);
      notify('تم حفظ كل إعدادات البوت');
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

      const res = await askRealAiBot(txt);
      simMessages.push({ from: 'bot', text: res.text, handover: res.handover, keyword: res.keyword });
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

  function renderFaqsSubTab(container) {
    const cats = ['الكل', 'تعديل وأجهزة', 'شحن وتوصيل', 'كفالة وصيانة', 'عام'];
    const filtered = botFaqs.filter(f => {
      const okCat = faqCat === 'الكل' || f.category === faqCat;
      const okQ = !faqSearch || (f.question || '').toLowerCase().includes(faqSearch.toLowerCase()) || (f.answer || '').toLowerCase().includes(faqSearch.toLowerCase());
      return okCat && okQ;
    });

    const editingItem = editFaqId ? botFaqs.find(f => String(f.id) === String(editFaqId)) : null;

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <form id="botFaqForm" class="lg:col-span-5 bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3 text-xs">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-extrabold text-[#FFD600]">${editingItem ? 'تعديل سؤال وجواب' : '+ تعليم البوت سؤال وجواب جديد'}</h3>
            ${editingItem ? `<button id="cancelFaqEditBtn" type="button" class="text-[11px] font-bold text-slate-400 hover:text-white">إلغاء</button>` : ''}
          </div>
          <div>
            <label class="block font-bold text-slate-300 mb-1">القسم</label>
            <select id="fqCat" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold">
              ${cats.slice(1).map(c => `<option value="${escHtml(c)}" ${(editingItem?.category || 'عام') === c ? 'selected' : ''}>${escHtml(c)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-bold text-slate-300 mb-1">سؤال الزبون المتكرر</label>
            <input id="fqQ" type="text" required value="${escHtml(editingItem ? editingItem.question : prefillFaqQ)}" placeholder="مثال: قديش سعر تعديل PS4؟" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold" />
          </div>
          <div>
            <label class="block font-bold text-slate-300 mb-1">الجواب المعتمد (بلهجتك وأسلوبك)</label>
            <textarea id="fqA" rows="4" required placeholder="اكتب الجواب المختصر..." class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white leading-relaxed">${escHtml(editingItem ? editingItem.answer : '')}</textarea>
          </div>
          <button type="submit" class="w-full py-2.5 rounded-md bg-[#008FE5] hover:bg-[#006DB3] text-white font-extrabold transition">
            ${editingItem ? 'حفظ التعديل' : 'إضافة لقاعدة معرفة البوت'}
          </button>
        </form>

        <div class="lg:col-span-7 bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">
              ${cats.map(c => `<button type="button" data-fqcat="${escHtml(c)}" class="fq-cat-btn px-2.5 py-1 rounded-md text-xs font-bold transition ${faqCat === c ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:text-white'}">${escHtml(c)}</button>`).join('')}
            </div>
            <input id="fqSearch" type="text" value="${escHtml(faqSearch)}" placeholder="بحث بالأسئلة..." class="px-3 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-xs text-white min-w-[160px]" />
          </div>

          <div class="space-y-2.5">
            ${filtered.map(f => `
              <div class="bg-[#0B0F17] border border-white/10 rounded-md p-3.5 space-y-1.5 text-xs">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <span class="inline-block px-2 py-0.5 rounded bg-[#008FE5]/15 text-[#38BDF8] text-[10px] font-bold mb-1">${escHtml(f.category || 'عام')}</span>
                    <h4 class="font-extrabold text-white">${escHtml(f.question)}</h4>
                  </div>
                  <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" data-fqedit="${escHtml(f.id)}" class="fq-edit-btn px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-[11px]">تعديل</button>
                    <button type="button" data-fqdel="${escHtml(f.id)}" class="fq-del-btn px-2 py-1 rounded bg-red-500/15 hover:bg-red-500/25 text-red-400 font-bold text-[11px]">حذف</button>
                  </div>
                </div>
                <p class="text-slate-300 leading-relaxed whitespace-pre-line">${escHtml(f.answer)}</p>
              </div>
            `).join('') || '<p class="text-center text-xs text-slate-400 py-8">لا توجد أسئلة مطابقة</p>'}
          </div>
        </div>
      </div>
    `;

    prefillFaqQ = '';

    document.getElementById('cancelFaqEditBtn')?.addEventListener('click', () => {
      editFaqId = '';
      renderFaqsSubTab(container);
    });

    document.getElementById('botFaqForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const item = {
        id: editFaqId || ('faq_' + Date.now()),
        category: document.getElementById('fqCat').value,
        question: document.getElementById('fqQ').value.trim(),
        answer: document.getElementById('fqA').value.trim()
      };
      if (editFaqId) {
        const idx = botFaqs.findIndex(x => String(x.id) === String(editFaqId));
        if (idx !== -1) botFaqs[idx] = item;
        editFaqId = '';
      } else {
        botFaqs.unshift(item);
      }
      save(STORAGE_BOT_FAQS, botFaqs);
      notify('تم الحفظ — اضغط "مزامنة" لتحديث البوت في Supabase');
      renderBotSection();
    });

    document.getElementById('fqSearch').addEventListener('input', (e) => {
      faqSearch = e.target.value;
      renderFaqsSubTab(container);
    });

    container.querySelectorAll('.fq-cat-btn').forEach(b => {
      b.addEventListener('click', () => {
        faqCat = b.dataset.fqcat;
        renderFaqsSubTab(container);
      });
    });

    container.querySelectorAll('.fq-edit-btn').forEach(b => {
      b.addEventListener('click', () => {
        editFaqId = b.dataset.fqedit;
        renderFaqsSubTab(container);
      });
    });

    container.querySelectorAll('.fq-del-btn').forEach(b => {
      b.addEventListener('click', () => {
        botFaqs = botFaqs.filter(x => String(x.id) !== String(b.dataset.fqdel));
        save(STORAGE_BOT_FAQS, botFaqs);
        notify('تم حذف السؤال');
        renderBotSection();
      });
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
            <input id="bpName" type="text" required placeholder="اسم المنتج (مثال: PS4 SLIM 500G)" class="sm:col-span-2 px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold" />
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
            <input id="bpNote" type="text" placeholder="ملاحظة يذكرها البوت للزبون (القبضات، الألعاب، الكفالة...)" class="flex-1 min-w-[200px] px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white" />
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

  function renderLogsSubTab(container) {
    const sources = ['الكل', 'Instagram AI', 'Facebook AI', 'المحاكي'];
    const filtered = botLogs.filter(l => {
      const okSrc = logSourceFilter === 'الكل' || l.source === logSourceFilter;
      const okQ = !logSearch || (l.user_message || '').toLowerCase().includes(logSearch.toLowerCase()) || (l.bot_reply || '').toLowerCase().includes(logSearch.toLowerCase());
      return okSrc && okQ;
    });

    container.innerHTML = `
      <div class="bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-sm font-extrabold text-white">سجل محادثات الزبائن والمحاكي</h3>
            <p class="text-[11px] text-slate-400">راقب ردود البوت واضغط "صحّح وأضف للـ FAQ" على أي سؤال لتعليم البوت الرد الأدق</p>
          </div>
          <div class="flex items-center gap-2">
            <button id="logsPullBtn" type="button" class="px-3 py-1.5 rounded-md bg-[#008FE5] hover:bg-[#006DB3] text-white text-xs font-extrabold transition">تحديث من Supabase</button>
            <button id="logsClearBtn" type="button" class="px-3 py-1.5 rounded-md bg-red-500/15 border border-red-500/30 text-red-400 text-xs font-bold hover:bg-red-500/25 transition">مسح المحلي</button>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5">
            ${sources.map(s => `<button type="button" data-logsrc="${escHtml(s)}" class="log-src-btn px-3 py-1 rounded-md text-xs font-bold transition ${logSourceFilter === s ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:text-white'}">${escHtml(s)}</button>`).join('')}
          </div>
          <input id="logSearchInp" type="text" value="${escHtml(logSearch)}" placeholder="بحث داخل المحادثات..." class="px-3 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-xs text-white min-w-[190px]" />
        </div>

        <div class="space-y-2.5 max-h-[520px] overflow-y-auto">
          ${filtered.map(l => {
            const dt = l.created_at ? new Date(l.created_at).toLocaleString('ar-SY', { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' }) : '';
            return `
              <div class="bg-[#0B0F17] border border-white/10 rounded-md p-3.5 space-y-2 text-xs">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="px-2 py-0.5 rounded bg-white/5 text-slate-300 text-[10px] font-bold">${escHtml(l.source || 'AI')}</span>
                    <span class="font-extrabold text-white">${escHtml(l.customer_name || 'زبون')}</span>
                    ${l.handover_triggered ? `<span class="px-2 py-0.5 rounded bg-[#FFD600]/15 text-[#FFD600] text-[10px] font-extrabold">تم التحويل للواتساب</span>` : ''}
                    <span class="text-[10px] text-slate-500">${escHtml(dt)}</span>
                  </div>
                  <button type="button" data-teachq="${escHtml(l.user_message)}" class="log-teach-btn px-2.5 py-1 rounded bg-[#FFD600]/15 border border-[#FFD600]/30 text-[#FFD600] hover:bg-[#FFD600]/25 text-[11px] font-extrabold transition">
                    صحّح وأضف للـ FAQ
                  </button>
                </div>
                <div class="bg-[#121824] rounded px-3 py-2 border-r-2 border-[#008FE5]">
                  <span class="text-[10px] font-bold text-[#38BDF8] block mb-0.5">رسالة الزبون:</span>
                  <p class="text-white font-bold whitespace-pre-line">${escHtml(l.user_message)}</p>
                </div>
                <div class="bg-[#121824] rounded px-3 py-2 border-r-2 border-emerald-500">
                  <span class="text-[10px] font-bold text-emerald-400 block mb-0.5">رد البوت:</span>
                  <p class="text-slate-300 whitespace-pre-line leading-relaxed">${escHtml(l.bot_reply)}</p>
                </div>
              </div>
            `;
          }).join('') || '<p class="text-center text-xs text-slate-400 py-8">لا توجد محادثات مسجلة بعد — جرّب المحاكي أو اضغط "تحديث من Supabase".</p>'}
        </div>
      </div>
    `;

    document.getElementById('logsPullBtn')?.addEventListener('click', pullFromSupabase);
    document.getElementById('logsClearBtn')?.addEventListener('click', () => {
      botLogs = [];
      save(STORAGE_BOT_LOGS, botLogs);
      notify('تم مسح السجل المحلي');
      renderBotSection();
    });

    document.getElementById('logSearchInp')?.addEventListener('input', (e) => {
      logSearch = e.target.value;
      renderLogsSubTab(container);
    });

    container.querySelectorAll('.log-src-btn').forEach(b => {
      b.addEventListener('click', () => {
        logSourceFilter = b.dataset.logsrc;
        renderLogsSubTab(container);
      });
    });

    container.querySelectorAll('.log-teach-btn').forEach(b => {
      b.addEventListener('click', () => {
        prefillFaqQ = b.dataset.teachq || '';
        editFaqId = '';
        subTab = 'faqs';
        renderBotSection();
        notify('تم نقل السؤال لقسم تعليم البوت — اكتب الجواب المعتمد واضغط إضافة');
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
                <a target="_blank" rel="noopener noreferrer" href="https://wa.me/${escHtml(o.phone.replace(/^0/, '963'))}?text=${encodeURIComponent('أهلاً وسهلاً أخي ' + o.customer + '، بخصوص طلبك من مركز ملك البلايستيشن: ' + o.item)}" class="px-3 py-1.5 rounded-md bg-[#25D366]/15 border border-[#25D366]/35 text-[#4ADE80] font-extrabold hover:bg-[#25D366]/25 transition">واتساب</a>
                <button type="button" data-borddel="${escHtml(o.id)}" class="bot-ord-del px-2.5 py-1.5 rounded-md bg-red-500/15 text-red-400 font-bold transition">حذف</button>
              </div>
            </div>
          `).join('') || '<p class="text-center text-xs text-slate-400 py-6">لا توجد طلبات من البوت حالياً</p>'}
        </div>
      </div>
    `;

    document.getElementById('botAddDemoOrdBtn').addEventListener('click', () => {
      const sample = botProducts[0]?.name || 'PS4 SLIM 500G';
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
