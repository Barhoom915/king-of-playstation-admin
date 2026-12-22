// المنطق الأساسي للوحة أدمن مركز ملك البلايستيشن
    const STORAGE_GAMES = 'kop_ps_only_games_v9';
    const STORAGE_SETTINGS = 'kop_ps_only_settings_v3';
    const STORAGE_ORDERS = 'kop_ps_orders_v1';
    const STORAGE_REQUESTS = 'kop_game_requests_v1';
    const STORAGE_MAINT = 'kop_maintenance_archive_v1';
    const STORAGE_MAINT_REQS = 'kop_maint_requests_v1';
    const STORAGE_TV_CONFIG = 'kop_tv_config_v1';
    let bc = null; try { if ('BroadcastChannel' in window) bc = new BroadcastChannel('kop_orders_channel'); } catch {}

    const DEFAULT_SETTINGS = {
      defaultPrice: 2,
      exchangeRate: 13500,
      showPrices: true,
      adminPin: '1234',
      tier1Count: 5,
      tier1Pct: 15,
      tier2Count: 10,
      tier2Pct: 25,
      firebaseUrl: 'https://king-of-playstation-default-rtdb.firebaseio.com',
      tvTicker: 'وصل حديثاً: Call of Duty: Modern Warfare 4 • GTA 6 • EA SPORTS FC 27 • eFootball 2027 • خصم 15% عند 5 ألعاب و25% عند 10 ألعاب',
      tvShowNew: true,
      qrUrl: 'https://king-of-play-station.com/games'
    };

        function loadJson(k, fb) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; } }
    function saveJson(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
    function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.remove('hidden');
      clearTimeout(t._tm);
      t._tm = setTimeout(() => t.classList.add('hidden'), 2600);
    }

    let settings = { ...DEFAULT_SETTINGS, ...loadJson(STORAGE_SETTINGS, {}) };
    let games = loadJson(STORAGE_GAMES, DEFAULT_GAMES);
    (function syncDefaultGames() {
      const existingIds = new Set(games.map(g => String(g.id)));
      let added = false;
      DEFAULT_GAMES.forEach(dg => {
        if (!existingIds.has(String(dg.id))) {
          games.push(dg);
          existingIds.add(String(dg.id));
          added = true;
        }
      });
      if (added) saveJson(STORAGE_GAMES, games);
    })();
    let orders = loadJson(STORAGE_ORDERS, []);
    let gameRequests = loadJson(STORAGE_REQUESTS, []);
    const DEFAULT_MAINTENANCE = [
      {
        id: 'mnt_mod_ps4',
        title: 'تعديل جهاز PS4 (من 1.00 إلى 14.00 — تعديلة متصفح)',
        category: 'mod',
        device: 'PS4',
        symptom: 'الأجهزة على إصدار نظام 9.00 أو 11.00 أو أقل (لا يمكن تعديل الإصدارات الأحدث مثل 11.50+ حالياً).',
        solution: '1. التأكد من رقم النظام من الإعدادات ← النظام ← معلومات النظام.\n2. إيقاف التحديثات التلقائية وضبط DNS الحماية لمنع التحديث بالخطأ.\n3. إصدار 9.00: تفعيل GoldHEN عبر المتصفح وفلاشة USB المجهزة.\n4. إصدار 11.00: تفعيل GoldHEN عبر كبل الشبكة (PPPwn / قطعة التعديل التلقائية).\n5. تثبيت الألعاب بصيغة PKG من Debug Settings.',
        cost: '3$ (أو حسب سعر الصرف بالليرة)',
        createdAt: 1700000007
      },
      {
        id: 'mnt_mod_ps5',
        title: 'تعديل جهاز PS5 (من 1.00 إلى 14.00 — تعديلة متصفح)',
        category: 'mod',
        device: 'PS5',
        symptom: 'أجهزة PS5 على إصدارات النظام المنخفضة القابلة للتعديل (مثل 4.03 / 4.50 / 4.51).',
        solution: '1. إيقاف الإنترنت والتحديث التلقائي للنظام والألعاب فوراً قبل أي خطوة.\n2. تفعيل الثغرة عبر متصفح الجهاز أو قرص BD-JB حسب الإصدار.\n3. تشغيل etaHEN وتثبيت تطبيق itemzflow لإدارة وتشغيل الألعاب.\n4. نقل ألعاب PS4/PS5 المتوافقة وتشغيلها بدون إنترنت.',
        cost: '15$ (أو حسب سعر الصرف بالليرة)',
        createdAt: 1700000006
      },
      {
        id: 'mnt_ps5_heat',
        title: 'ارتفاع الحرارة وإطفاء الجهاز المفاجئ (PS5 / PS4)',
        category: 'ps5',
        device: 'PS4 / PS5',
        symptom: 'صوت مروحة عالي جداً أو رسالة "الجهاز ساخن جداً" وإطفاء مفاجئ أثناء اللعب.',
        solution: '1. فتح الجهاز وتنظيف المروحة والمشتت الحراري ومداخل الهواء من الغبار بالكامل.\n2. لأجهزة PS4: تنظيف المعجون القديم ووضع معجون حراري احترافي (Arctic MX-4/MX-6).\n3. لأجهزة PS5: فحص طبقة المعدن السائل (Liquid Metal) على المعالج وإعادة توزيعها إذا كان هناك بقعة جافة.\n4. اختبار الجهاز على لعبة ثقيلة لمدة 20 دقيقة للتأكد من استقرار الحرارة.',
        cost: 'صيانة دورية وتنظيف',
        createdAt: 1700000005
      },
      {
        id: 'mnt_hdmi_black',
        title: 'الجهاز يعمل (ضوء أبيض) لكن لا توجد صورة على الشاشة (HDMI)',
        category: 'ps5',
        device: 'PS4 / PS5',
        symptom: 'الشاشة سوداء أو "No Signal" رغم أن الجهاز شغال.',
        solution: '1. تجربة كبل HDMI أصلي ومدخل تلفاز آخر أولاً.\n2. الدخول للوضع الآمن (Safe Mode): إطفاء الجهاز بالكامل ثم الضغط المستمر على زر الباور 7 ثواني حتى الصفارة الثانية واختيار Change Video Output.\n3. إذا بقي بدون صورة: فحص منفذ HDMI تحت المجهر (أسنان مكسورة أو راجعة للخلف) أو فحص آيسي الصورة (HDMI Retimer IC) واستبداله.',
        cost: 'فحص منفذ / آيسي HDMI',
        createdAt: 1700000004
      },
      {
        id: 'mnt_ps4_hdd',
        title: 'بطء شديد، تعليق بالنظام، أو خطأ الهاردديسك (CE-34335-8)',
        category: 'ps4',
        device: 'PS4',
        symptom: 'الجهاز يعلّق بالقوائم أو يطلب إعادة تثبيت السوفتوير أو لا يتعرف على الهارد.',
        solution: '1. تجربة إعادة بناء قاعدة البيانات (Rebuild Database) من الوضع الآمن (Safe Mode) — لا تحذف الألعاب.\n2. إذا استمر التعليق أو ظهر خطأ CE-34335-8: فحص صحة الهارد (Bad Sectors).\n3. استبدال الهارد التالف بـ SSD أو HDD سليم وتثبيت ملف النظام الكامل عبر USB (بنفس الإصدار إذا كان الجهاز معدلاً).',
        cost: 'حسب سعة الهارد / SSD',
        createdAt: 1700000003
      },
      {
        id: 'mnt_locked_games',
        title: 'ظهور قفل على الألعاب أو خطأ تشغيل بعد التعديل',
        category: 'mod',
        device: 'PS4 / PS5',
        symptom: 'اللعبة لا تفتح ويظهر عليها رمز قفل أو خطأ CE-34878-0 بعد إعادة تشغيل الجهاز.',
        solution: '1. التأكد من تفعيل التعديل (GoldHEN للـ PS4 أو etaHEN للـ PS5) بعد كل إعادة تشغيل للجهاز.\n2. التأكد من تثبيت تحديث الباكبورت (Backport) المناسب لإصدار النظام (9.00 / 11.00).\n3. للأجهزة الأصلية (أونلاين): تفعيل الحساب كرئيسي (Primary / Console Sharing) وعمل Restore Licenses.',
        cost: 'دعم فني سريع',
        createdAt: 1700000002
      },
      {
        id: 'mnt_stick_drift',
        title: 'انحراف الأنالوج (Stick Drift) في يد PS5 DualSense / PS4',
        category: 'hardware',
        device: 'يدات تحكم',
        symptom: 'الكاميرا أو الشخصية تتحرك لحالها بدون لمس عصا التحكم.',
        solution: '1. فحص انحراف اليد عبر أداة اختبار اليدات (Gamepad Tester).\n2. تنظيف حساس البوتنشيومتر ببخاخ إلكترونيات إذا كان الانحراف بسيطاً.\n3. للحل النهائي: فك ولحام قطعة أنالوج جديدة أصلية أو الترقية إلى أنالوج مغناطيسي (Hall Effect) لا ينحرف مجدداً.',
        cost: 'صيانة يدات',
        createdAt: 1700000001
      }
    ];
    let maintArchive = loadJson(STORAGE_MAINT, DEFAULT_MAINTENANCE);
    if (!Array.isArray(maintArchive) || !maintArchive.length) maintArchive = DEFAULT_MAINTENANCE.slice();
    let maintFilter = 'all';
    let maintRequests = loadJson(STORAGE_MAINT_REQS, []);
    let maintReqFilter = 'all';
    let knownMaintReqIds = new Set(maintRequests.map(x => x.id));
    let currentTab = 'orders';
    let orderFilter = 'all';
    const STORAGE_ADMIN_SOUND = 'kop_admin_sound_v1';
    let adminSoundEnabled = true; try { adminSoundEnabled = localStorage.getItem(STORAGE_ADMIN_SOUND) !== 'off'; } catch {}
    const STORAGE_ADMIN_AUTO_WA = 'kop_admin_auto_wa_v1';
    let adminAutoWaEnabled = true; try { adminAutoWaEnabled = localStorage.getItem(STORAGE_ADMIN_AUTO_WA) !== 'off'; } catch {}
    function updateAdminAutoWaBtn() {
      const btn = document.getElementById('adminAutoWaToggleBtn');
      if (!btn) return;
      if (adminAutoWaEnabled) {
        btn.className = 'px-2.5 py-1.5 rounded-md bg-[#121824] border border-[#25D366]/35 text-[#4ADE80] hover:bg-[#25D366]/10 text-[11px] font-bold flex items-center gap-1.5 transition';
        btn.innerHTML = '<i data-lucide="message-circle" class="w-3.5 h-3.5"></i><span>واتساب تلقائي عند الجاهزية: مفعل</span>';
      } else {
        btn.className = 'px-2.5 py-1.5 rounded-md bg-[#121824] border border-white/10 text-slate-400 hover:text-white text-[11px] font-bold flex items-center gap-1.5 transition';
        btn.innerHTML = '<i data-lucide="message-circle-off" class="w-3.5 h-3.5"></i><span>واتساب تلقائي: معطل</span>';
      }
      if (window.lucide) lucide.createIcons();
    }
    let adminAudioCtx = null;
    let knownOrderIds = new Set(orders.map(x => x.id));
    let hasSeededCloudOrders = false;
    let adminPollTimer = null;

    function unlockAdminAudio() {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!adminAudioCtx) adminAudioCtx = new AC();
        if (adminAudioCtx.state === 'suspended') adminAudioCtx.resume().catch(() => {});
      } catch {}
    }

    function playAdminNewOrderSound(force = false) {
      if (!force && !adminSoundEnabled) return;
      try {
        unlockAdminAudio();
        if (!adminAudioCtx) return;
        const now = adminAudioCtx.currentTime;
        const notes = [659.25, 880.0, 1108.73];
        notes.forEach((freq, i) => {
          const osc = adminAudioCtx.createOscillator();
          const gain = adminAudioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.11);
          gain.gain.setValueAtTime(0.0001, now + i * 0.11);
          gain.gain.exponentialRampToValueAtTime(0.18, now + i * 0.11 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 0.34);
          osc.connect(gain);
          gain.connect(adminAudioCtx.destination);
          osc.start(now + i * 0.11);
          osc.stop(now + i * 0.11 + 0.36);
        });
      } catch {}
    }

    function updateAdminSoundBtn() {
      const btn = document.getElementById('adminSoundToggleBtn');
      if (!btn) return;
      if (adminSoundEnabled) {
        btn.className = 'px-2.5 py-1.5 rounded-md bg-[#121824] border border-emerald-500/35 text-emerald-400 hover:bg-emerald-500/10 text-[11px] font-bold flex items-center gap-1.5 transition';
        btn.innerHTML = '<i data-lucide="volume-2" class="w-3.5 h-3.5"></i><span>صوت الطلبات: مفعل</span>';
      } else {
        btn.className = 'px-2.5 py-1.5 rounded-md bg-[#121824] border border-white/10 text-slate-400 hover:text-white text-[11px] font-bold flex items-center gap-1.5 transition';
        btn.innerHTML = '<i data-lucide="volume-x" class="w-3.5 h-3.5"></i><span>صوت الطلبات: صامت</span>';
      }
      if (window.lucide) lucide.createIcons();
    }

    function checkAndAlertNewOrders(list, silentSeed = false) {
      const incoming = [];
      (list || []).forEach(o => {
        if (!o || !o.id) return;
        if (!knownOrderIds.has(o.id)) {
          knownOrderIds.add(o.id);
          if (!silentSeed) incoming.push(o);
        }
      });
      if (incoming.length > 0) {
        const newest = incoming[0];
        playAdminNewOrderSound();
        showToast(incoming.length === 1
          ? `وصل طلب جديد! ${newest.code || ''} — ${newest.customerName || ''}`
          : `وصلت ${incoming.length} طلبات جديدة!`);
      }
    }

    function startAdminAutoPoll() {
      if (adminPollTimer) return;
      adminPollTimer = setInterval(async () => {
        const gate = document.getElementById('pinGate');
        if (gate && !gate.classList.contains('hidden')) return;
        const changed = await syncFromFirebase();
        if (changed) {
          if (currentTab === 'orders') renderOrders();
          if (currentTab === 'requests') renderRequests();
          if (currentTab === 'maintenance') renderMaintenance();
        }
      }, 6000);
    }

    function fbUrl() {
      const u = (settings.firebaseUrl || 'https://king-of-playstation-default-rtdb.firebaseio.com').trim().replace(/\/+$/, '');
      return u.startsWith('http') ? u : '';
    }

    async function syncFromFirebase() {
      const fb = fbUrl();
      document.getElementById('syncBadge').textContent = fb ? 'المزامنة: سحابية (Firebase)' : 'المزامنة: محلية';
      if (!fb) return false;
      let changed = false;
      try {
        const [oRes, rRes, mRes, mrRes] = await Promise.all([
          fetch(`${fb}/orders.json`).then(r => r.json()).catch(() => null),
          fetch(`${fb}/game_requests.json`).then(r => r.json()).catch(() => null),
          fetch(`${fb}/maintenance_archive.json`).then(r => r.json()).catch(() => null),
          fetch(`${fb}/maintenance_requests.json`).then(r => r.json()).catch(() => null)
        ]);
        if (oRes && typeof oRes === 'object') {
          const prevSig = JSON.stringify(orders);
          const map = new Map(orders.map(x => [x.id, x]));
          Object.values(oRes).filter(Boolean).forEach(x => map.set(x.id, x));
          orders = Array.from(map.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          saveJson(STORAGE_ORDERS, orders);
          checkAndAlertNewOrders(orders, !hasSeededCloudOrders);
          hasSeededCloudOrders = true;
          if (JSON.stringify(orders) !== prevSig) changed = true;
        } else if (!hasSeededCloudOrders) {
          hasSeededCloudOrders = true;
        }
        if (rRes && typeof rRes === 'object') {
          const prevReqSig = JSON.stringify(gameRequests);
          const map = new Map(gameRequests.map(x => [x.id, x]));
          Object.values(rRes).filter(Boolean).forEach(x => map.set(x.id, x));
          gameRequests = Array.from(map.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          saveJson(STORAGE_REQUESTS, gameRequests);
          if (JSON.stringify(gameRequests) !== prevReqSig) changed = true;
        }
        if (mRes && typeof mRes === 'object') {
          const prevMSig = JSON.stringify(maintArchive);
          const map = new Map(maintArchive.map(x => [x.id, x]));
          Object.values(mRes).filter(Boolean).forEach(x => map.set(x.id, x));
          maintArchive = Array.from(map.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          saveJson(STORAGE_MAINT, maintArchive);
          if (JSON.stringify(maintArchive) !== prevMSig) changed = true;
        }
        if (mrRes && typeof mrRes === 'object') {
          const prevMRSig = JSON.stringify(maintRequests);
          const map = new Map(maintRequests.map(x => [x.id, x]));
          Object.values(mrRes).filter(Boolean).forEach(x => map.set(x.id, x));
          maintRequests = Array.from(map.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          saveJson(STORAGE_MAINT_REQS, maintRequests);
          const newMRs = maintRequests.filter(x => x && x.id && !knownMaintReqIds.has(x.id));
          newMRs.forEach(x => knownMaintReqIds.add(x.id));
          if (hasSeededCloudOrders && newMRs.length > 0) {
            playAdminNewOrderSound();
            showToast(`طلب صيانة/تعديل جديد: ${newMRs[0].customerName || ''} (${newMRs[0].device || ''})`);
          }
          if (JSON.stringify(maintRequests) !== prevMRSig) changed = true;
        }
      } catch {}
      return changed;
    }

    function switchTab(tab) {
      currentTab = tab;
      ['orders', 'requests', 'library', 'settings', 'maintenance', 'qr', 'bot'].forEach(t => {
        document.getElementById('tab' + t.charAt(0).toUpperCase() + t.slice(1)).classList.toggle('hidden', t !== tab);
      });
      document.querySelectorAll('.tab-btn').forEach(b => {
        const act = b.dataset.tab === tab;
        b.className = `tab-btn px-4 py-2 rounded-t-md text-xs whitespace-nowrap flex items-center gap-1.5 ${
          act ? 'font-extrabold bg-[#121824] text-[#FFD600] border border-b-0 border-white/15' : 'font-bold text-slate-400 hover:text-white'
        }`;
      });
      if (tab === 'orders') renderOrders();
      if (tab === 'requests') renderRequests();
      if (tab === 'library') renderLibrary();
      if (tab === 'settings') fillSettings();
      if (tab === 'maintenance') renderMaintenance();
      if (tab === 'qr') {
        document.getElementById('qrUrlInput').value = settings.qrUrl || '';
        renderQr(document.getElementById('qrUrlInput').value);
      }
      if (tab === 'bot' && typeof window.renderBotSection === 'function') {
        window.renderBotSection();
      }
      if (window.lucide) lucide.createIcons();
    }

    let openOrderModalId = null;

    function resolveGameCover(g) {
      if (g && g.img) return g.img;
      const t = (g && g.title ? g.title : '').trim().toLowerCase();
      if (!t) return '';
      const exact = games.find(x => (x.title || '').trim().toLowerCase() === t);
      if (exact && exact.img) return exact.img;
      const partial = games.find(x => (x.title || '').trim().toLowerCase().includes(t) || t.includes((x.title || '').trim().toLowerCase()));
      return partial ? (partial.img || '') : '';
    }

    window.openOrderDetails = function(orderId) {
      openOrderModalId = orderId;
      renderOrderModal();
      document.getElementById('orderDetailsModal').classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    };

    window.closeOrderDetails = function() {
      openOrderModalId = null;
      document.getElementById('orderDetailsModal').classList.add('hidden');
    };

    document.getElementById('odmCloseBtn').addEventListener('click', window.closeOrderDetails);
    document.getElementById('orderDetailsModal').addEventListener('click', (e) => {
      if (e.target.id === 'orderDetailsModal') window.closeOrderDetails();
    });

    window.toggleOrderGameTick = async function(orderId, idx) {
      const o = orders.find(x => x.id === orderId);
      if (!o) return;
      const total = (o.games || []).length;
      const set = new Set(Array.isArray(o.copiedIndexes) ? o.copiedIndexes.map(Number) : []);
      if (set.has(idx)) set.delete(idx);
      else set.add(idx);
      o.copiedIndexes = Array.from(set).sort((a, b) => a - b);
      o.copiedCount = o.copiedIndexes.length;

      // Sync progress to TV automatically without ever auto-completing 'done'
      if (o.status !== 'done') {
        if (o.copiedCount > 0 && o.status === 'new') {
          o.status = 'progress';
        }
        if (total > 0) {
          const calcPct = Math.round((o.copiedCount / total) * 100);
          o.progressPct = o.copiedCount === 0 ? 5 : Math.min(95, Math.max(10, calcPct));
        }
      }

      saveJson(STORAGE_ORDERS, orders);
      renderOrders();
      if (openOrderModalId === orderId) renderOrderModal();
      if (bc) bc.postMessage({ type: 'ORDER_UPDATED', order: o });
      const fb = fbUrl();
      if (fb) {
        try { await fetch(`${fb}/orders/${o.id}.json`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o) }); } catch (e) {}
      }
      showToast(`تم تحديث الشاشة: ${o.copiedCount} من ${total} ألعاب منسوخة`);
    };

    function renderOrderModal() {
      if (!openOrderModalId) return;
      const o = orders.find(x => x.id === openOrderModalId);
      if (!o) { window.closeOrderDetails(); return; }

      const gamesArr = o.games || [];
      const copiedSet = new Set(Array.isArray(o.copiedIndexes) ? o.copiedIndexes.map(Number) : []);
      const copiedCount = copiedSet.size;
      const pct = Number(o.progressPct || 0);

      document.getElementById('odmCode').textContent = o.code || '';
      document.getElementById('odmName').textContent = o.customerName || '';
      const phoneEl = document.getElementById('odmPhone');
      if (o.customerPhone) {
        phoneEl.innerHTML = `<i data-lucide="phone" class="w-3 h-3 text-[#008FE5]"></i>${esc(o.customerPhone)}`;
        phoneEl.classList.remove('hidden');
      } else {
        phoneEl.classList.add('hidden');
      }
      document.getElementById('odmBundle').classList.toggle('hidden', o.orderType !== 'console_bundle');
      document.getElementById('odmCopyBtn').onclick = () => window.copyOrder(o.id);

      const priceTxt = o.orderType === 'console_bundle'
        ? '<span class="text-emerald-400 font-extrabold">مشمول ضمن سعر الجهاز</span>'
        : `<span class="text-emerald-400 font-black tabular-nums" dir="ltr">${o.totalUSD || 0}$</span>`;

      document.getElementById('odmBody').innerHTML = `
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div class="bg-[#0B0F17] border border-white/10 rounded-md px-3 py-2">
            <p class="text-[10px] text-slate-500 font-bold">الجهاز</p>
            <p class="text-white font-extrabold mt-0.5">${esc(o.device)}</p>
          </div>
          <div class="bg-[#0B0F17] border border-white/10 rounded-md px-3 py-2">
            <p class="text-[10px] text-slate-500 font-bold">الحجم الكلي</p>
            <p class="text-[#38BDF8] font-extrabold tabular-nums mt-0.5" dir="ltr">${o.totalGB || 0} GB</p>
          </div>
          <div class="bg-[#0B0F17] border border-white/10 rounded-md px-3 py-2">
            <p class="text-[10px] text-slate-500 font-bold">التكلفة</p>
            <p class="mt-0.5">${priceTxt}</p>
          </div>
          <div class="bg-[#0B0F17] border border-white/10 rounded-md px-3 py-2">
            <p class="text-[10px] text-slate-500 font-bold">حالة النسخ للشاشة</p>
            <p class="text-[#FFD600] font-black tabular-nums mt-0.5">${copiedCount} / ${gamesArr.length} ألعاب (${pct}%)</p>
          </div>
        </div>

        ${o.note ? `<div class="px-3.5 py-2 rounded-md bg-amber-500/10 border border-amber-500/25 text-xs font-bold text-amber-200">ملاحظة الزبون: ${esc(o.note)}</div>` : ''}

        <div class="space-y-2.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-extrabold text-white">الألعاب المطلوبة — اضغط على اللعبة لتعليمها كمنسوخة وتحديث الشاشة فوراً</span>
            <span class="text-[11px] font-bold text-emerald-400 tabular-nums">${copiedCount} من ${gamesArr.length}</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${gamesArr.map((g, idx) => {
              const cover = resolveGameCover(g);
              const isTicked = copiedSet.has(idx);
              return `
              <button type="button" onclick="toggleOrderGameTick('${o.id}', ${idx})"
                class="w-full text-right flex items-center gap-3 p-2.5 rounded-lg border transition ${isTicked ? 'bg-emerald-500/10 border-emerald-500/45' : 'bg-[#0B0F17] border-white/10 hover:border-[#008FE5]/60'}">
                <div class="relative w-24 h-14 rounded-md overflow-hidden bg-[#121824] border border-white/10 shrink-0">
                  ${cover ? `<img src="${esc(cover)}" alt="${esc(g.title)}" class="w-full h-full object-cover object-top" onerror="this.style.display='none'" />` : ''}
                  <span class="absolute bottom-0.5 right-0.5 px-1.5 py-0.2 rounded bg-[#0B0F17]/90 text-[10px] font-black text-slate-200 tabular-nums" dir="ltr">${String(idx + 1).padStart(2, '0')}</span>
                </div>
                <div class="min-w-0 flex-1">
                  <p class="text-xs font-extrabold truncate ${isTicked ? 'line-through text-emerald-300' : 'text-white'}" dir="ltr" style="text-align:right;">${esc(g.title)}</p>
                  <p class="text-[11px] font-bold text-slate-400 tabular-nums mt-1" dir="ltr" style="text-align:right;">${g.size || 0} GB</p>
                </div>
                <div class="w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition ${isTicked ? 'bg-emerald-500 border-emerald-500 text-[#0B0F17]' : 'border-white/25 text-transparent'}">
                  <i data-lucide="check" class="w-4 h-4"></i>
                </div>
              </button>`;
            }).join('')}
          </div>
        </div>
      `;

      document.getElementById('odmFooter').innerHTML = `
        <div class="flex flex-wrap items-center gap-2">
          <div class="inline-flex p-0.5 rounded-md bg-[#121824] border border-white/10">
            <button type="button" onclick="setOrderStatus('${o.id}','new')" class="px-3 py-1.5 rounded text-xs font-extrabold transition ${o.status==='new'?'bg-[#FFD600] text-[#0B0F17]':'text-slate-400 hover:text-white'}">جديد</button>
            <button type="button" onclick="setOrderStatus('${o.id}','progress')" class="px-3 py-1.5 rounded text-xs font-extrabold transition ${o.status==='progress'?'bg-[#008FE5] text-white':'text-slate-400 hover:text-white'}">قيد التحميل</button>
            <button type="button" onclick="setOrderStatus('${o.id}','done')" class="px-3 py-1.5 rounded text-xs font-extrabold transition ${o.status==='done'?'bg-emerald-500 text-[#0B0F17]':'text-slate-400 hover:text-white'}">جاهز للتسليم</button>
          </div>
          ${o.status === 'done' ? `<button type="button" onclick="notifyCustomerReady('${o.id}')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-extrabold bg-emerald-500/15 border border-emerald-500/45 text-emerald-400 hover:bg-emerald-500/25 transition"><i data-lucide="bell-ring" class="w-3.5 h-3.5"></i><span>إشعار ورنة للزبون</span></button>` : ''}
          ${formatSyrianWaPhone(o.customerPhone) ? `<button type="button" onclick="sendWhatsAppReady('${o.id}')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-extrabold bg-[#25D366]/15 border border-[#25D366]/45 text-[#4ADE80] hover:bg-[#25D366]/25 transition"><i data-lucide="message-circle" class="w-3.5 h-3.5"></i><span>واتساب: جهازك جاهز</span></button>` : ''}
        </div>
        <div class="flex flex-wrap items-center gap-2.5 text-xs font-bold tabular-nums">
          <select onchange="setOrderEta('${o.id}', this.value)" class="px-2.5 py-1.5 rounded-md bg-[#121824] border border-white/15 text-[11px] font-bold text-slate-200 focus:outline-none focus:border-[#008FE5]">
            <option value="" ${!o.etaMinutes ? 'selected' : ''}>الانتهاء: تلقائي (~${Math.max(5, Math.round(((100 - pct) / 100) * ((o.totalGB || 100) / 5.5)))} د)</option>
            ${[15, 30, 45, 60, 90, 120].map(m => `<option value="${m}" ${Number(o.etaMinutes)===m ? 'selected' : ''}>خلال ${m} دقيقة</option>`).join('')}
          </select>
          <div class="flex items-center gap-1 bg-[#121824] border border-white/10 rounded-md px-2 py-1">
            ${[25, 50, 75, 100].map(p => `
              <button type="button" onclick="setOrderPct('${o.id}', ${p})" class="px-2 py-0.5 rounded text-[11px] font-extrabold transition ${pct===p?'bg-[#008FE5] text-white':'text-slate-400 hover:text-white'}">${p}%</button>
            `).join('')}
          </div>
        </div>
      `;
      if (window.lucide) lucide.createIcons();
    }

    function renderOrders() {
      document.getElementById('ordersBadge').textContent = orders.filter(o => o.status === 'new').length;
      document.getElementById('statTotal').textContent = orders.length;
      document.getElementById('statNew').textContent = orders.filter(o => o.status === 'new').length;
      document.getElementById('statProg').textContent = orders.filter(o => o.status === 'progress').length;
      document.getElementById('statDone').textContent = orders.filter(o => o.status === 'done').length;

      const todayStr = new Date().toDateString();
      const todayOrders = orders.filter(o => !o.createdAt || new Date(o.createdAt).toDateString() === todayStr);
      const todayUsd = todayOrders.reduce((sum, o) => sum + (o.orderType === 'console_bundle' ? 0 : Number(o.totalUSD || 0)), 0);
      const todayBundles = todayOrders.filter(o => o.orderType === 'console_bundle').length;
      const rate = Number(settings.exchangeRate) || 13500;
      const todaySyp = Math.round(todayUsd * rate).toLocaleString('en-US');
      const usdFmt = Number.isInteger(todayUsd) ? String(todayUsd) : todayUsd.toFixed(1);
      const usdEl = document.getElementById('statSalesUsd');
      const sypEl = document.getElementById('statSalesSyp');
      if (usdEl) usdEl.textContent = `${usdFmt}$`;
      if (sypEl) sypEl.textContent = todayBundles > 0 ? `${todaySyp} ل.س • +${todayBundles} جهاز` : `${todaySyp} ل.س`;

      const q = (document.getElementById('orderSearch')?.value || '').trim().toLowerCase();
      const filtered = orders.filter(o => {
        if (orderFilter === 'bundle' && o.orderType !== 'console_bundle') return false;
        if (['new', 'progress', 'done'].includes(orderFilter) && o.status !== orderFilter) return false;
        if (!q) return true;
        return (o.code || '').toLowerCase().includes(q)
          || (o.customerName || '').toLowerCase().includes(q)
          || (o.customerPhone || '').toLowerCase().includes(q)
          || (o.device || '').toLowerCase().includes(q);
      });

      const box = document.getElementById('ordersList');
      if (!filtered.length) {
        box.innerHTML = `<div class="bg-[#121824] border border-white/10 rounded-lg p-12 text-center space-y-2">
          <p class="text-xs font-bold text-slate-400">${orders.length ? 'لا توجد طلبات مطابقة للبحث أو الفلتر.' : 'لا توجد طلبات واردة حالياً.'}</p>
        </div>`;
        return;
      }
      const statusMeta = {
        new:      { label: 'جديد',         border: 'border-r-[#FFD600]', badge: 'bg-[#FFD600]/15 text-[#FFD600] border-[#FFD600]/35' },
        progress: { label: 'قيد التحميل',  border: 'border-r-[#008FE5]', badge: 'bg-[#008FE5]/15 text-[#38BDF8] border-[#008FE5]/35' },
        done:     { label: 'جاهز للتسليم', border: 'border-r-emerald-500', badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/35' }
      };

      box.innerHTML = filtered.map(o => {
        const sm = statusMeta[o.status] || statusMeta.new;
        const pct = Number(o.progressPct || 0);
        const gamesArr = o.games || [];
        const copiedCount = Array.isArray(o.copiedIndexes) ? o.copiedIndexes.length : Number(o.copiedCount || 0);
        const priceHtml = o.orderType === 'console_bundle'
          ? '<span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-extrabold">مشمول مع الجهاز</span>'
          : (o.totalUSD > 0 ? `<span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-black tabular-nums" dir="ltr">${o.totalUSD}$</span>` : '');

        return `
        <div class="bg-[#121824] border border-white/10 border-r-[3px] ${sm.border} rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-3 hover:border-white/20 transition">
          <!-- Clickable Customer Identity -->
          <button type="button" onclick="openOrderDetails('${o.id}')" class="text-right flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px] group">
            <span class="px-2.5 py-1 rounded bg-[#0B0F17] border border-[#FFD600]/45 text-[#FFD600] text-xs font-black tabular-nums tracking-wide" dir="ltr">${esc(o.code)}</span>
            <span class="font-black text-base text-white group-hover:text-[#38BDF8] transition">${esc(o.customerName)}</span>
            <span class="px-2 py-0.5 rounded bg-[#0B0F17] border border-white/10 text-xs font-extrabold text-slate-200">${esc(o.device)}</span>
            <span class="px-2 py-0.5 rounded bg-[#008FE5]/10 border border-[#008FE5]/25 text-xs font-extrabold text-[#38BDF8] tabular-nums" dir="ltr">${gamesArr.length} ألعاب • ${o.totalGB || 0} GB</span>
            ${copiedCount > 0 ? `<span class="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-[11px] font-extrabold tabular-nums">منسوخ ${copiedCount}/${gamesArr.length}</span>` : ''}
            ${o.orderType === 'console_bundle' ? '<span class="px-2 py-0.5 rounded bg-[#FFD600]/15 border border-[#FFD600]/35 text-[#FFD600] text-[11px] font-extrabold">جهاز + ألعاب</span>' : ''}
            ${priceHtml}
            <span class="text-[11px] font-bold text-slate-500 tabular-nums">${esc(o.time || '')}</span>
          </button>

          <!-- Clean Quick Controls -->
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" onclick="openOrderDetails('${o.id}')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0B0F17] border border-[#008FE5]/40 text-xs font-extrabold text-[#38BDF8] hover:bg-[#008FE5]/15 transition">
              <i data-lucide="layout-grid" class="w-3.5 h-3.5"></i>
              <span>الألعاب والتفاصيل</span>
            </button>

            <div class="inline-flex p-0.5 rounded-md bg-[#0B0F17] border border-white/10">
              <button type="button" onclick="setOrderStatus('${o.id}','new')" class="px-2.5 py-1 rounded text-[11px] font-extrabold transition ${o.status==='new'?'bg-[#FFD600] text-[#0B0F17]':'text-slate-400 hover:text-white'}">جديد</button>
              <button type="button" onclick="setOrderStatus('${o.id}','progress')" class="px-2.5 py-1 rounded text-[11px] font-extrabold transition ${o.status==='progress'?'bg-[#008FE5] text-white':'text-slate-400 hover:text-white'}">تحميل ${o.status==='progress'?pct+'%':''}</button>
              <button type="button" onclick="setOrderStatus('${o.id}','done')" class="px-2.5 py-1 rounded text-[11px] font-extrabold transition ${o.status==='done'?'bg-emerald-500 text-[#0B0F17]':'text-slate-400 hover:text-white'}">جاهز</button>
            </div>

            ${o.status === 'done' ? `<button type="button" onclick="notifyCustomerReady('${o.id}')" title="إشعار ورنة للزبون" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-extrabold bg-emerald-500/15 border border-emerald-500/45 text-emerald-400 hover:bg-emerald-500/25 transition"><i data-lucide="bell-ring" class="w-3.5 h-3.5"></i><span>رنة</span></button>` : ''}
            ${o.status === 'done' && formatSyrianWaPhone(o.customerPhone) ? `<button type="button" onclick="sendWhatsAppReady('${o.id}')" title="إرسال رسالة واتساب للزبون" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-extrabold bg-[#25D366]/15 border border-[#25D366]/45 text-[#4ADE80] hover:bg-[#25D366]/25 transition"><i data-lucide="message-circle" class="w-3.5 h-3.5"></i><span>واتساب</span></button>` : ''}

            <button type="button" onclick="delOrder('${o.id}')" title="حذف الطلب" class="w-8 h-8 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 flex items-center justify-center transition">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
      `;}).join('');
      if (openOrderModalId) renderOrderModal();
      if (window.lucide) lucide.createIcons();
    }

    window.copyOrder = function(id) {
      const o = orders.find(x => x.id === id);
      if (!o) return;
      const gamesTxt = (o.games || []).map((g, i) => `${i + 1}. ${g.title} (${g.size}GB)`).join('\n');
      const priceTxt = o.orderType === 'console_bundle' ? 'شراء جهاز + ألعاب (مشمول ضمن سعر الجهاز)' : `${o.totalUSD || 0}$`;
      const txt = `طلب ${o.code} | ${o.customerName} (${o.customerPhone || ''})\nالجهاز: ${o.device} | ${priceTxt}\nالحجم: ${o.totalGB || 0} GB\nالألعاب:\n${gamesTxt}`;
      navigator.clipboard?.writeText(txt).then(() => showToast('تم نسخ تفاصيل الطلب')).catch(() => showToast('تعذر النسخ'));
    };

    function formatSyrianWaPhone(raw) {
      let digits = String(raw || '').replace(/\D/g, '');
      if (!digits) return '';
      if (digits.startsWith('00')) digits = digits.slice(2);
      if (digits.startsWith('09') && digits.length === 10) digits = '963' + digits.slice(1);
      else if (digits.startsWith('9') && digits.length === 9) digits = '963' + digits;
      return digits.length >= 10 ? digits : '';
    }

    window.sendWhatsAppReady = function(id) {
      const o = orders.find(x => x.id === id);
      if (!o) return;
      const waPhone = formatSyrianWaPhone(o.customerPhone);
      if (!waPhone) { showToast('رقم هاتف الزبون غير مكتمل'); return; }
      const rate = Number(settings.exchangeRate) || 13500;
      const sypTxt = Math.round(Number(o.totalUSD || 0) * rate).toLocaleString('en-US');
      const priceLine = o.orderType === 'console_bundle'
        ? 'مشمول ضمن سعر الجهاز'
        : `${o.totalUSD || 0}$ (${sypTxt} ل.س)`;
      const msg = [
        `مرحباً ${o.customerName || 'أهلاً بك'}،`,
        `جهازك (${o.device || 'PlayStation'}) جاهز للاستلام في مركز ملك البلايستيشن!`,
        `رقم الطلب: ${o.code || ''}`,
        `الألعاب: ${(o.games || []).length} ألعاب (${o.totalGB || 0} GB)`,
        `التكلفة: ${priceLine}`,
        `العنوان: دمشق — البحصة — الساحة الرئيسية — خلف فندق كريستال`,
        `بانتظارك!`
      ].join('\n');
      window.open(`https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    };

    window.setOrderStatus = async function(id, st) {
      const o = orders.find(x => x.id === id);
      if (!o) return;
      const wasDone = o.status === 'done';
      o.status = st;
      if (st === 'progress' && !o.progressPct) o.progressPct = 35;
      if (st === 'done') {
        o.progressPct = 100;
        o.readyNotifiedAt = Date.now();
        if (!wasDone && adminAutoWaEnabled && formatSyrianWaPhone(o.customerPhone)) {
          window.sendWhatsAppReady(o.id);
        }
      }
      saveJson(STORAGE_ORDERS, orders);
      if (bc) bc.postMessage({ type: 'ORDER_UPDATED' });
      renderOrders();
      const fb = fbUrl();
      if (fb) try { await fetch(`${fb}/orders/${o.id}.json`, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(o) }); } catch {}
      if (st === 'done') showToast(`تم تجهيز ${o.code} وإرسال إشعار الجاهزية للزبون`);
    };

    window.setOrderPct = async function(id, pct) {
      const o = orders.find(x => x.id === id);
      if (!o) return;
      o.progressPct = Number(pct);
      o.status = o.progressPct >= 100 ? 'done' : o.progressPct > 0 ? 'progress' : 'new';
      if (o.status === 'done') o.readyNotifiedAt = Date.now();
      saveJson(STORAGE_ORDERS, orders);
      if (bc) bc.postMessage({ type: 'ORDER_UPDATED' });
      const fb = fbUrl();
      if (fb) try { await fetch(`${fb}/orders/${o.id}.json`, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(o) }); } catch {}
      renderOrders();
    };

    window.notifyCustomerReady = async function(id) {
      const o = orders.find(x => x.id === id);
      if (!o) return;
      o.status = 'done';
      o.progressPct = 100;
      o.readyNotifiedAt = Date.now();
      saveJson(STORAGE_ORDERS, orders);
      if (bc) bc.postMessage({ type: 'ORDER_UPDATED' });
      const fb = fbUrl();
      if (fb) try { await fetch(`${fb}/orders/${o.id}.json`, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(o) }); } catch {}
      renderOrders();
      showToast(`تم إرسال إشعار الجاهزية للطلب ${o.code}`);
    };

    window.setOrderEta = async function(id, mins) {
      const o = orders.find(x => x.id === id);
      if (!o) return;
      if (mins === '') {
        delete o.etaMinutes;
        delete o.etaReadyAt;
      } else {
        const m = Number(mins);
        o.etaMinutes = m;
        o.etaReadyAt = Date.now() + m * 60000;
      }
      saveJson(STORAGE_ORDERS, orders);
      if (bc) bc.postMessage({ type: 'ORDER_UPDATED' });
      const fb = fbUrl();
      if (fb) try { await fetch(`${fb}/orders/${o.id}.json`, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(o) }); } catch {}
      renderOrders();
      showToast(mins ? `تم تحديد الانتهاء خلال ${mins} دقيقة` : 'تم ضبط الوقت التلقائي');
    };

    window.delOrder = async function(id) {
      orders = orders.filter(x => x.id !== id);
      saveJson(STORAGE_ORDERS, orders);
      if (bc) bc.postMessage({ type: 'ORDER_UPDATED' });
      const fb = fbUrl();
      if (fb) try { await fetch(`${fb}/orders/${id}.json`, { method: 'DELETE' }); } catch {}
      renderOrders();
    };

    function renderRequests() {
      document.getElementById('requestsBadge').textContent = gameRequests.length;
      const box = document.getElementById('requestsList');
      if (!gameRequests.length) {
        box.innerHTML = '<div class="bg-[#121824] border border-white/10 rounded-lg p-10 text-center text-xs font-bold text-slate-400">لا توجد طلبات ألعاب ناقصة حالياً.</div>';
        return;
      }
      box.innerHTML = gameRequests.map(r => `
        <div class="bg-[#121824] border border-white/10 rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <span class="font-extrabold text-sm text-white">${esc(r.title)}</span>
              <span class="px-2 py-0.5 rounded bg-[#0B0F17] border border-[#FFD600]/40 text-[#FFD600] text-[10px] font-bold">${esc(r.platform || 'PS5')}</span>
            </div>
            <p class="text-[11px] text-slate-400">${r.contact ? 'الزبون: ' + esc(r.contact) + ' • ' : ''}${r.note ? esc(r.note) : ''}</p>
          </div>
          <div class="flex gap-2">
            <button type="button" onclick="useRequest('${r.id}')" class="px-3 py-1.5 rounded-md bg-[#008FE5] text-white text-xs font-bold">+ إضافة للمكتبة</button>
            <button type="button" onclick="delRequest('${r.id}')" class="px-3 py-1.5 rounded-md bg-white/10 text-slate-300 text-xs font-bold hover:text-red-400">حذف</button>
          </div>
        </div>
      `).join('');
    }

    window.useRequest = function(id) {
      const r = gameRequests.find(x => x.id === id);
      if (!r) return;
      switchTab('library');
      document.getElementById('nTitle').value = r.title;
      document.getElementById('nArabic').value = r.title;
      document.getElementById('nPlatform').value = r.platform === 'PS5 & PS4' ? 'PS4 / PS5' : (r.platform || 'PS5');
      showToast('تم تعبئة الاسم — أكمل الحجم والصورة واضغط حفظ');
    };

    window.delRequest = async function(id) {
      gameRequests = gameRequests.filter(x => x.id !== id);
      saveJson(STORAGE_REQUESTS, gameRequests);
      const fb = fbUrl();
      if (fb) try { await fetch(`${fb}/game_requests/${id}.json`, { method: 'DELETE' }); } catch {}
      renderRequests();
    };

    function renderLibrary() {
      const q = (document.getElementById('libSearch').value || '').trim().toLowerCase();
      const list = games.filter(g => !q || g.title.toLowerCase().includes(q) || (g.arabic || '').toLowerCase().includes(q));
      document.getElementById('libCount').textContent = games.length;
      document.getElementById('libList').innerHTML = list.map(g => `
        <div class="bg-[#0B0F17] border border-white/10 rounded-md p-2.5 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="text-xs font-extrabold text-white truncate">${esc(g.title)}</p>
            <p class="text-[11px] text-slate-400 tabular-nums">${Array.isArray(g.platform) ? g.platform.join(' / ') : g.platform} • ${g.size} GB</p>
          </div>
          <div class="flex gap-1 shrink-0">
            <button type="button" onclick="editGame('${g.id}')" class="px-2 py-1 rounded bg-white/10 text-[11px] font-bold text-slate-200">تعديل</button>
            <button type="button" onclick="delGame('${g.id}')" class="px-2 py-1 rounded bg-red-500/15 text-[11px] font-bold text-red-400">حذف</button>
          </div>
        </div>
      `).join('');
    }

    window.editGame = function(id) {
      const g = games.find(x => x.id === id);
      if (!g) return;
      document.getElementById('editGameId').value = g.id;
      document.getElementById('gameFormTitle').textContent = 'تعديل: ' + g.title;
      document.getElementById('cancelEditBtn').classList.remove('hidden');
      document.getElementById('nTitle').value = g.title;
      document.getElementById('nArabic').value = g.arabic || '';
      const pArr = Array.isArray(g.platform) ? g.platform : [g.platform];
      document.getElementById('nPlatform').value = pArr.length > 1 ? 'PS4 / PS5' : pArr[0];
      document.getElementById('nGenre').value = g.genre || 'action';
      document.getElementById('nSize').value = g.size;
      document.getElementById('nPriceOverride').value = g.priceOverride ?? '';
      document.getElementById('nImage').value = g.img || '';
      document.getElementById('nYoutube').value = g.ytUrl || '';
      const fws = Array.isArray(g.fw) ? g.fw : [];
      document.getElementById('nFw900').checked = fws.includes('9.00');
      document.getElementById('nFw1100').checked = fws.includes('11.00');
      document.getElementById('nFwOrig').checked = fws.includes('Retail') || fws.length === 0;
      document.getElementById('nIsNew').checked = Boolean(g.isNew);
      document.getElementById('nAr').checked = Boolean(g.ar);
      document.getElementById('nCoop').checked = Boolean(g.coop);
      document.getElementById('nKids').checked = Boolean(g.kids);
      document.getElementById('gameForm').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    window.delGame = function(id) {
      games = games.filter(x => x.id !== id);
      saveJson(STORAGE_GAMES, games);
      renderLibrary();
      showToast('تم حذف اللعبة');
    };

    function fillSettings() {
      document.getElementById('sPrice').value = settings.defaultPrice;
      document.getElementById('sRate').value = settings.exchangeRate;
      document.getElementById('sPin').value = settings.adminPin || '1234';
      document.getElementById('sTier1Count').value = settings.tier1Count;
      document.getElementById('sTier1Pct').value = settings.tier1Pct;
      document.getElementById('sTier2Count').value = settings.tier2Count;
      document.getElementById('sTier2Pct').value = settings.tier2Pct;
      document.getElementById('sFirebaseUrl').value = settings.firebaseUrl || '';
      document.getElementById('sTvTicker').value = settings.tvTicker || '';
    }

    function renderQr(url) {
      const wrap = document.getElementById('qrCanvasWrap');
      wrap.innerHTML = '';
      if (window.QRCode && url) new QRCode(wrap, { text: url, width: 190, height: 190, colorDark: '#131F30', colorLight: '#ffffff' });
    }

    document.getElementById('pinForm').addEventListener('submit', e => {
      e.preventDefault();
      if (document.getElementById('pinInput').value.trim() === String(settings.adminPin || '1234')) {
        unlockAdminAudio();
        document.getElementById('pinGate').classList.add('hidden');
        syncFromFirebase().then(() => { renderOrders(); renderRequests(); renderMaintenance(); startAdminAutoPoll(); });
      } else {
        document.getElementById('pinError').classList.remove('hidden');
      }
    });

    document.querySelectorAll('.ord-flt').forEach(btn => {
      btn.addEventListener('click', () => {
        orderFilter = btn.dataset.filter;
        document.querySelectorAll('.ord-flt').forEach(b => {
          const act = b.dataset.filter === orderFilter;
          b.className = `ord-flt px-3 py-1.5 rounded-md text-xs ${
            act ? 'font-extrabold bg-[#008FE5] text-white' : 'font-bold bg-[#0B0F17] border border-white/10 text-slate-300 hover:text-white'
          }`;
        });
        renderOrders();
      });
    });

    document.getElementById('orderSearch').addEventListener('input', renderOrders);

    document.getElementById('addDemoOrderBtn').addEventListener('click', () => {
      const num = 100 + orders.length + 1;
      const isBundle = orders.length % 2 === 0;
      const demo = {
        id: 'ord_' + Date.now(),
        code: '#KOP-' + num,
        customerName: isBundle ? 'أحمد الشامي' : 'عمر الدمشقي',
        customerPhone: '0933123456',
        device: isBundle ? 'PS5' : 'PS4 1TB',
        orderType: isBundle ? 'console_bundle' : 'download',
        games: [
          { title: 'Call of Duty: Modern Warfare 4', size: 135 },
          { title: 'GTA 6', size: 212 },
          { title: 'EA SPORTS FC 27', size: 65 }
        ],
        totalGB: 412,
        totalUSD: isBundle ? 0 : 19,
        status: 'new',
        progressPct: 0,
        time: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' }),
        createdAt: Date.now()
      };
      knownOrderIds.add(demo.id);
      orders.unshift(demo);
      saveJson(STORAGE_ORDERS, orders);
      if (bc) bc.postMessage({ type: 'ORDER_UPDATED' });
      renderOrders();
      showToast('تمت إضافة طلب تجريبي للمعاينة');
    });

    document.getElementById('clearDoneOrdersBtn').addEventListener('click', async () => {
      const doneIds = orders.filter(o => o.status === 'done').map(o => o.id);
      if (!doneIds.length) { showToast('لا توجد طلبات جاهزة لمسحها'); return; }
      orders = orders.filter(o => o.status !== 'done');
      saveJson(STORAGE_ORDERS, orders);
      if (bc) bc.postMessage({ type: 'ORDER_UPDATED' });
      const fb = fbUrl();
      if (fb) {
        await Promise.all(doneIds.map(id => fetch(`${fb}/orders/${id}.json`, { method: 'DELETE' }).catch(() => {})));
      }
      renderOrders();
      showToast('تم مسح الطلبات الجاهزة');
    });

    document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
    document.getElementById('refreshBtn').addEventListener('click', () => syncFromFirebase().then(() => { switchTab(currentTab); showToast('تم التحديث'); }));
    document.getElementById('libSearch').addEventListener('input', renderLibrary);
    document.getElementById('cancelEditBtn').addEventListener('click', () => {
      document.getElementById('gameForm').reset();
      document.getElementById('editGameId').value = '';
      document.getElementById('gameFormTitle').textContent = '+ إضافة لعبة PS5 / PS4 جديدة';
      document.getElementById('cancelEditBtn').classList.add('hidden');
    });

    document.getElementById('gameForm').addEventListener('submit', e => {
      e.preventDefault();
      const eid = document.getElementById('editGameId').value;
      const pVal = document.getElementById('nPlatform').value;
      const plat = pVal === 'PS4 / PS5' ? ['PS5', 'PS4'] : [pVal];
      const fw = [];
      if (document.getElementById('nFw900').checked) fw.push('9.00');
      if (document.getElementById('nFw1100').checked) fw.push('11.00');
      if (document.getElementById('nFwOrig').checked) fw.push('Retail');
      const po = document.getElementById('nPriceOverride').value;
      const item = {
        id: eid || 'g_' + Date.now(),
        title: document.getElementById('nTitle').value.trim(),
        arabic: document.getElementById('nArabic').value.trim(),
        platform: plat,
        genre: document.getElementById('nGenre').value,
        size: Number(document.getElementById('nSize').value),
        ar: document.getElementById('nAr').checked,
        coop: document.getElementById('nCoop').checked,
        kids: document.getElementById('nKids').checked,
        pop: 90,
        img: document.getElementById('nImage').value.trim(),
        fw: fw.length ? fw : ['Retail'],
        isNew: document.getElementById('nIsNew').checked,
        ytUrl: document.getElementById('nYoutube').value.trim(),
        priceOverride: po !== '' ? Number(po) : null
      };
      if (eid) {
        const idx = games.findIndex(x => x.id === eid);
        if (idx !== -1) games[idx] = item;
      } else {
        games.unshift(item);
      }
      saveJson(STORAGE_GAMES, games);
      document.getElementById('cancelEditBtn').click();
      renderLibrary();
      showToast('تم حفظ اللعبة في المكتبة');
    });

    document.getElementById('saveSettingsBtn').addEventListener('click', () => {
      settings = {
        ...settings,
        defaultPrice: Number(document.getElementById('sPrice').value || 2),
        exchangeRate: Number(document.getElementById('sRate').value || 13500),
        adminPin: document.getElementById('sPin').value.trim() || '1234',
        tier1Count: Number(document.getElementById('sTier1Count').value || 5),
        tier1Pct: Number(document.getElementById('sTier1Pct').value || 15),
        tier2Count: Number(document.getElementById('sTier2Count').value || 10),
        tier2Pct: Number(document.getElementById('sTier2Pct').value || 25),
        firebaseUrl: document.getElementById('sFirebaseUrl').value.trim(),
        tvTicker: document.getElementById('sTvTicker').value.trim()
      };
      saveJson(STORAGE_SETTINGS, settings);
      saveJson(STORAGE_TV_CONFIG, { ticker: settings.tvTicker });
      if (bc) bc.postMessage({ type: 'SETTINGS_UPDATED' });
      renderOrders();
      showToast('تم حفظ الإعدادات وتحديث شاشة الصالة');
    });

    document.getElementById('clearRequestsBtn').addEventListener('click', async () => {
      gameRequests = [];
      saveJson(STORAGE_REQUESTS, gameRequests);
      const fb = fbUrl();
      if (fb) try { await fetch(`${fb}/game_requests.json`, { method: 'DELETE' }); } catch {}
      renderRequests();
    });

    document.getElementById('genQrBtn').addEventListener('click', () => renderQr(document.getElementById('qrUrlInput').value.trim()));
    document.getElementById('printQrBtn').addEventListener('click', () => window.print());

    document.getElementById('adminSoundToggleBtn').addEventListener('click', () => {
      adminSoundEnabled = !adminSoundEnabled;
      try { localStorage.setItem(STORAGE_ADMIN_SOUND, adminSoundEnabled ? 'on' : 'off'); } catch {}
      updateAdminSoundBtn();
      if (adminSoundEnabled) {
        playAdminNewOrderSound(true);
        showToast('تم تفعيل صوت تنبيه الطلبات الجديدة');
      } else {
        showToast('تم كتم صوت الطلبات الجديدة');
      }
    });
    document.addEventListener('pointerdown', unlockAdminAudio, { once: true });
    updateAdminSoundBtn();
    document.getElementById('adminAutoWaToggleBtn').addEventListener('click', () => {
      adminAutoWaEnabled = !adminAutoWaEnabled;
      try { localStorage.setItem(STORAGE_ADMIN_AUTO_WA, adminAutoWaEnabled ? 'on' : 'off'); } catch {}
      updateAdminAutoWaBtn();
      showToast(adminAutoWaEnabled ? 'سيُفتح واتساب الزبون تلقائياً عند الضغط على جاهز' : 'تم إيقاف الفتح التلقائي لواتساب');
    });
    updateAdminAutoWaBtn();

    if (bc) {
      bc.onmessage = () => {
        orders = loadJson(STORAGE_ORDERS, []);
        maintRequests = loadJson(STORAGE_MAINT_REQS, []);
        gameRequests = loadJson(STORAGE_REQUESTS, []);
        checkAndAlertNewOrders(orders, false);
        renderOrders();
        renderRequests();
        renderMaintRequests();
      };
    }
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_ORDERS) {
        orders = loadJson(STORAGE_ORDERS, []);
        checkAndAlertNewOrders(orders, false);
        renderOrders();
      }
      if (e.key === STORAGE_REQUESTS) {
        gameRequests = loadJson(STORAGE_REQUESTS, []);
        renderRequests();
      }
    });

    function renderMaintRequests() {
      const mrBadge = document.getElementById('maintReqCountBadge');
      const newCount = maintRequests.filter(x => x.status === 'new').length;
      if (mrBadge) mrBadge.textContent = maintRequests.length;
      const badge = document.getElementById('maintBadge');
      if (badge) badge.textContent = newCount > 0 ? newCount : maintArchive.length;

      const listBox = document.getElementById('maintRequestsList');
      if (!listBox) return;
      const filtered = maintRequests.filter(x => maintReqFilter === 'all' || x.serviceType === maintReqFilter);
      if (!filtered.length) {
        listBox.innerHTML = '<div class="bg-[#0B0F17] border border-white/10 rounded-md p-6 text-center text-xs font-bold text-slate-400">لا توجد طلبات صيانة أو تعديل واردة من الزبائن حالياً.</div>';
        return;
      }

      const stMap = {
        new:      { border: 'border-r-[#FFD600]', label: 'جديد' },
        progress: { border: 'border-r-[#008FE5]', label: 'قيد التنفيذ' },
        done:     { border: 'border-r-emerald-500', label: 'جاهز' }
      };

      listBox.innerHTML = filtered.map(r => {
        const sm = stMap[r.status] || stMap.new;
        const rate = Number(settings.exchangeRate) || 13500;
        const syp = r.estimatedUSD ? Math.round(r.estimatedUSD * rate).toLocaleString('en-US') : '';
        return `
        <div class="bg-[#0B0F17] border border-white/10 border-r-[3px] ${sm.border} rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div class="space-y-1 flex-1 min-w-[240px]">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-[#121824] border border-[#FFD600]/40 text-[#FFD600] text-[11px] font-black tabular-nums" dir="ltr">${esc(r.code || '#MNT')}</span>
              <span class="font-black text-sm text-white">${esc(r.customerName)}</span>
              ${r.customerPhone ? `<span class="text-[11px] font-bold text-slate-400 tabular-nums" dir="ltr">${esc(r.customerPhone)}</span>` : ''}
              <span class="px-2 py-0.5 rounded bg-[#008FE5]/15 border border-[#008FE5]/30 text-[#38BDF8] text-[11px] font-extrabold">${esc(r.device)}</span>
              <span class="px-2 py-0.5 rounded ${r.serviceType==='mod' ? 'bg-[#FFD600]/15 text-[#FFD600] border-[#FFD600]/35' : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/35'} border text-[10px] font-extrabold">${r.serviceType==='mod' ? 'تعديل متصفح' : 'صيانة / حل مشكلة'}</span>
              ${r.firmware ? `<span class="px-2 py-0.5 rounded bg-white/5 text-slate-300 text-[10px] font-bold">إصدار: ${esc(r.firmware)}</span>` : ''}
              ${r.estimatedUSD ? `<span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-black tabular-nums" dir="ltr">${r.estimatedUSD}$ (${syp} ل.س)</span>` : ''}
              <span class="text-[10px] text-slate-500 tabular-nums">${esc(r.time || '')}</span>
            </div>
            <p class="text-xs text-slate-200 leading-relaxed">${esc(r.problem)}</p>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <div class="inline-flex p-0.5 rounded-md bg-[#121824] border border-white/10">
              <button type="button" onclick="setMaintReqStatus('${r.id}','new')" class="px-2.5 py-1 rounded text-[11px] font-extrabold ${r.status==='new'?'bg-[#FFD600] text-[#0B0F17]':'text-slate-400 hover:text-white'}">جديد</button>
              <button type="button" onclick="setMaintReqStatus('${r.id}','progress')" class="px-2.5 py-1 rounded text-[11px] font-extrabold ${r.status==='progress'?'bg-[#008FE5] text-white':'text-slate-400 hover:text-white'}">قيد التنفيذ</button>
              <button type="button" onclick="setMaintReqStatus('${r.id}','done')" class="px-2.5 py-1 rounded text-[11px] font-extrabold ${r.status==='done'?'bg-emerald-500 text-[#0B0F17]':'text-slate-400 hover:text-white'}">جاهز</button>
            </div>
            ${formatSyrianWaPhone(r.customerPhone) ? `<button type="button" onclick="sendMaintWhatsApp('${r.id}')" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-extrabold bg-[#25D366]/15 border border-[#25D366]/45 text-[#4ADE80] hover:bg-[#25D366]/25"><i data-lucide="message-circle" class="w-3.5 h-3.5"></i><span>واتساب</span></button>` : ''}
            <button type="button" onclick="delMaintReq('${r.id}')" class="w-8 h-8 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 flex items-center justify-center"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
          </div>
        </div>`;
      }).join('');
      if (window.lucide) lucide.createIcons();
    }

    window.setMaintReqStatus = async function(id, st) {
      const r = maintRequests.find(x => x.id === id);
      if (!r) return;
      const wasDone = r.status === 'done';
      r.status = st;
      if (st === 'done' && !wasDone && adminAutoWaEnabled && formatSyrianWaPhone(r.customerPhone)) {
        window.sendMaintWhatsApp(r.id);
      }
      saveJson(STORAGE_MAINT_REQS, maintRequests);
      renderMaintRequests();
      const fb = fbUrl();
      if (fb) try { await fetch(`${fb}/maintenance_requests/${r.id}.json`, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(r) }); } catch {}
    };

    window.sendMaintWhatsApp = function(id) {
      const r = maintRequests.find(x => x.id === id);
      if (!r) return;
      const wa = formatSyrianWaPhone(r.customerPhone);
      if (!wa) { showToast('رقم هاتف الزبون غير مكتمل'); return; }
      const msg = r.status === 'done'
        ? `مرحباً ${r.customerName || ''}،\nجهازك (${r.device}) جاهز للاستلام في مركز ملك البلايستيشن!\nرقم الطلب: ${r.code}\nالعنوان: دمشق — البحصة — الساحة الرئيسية — خلف فندق كريستال`
        : `مرحباً ${r.customerName || ''}،\nتم استلام طلبك (${r.code}) بخصوص جهاز ${r.device} في مركز ملك البلايستيشن وسنباشر بالعمل عليه.`;
      window.open(`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    };

    window.delMaintReq = async function(id) {
      maintRequests = maintRequests.filter(x => x.id !== id);
      saveJson(STORAGE_MAINT_REQS, maintRequests);
      const fb = fbUrl();
      if (fb) try { await fetch(`${fb}/maintenance_requests/${id}.json`, { method: 'DELETE' }); } catch {}
      renderMaintRequests();
    };

    document.querySelectorAll('.mr-flt').forEach(btn => {
      btn.addEventListener('click', () => {
        maintReqFilter = btn.dataset.mrfilter;
        document.querySelectorAll('.mr-flt').forEach(b => {
          const act = b.dataset.mrfilter === maintReqFilter;
          b.className = `mr-flt px-2.5 py-1 rounded text-[11px] ${act ? 'font-extrabold bg-[#008FE5] text-white' : 'font-bold bg-[#0B0F17] border border-white/10 text-slate-300'}`;
        });
        renderMaintRequests();
      });
    });

    function renderMaintenance() {
      renderMaintRequests();
      const q = (document.getElementById('maintSearch')?.value || '').trim().toLowerCase();
      const list = maintArchive.filter(m => {
        if (maintFilter !== 'all' && m.category !== maintFilter) return false;
        if (!q) return true;
        return (m.title || '').toLowerCase().includes(q)
          || (m.symptom || '').toLowerCase().includes(q)
          || (m.solution || '').toLowerCase().includes(q)
          || (m.device || '').toLowerCase().includes(q);
      });

      const box = document.getElementById('maintList');
      if (!box) return;
      if (!list.length) {
        box.innerHTML = '<div class="bg-[#121824] border border-white/10 rounded-lg p-10 text-center text-xs font-bold text-slate-400">لا توجد عناصر مطابقة في أرشيف الصيانة والتعديل.</div>';
        return;
      }

      const catMeta = {
        mod:      { label: 'تعديل PS4 و PS5',  border: 'border-r-[#FFD600]', badge: 'bg-[#FFD600]/15 text-[#FFD600] border-[#FFD600]/35' },
        ps5:      { label: 'مشاكل وحلول PS5',  border: 'border-r-[#008FE5]', badge: 'bg-[#008FE5]/15 text-[#38BDF8] border-[#008FE5]/35' },
        ps4:      { label: 'مشاكل وحلول PS4',  border: 'border-r-indigo-400', badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/35' },
        hardware: { label: 'يدات وهاردوير',     border: 'border-r-emerald-500', badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/35' }
      };

      box.innerHTML = list.map(m => {
        const cm = catMeta[m.category] || catMeta.ps5;
        return `
        <div class="bg-[#121824] border border-white/10 border-r-[3px] ${cm.border} rounded-lg p-4 space-y-2.5">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-2 py-0.5 rounded border text-[10px] font-extrabold ${cm.badge}">${cm.label}</span>
                <span class="px-2 py-0.5 rounded bg-[#0B0F17] border border-white/10 text-[10px] font-extrabold text-slate-200">${esc(m.device || 'PS4 / PS5')}</span>
                ${m.cost ? `<span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-bold text-emerald-400">${esc(m.cost)}</span>` : ''}
              </div>
              <h3 class="text-sm font-black text-white">${esc(m.title)}</h3>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" onclick="copyMaint('${m.id}')" title="نسخ الحل" class="px-2.5 py-1 rounded bg-[#0B0F17] border border-white/10 text-[11px] font-bold text-slate-300 hover:text-white flex items-center gap-1">
                <i data-lucide="copy" class="w-3 h-3"></i><span>نسخ</span>
              </button>
              <button type="button" onclick="editMaint('${m.id}')" class="px-2.5 py-1 rounded bg-white/10 text-[11px] font-bold text-slate-200 hover:bg-white/15">تعديل</button>
              <button type="button" onclick="delMaint('${m.id}')" class="px-2.5 py-1 rounded bg-red-500/15 text-[11px] font-bold text-red-400 hover:bg-red-500/25">حذف</button>
            </div>
          </div>

          <div class="bg-[#0B0F17] border border-white/5 rounded-md p-2.5 text-xs">
            <p class="text-[10px] font-bold text-slate-500 mb-0.5">الوصف / المتطلبات:</p>
            <p class="text-slate-300 leading-relaxed whitespace-pre-line">${esc(m.symptom)}</p>
          </div>
          <div class="bg-[#0B0F17] border border-white/5 rounded-md p-2.5 text-xs">
            <p class="text-[10px] font-bold text-[#38BDF8] mb-0.5">خطوات الحل / التعديل:</p>
            <p class="text-white leading-relaxed whitespace-pre-line">${esc(m.solution)}</p>
          </div>
        </div>`;
      }).join('');
      if (window.lucide) lucide.createIcons();
    }

    window.copyMaint = function(id) {
      const m = maintArchive.find(x => x.id === id);
      if (!m) return;
      const txt = `${m.title} (${m.device})\nالوصف: ${m.symptom}\nالحل / الطريقة:\n${m.solution}`;
      navigator.clipboard?.writeText(txt).then(() => showToast('تم نسخ تفاصيل الحل')).catch(() => showToast('تعذر النسخ'));
    };

    window.editMaint = function(id) {
      const m = maintArchive.find(x => x.id === id);
      if (!m) return;
      document.getElementById('editMaintId').value = m.id;
      document.getElementById('maintFormTitle').textContent = 'تعديل: ' + m.title;
      document.getElementById('cancelMaintEditBtn').classList.remove('hidden');
      document.getElementById('mTitle').value = m.title || '';
      document.getElementById('mCategory').value = m.category || 'mod';
      document.getElementById('mDevice').value = m.device || 'PS4 / PS5';
      document.getElementById('mSymptom').value = m.symptom || '';
      document.getElementById('mSolution').value = m.solution || '';
      document.getElementById('mCost').value = m.cost || '';
      document.getElementById('maintForm').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    window.delMaint = async function(id) {
      maintArchive = maintArchive.filter(x => x.id !== id);
      saveJson(STORAGE_MAINT, maintArchive);
      const fb = fbUrl();
      if (fb) try { await fetch(`${fb}/maintenance_archive/${id}.json`, { method: 'DELETE' }); } catch {}
      renderMaintenance();
      showToast('تم الحذف من الأرشيف');
    };

    document.querySelectorAll('.mnt-flt').forEach(btn => {
      btn.addEventListener('click', () => {
        maintFilter = btn.dataset.mfilter;
        document.querySelectorAll('.mnt-flt').forEach(b => {
          const act = b.dataset.mfilter === maintFilter;
          b.className = `mnt-flt px-3 py-1.5 rounded-md text-xs ${
            act ? 'font-extrabold bg-[#008FE5] text-white' : 'font-bold bg-[#0B0F17] border border-white/10 text-slate-300 hover:text-white'
          }`;
        });
        renderMaintenance();
      });
    });

    document.getElementById('maintSearch').addEventListener('input', renderMaintenance);
    document.getElementById('cancelMaintEditBtn').addEventListener('click', () => {
      document.getElementById('maintForm').reset();
      document.getElementById('editMaintId').value = '';
      document.getElementById('maintFormTitle').textContent = '+ إضافة مشكلة أو تعديل للأرشيف';
      document.getElementById('cancelMaintEditBtn').classList.add('hidden');
    });

    document.getElementById('maintForm').addEventListener('submit', async e => {
      e.preventDefault();
      const eid = document.getElementById('editMaintId').value;
      const item = {
        id: eid || 'mnt_' + Date.now(),
        title: document.getElementById('mTitle').value.trim(),
        category: document.getElementById('mCategory').value,
        device: document.getElementById('mDevice').value,
        symptom: document.getElementById('mSymptom').value.trim(),
        solution: document.getElementById('mSolution').value.trim(),
        cost: document.getElementById('mCost').value.trim(),
        createdAt: Date.now()
      };
      if (eid) {
        const idx = maintArchive.findIndex(x => x.id === eid);
        if (idx !== -1) maintArchive[idx] = item;
      } else {
        maintArchive.unshift(item);
      }
      saveJson(STORAGE_MAINT, maintArchive);
      const fb = fbUrl();
      if (fb) try { await fetch(`${fb}/maintenance_archive/${item.id}.json`, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(item) }); } catch {}
      document.getElementById('cancelMaintEditBtn').click();
      renderMaintenance();
      showToast('تم الحفظ في أرشيف الصيانة والتعديل');
    });

    if (window.lucide) lucide.createIcons();
  