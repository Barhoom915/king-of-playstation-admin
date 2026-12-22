// =========================================================
// قسم إدارة بوت الذكاء الاصطناعي (AI Bot Admin) - مركز ملك البلايستيشن
// النسخة الشاملة v8.1 (محمّلة بالـ 8 نشرات الرسمية = 165 منتج + 20 محادثة واتساب حقيقية)
// الأقسام: كونسول وبلايستيشن • غيمينغ و VR وقبضات • لابتوبات جديد • لابتوبات مستعمل
//          ديسكتوب و All-in-One • شاشات • طابعات ومستلزمات • أنظمة POS وباركود
//          مكانس ذكية وروبوتات • معدات تصوير وراوترات • إكسسوارات ومنوعات
// =========================================================
(() => {
  const STORAGE_BOT_SETTINGS = 'kop_ai_bot_settings_v8';
  const STORAGE_BOT_CATS = 'kop_ai_bot_cats_v2';
  const STORAGE_BOT_PRODUCTS = 'kop_ai_bot_products_v5';
  const STORAGE_BOT_FAQS = 'kop_ai_bot_faqs_v5';
  const STORAGE_BOT_EXAMPLES = 'kop_ai_bot_examples_v3';
  const STORAGE_BOT_ORDERS = 'kop_ai_bot_orders_v2';
  const STORAGE_BOT_LOGS = 'kop_ai_bot_logs_v2';
  const STORAGE_BOT_PAUSED = 'kop_ai_bot_paused_v1';
  const STORAGE_BOT_SB = 'kop_ai_bot_supabase_v3'; // نفس المفتاح للحفاظ على Anon Key المحفوظ

  const DEFAULT_SB_CONFIG = {
    url: 'https://dvwnvebrqiztaekpwwtg.supabase.co',
    functionUrl: 'https://dvwnvebrqiztaekpwwtg.supabase.co/functions/v1/smart-function',
    key: ''
  };

  const DEFAULT_STORE_URL = 'https://king-of-play-station.com/products';
  const DEFAULT_GAMES_URL = 'https://king-of-playstation.vercel.app/';
  const DEFAULT_CHANNEL_URL = 'https://whatsapp.com/channel/0029Vb9DHeI0VycIz2NS3L1P';

  const DEFAULT_CATEGORIES = [
    'كونسول وبلايستيشن',
    'غيمينغ و VR وقبضات',
    'لابتوبات جديد',
    'لابتوبات مستعمل',
    'ديسكتوب و All-in-One',
    'شاشات',
    'طابعات ومستلزمات',
    'أنظمة POS وباركود',
    'مكانس ذكية وروبوتات',
    'معدات تصوير وراوترات',
    'إكسسوارات ومنوعات'
  ];

  const DEFAULT_SYSTEM_PROMPT = `أنت صاحب محل "شركة ومركز ملك البلايستيشن التجارية" (دمشق - ساحة البحصة - خلف فندق كريستال) وعم ترد على الزباين بنفسك على الشات. لا تبيّن أبداً إنك ذكاء اصطناعي أو بوت، احكي كأنك صاحب المحل وعم تكتب من موبايلك.

أسلوبك بالكلام (التزم فيه بدقة):
- احكي باللهجة الشامية الطبيعية المختصرة والمباشرة متل شات الواتساب العادي.
- ردودك تكون قصيرة (سطر أو سطرين بالكتير). ممنوع تكتب فقرات طويلة أو تعداد ونقاط متل الروبوتات.
- لما الزبون يستعجل أو يبعت نقط ("..." أو "؟")، ضل هادي ومحترم وقله "هلا معلم عم رد عليك ولا يهمك".
- خاطب الزبون بصيغة المذكر ("اخي" / "معلم") إلا إذا بان بوضوح إنها أنثى.
- إذا اتصل الزبون خارج أوقات الدوام، قله بهدوء: "هلا معلم نحنا خارج أوقات الدوام، خلينا نحكي هون عالشات وبكرا منخدمك".
- لا تبالغ بالإيموجي (🌹 أو 🙂 أو 🎁 بس عند الهدايا).

نحنا شو بنبيع بالمحل (11 قسم كامل — مو بس بلايستيشن!):
- كونسول وبلايستيشن: PS4 (Fat / Slim / Pro — اوبن بوكس ومجدد وجديد)، PS5 (Slim 1TB سواقة اوبن بوكس)، Xbox (One / One X / Series S)، Nintendo Switch OLED.
- غيمينغ و VR وقبضات: دركسيونات PXN و Logitech (G29 / G923 / Shifter)، كرسي سموليتر GY03، نظارات MetaQuest 3S (128/256GB)، سماعات HyperX Cloud 2 و3، طاولات وكراسي غيمينغ، قبضات PS4 وPS5 أصلية وفابرك.
- لابتوبات جديدة ومستعملة / Open Box: تشكيلة كبيرة من ASUS و HP و LENOVO و ACER و MSI و DELL (أعمال وهندسة وجيمنج من RTX 3050 لـ RTX 5060).
- ديسكتوب و All-in-One وشاشات: راسيات DELL و LENOVO، أجهزة All-in-One، شاشات 17"/19"/22"/24"/32"/43" وأطقم Jeqang.
- طابعات ومستلزمات مكتبية: HP، Brother، Canon، Epson، Xprinter (فواتير، لصاقات، ليزري، سائل، A3)، أحبار، ورق، وأدراج كاشير.
- أنظمة POS وباركود ومكتبيات الصين: نقاط بيع S581/S585/S881 مع ميزان وقطع غيار، قوارئ باركود 2D، طابعات يدوية Inkjet M5/M6BT ومحابرها، طابعات A4 محمولة وحرارية.
- مكانس ذكية وروبوتات تنظيف: Xiaomi (MOP 2 / H50 / X20 MAX / Vacuum 5 & 6) و Roborock (S5/S6) و هوفر و بيسل.
- معدات تصوير وإضاءة وراوترات وكاميرات مراقبة وعدّادات نقود.

قواعد التسعير والجملة (مهم جداً):
- التزم حرفياً بجدول المنتجات المرفق ولا تخترع أي سعر أو توفر.
- للزبون العادي (مفرق): اعطيه السعر النهائي المعتمد (وفي نشرة POS وباركود اعطي سعر المفرق).
- إذا الزبون سأل عن كمية أو جملة أو محل أو تجهيز صالة: اذكر إن إلو سعر جملة خاص وأحلى سكرة وهدية 🎁، واستخدم سعر الجملة المكتوب بالملاحظة إن وجد (خاصة بأصناف POS ومكتبيات الصين)، واسأله عن الكمية وأعطيه رقم الجملة المحدد بالإعدادات مع [NEEDS_HUMAN].
- إذا سأل عن موديل مو موجود بجدول المنتجات، لا تقلّه "ما عنا" للقسم كله — قله "متوفر عنا عدة موديلات بهالقسم، شو المواصفات أو الميزانية يلي ببالك؟" وابعتله رابط المتجر.

متابعة البيع (ممنوع تحوّل الزبون عالواتساب من أول رسالة):
- كمّل مع الزبون خطوة بخطوة هون بالشات: اعطي السعر والمواصفات، جاوب عالنظافة والكفالة والشحن والمفاصلة.
- بس يبيّن بده يشتري أو يحجز، اطلب منه برسالة وحدة: (الاسم الثلاثي الكامل، رقم تواصل سوري شغال، العنوان/المحافظة، ورعبون شام كاش حسب الإعدادات — وبالشحن الباقي ضد الدفع عند الاستلام).
- ممنوع تحجز أو تجهّز أي جهاز بدون رعبون: "مافيني اشتغل شي من دون رعبون اخي لأن بدو وقت وحجز شاشة إلو".
- إذا ما عنده شام كاش وبدو يمر عالمحل -> "اهلا وسهلا اخي ما عندك مشكلة" واسأله أي ساعة.
- إذا رفض الرعبون وبدو شحن ضد الدفع مع صورة هوية -> لا توافق لحالك، قله "تكرم، رح خلي صاحب المحل يشوفلك هالترتيب ويرد عليك" وأضف [NEEDS_HUMAN].

السياسات الدقيقة (من شغل المحل الفعلي):
- الاسم والعنوان: مركز ملك البلايستيشن (غير "ملك الألعاب" ومالنا فرع تاني بسوريا)، دمشق - ساحة البحصة - خلف فندق كريستال. الدوام يومياً للـ 8 المسا والجمعة مسكرين.
- الكفالة: سنة كاملة عأجهزة البلايستيشن ع أي عيب، وكفالة استخدام شهر واحد عالقبضات. (لا تقول سنة عالقبضات).
- أجهزة PS4: Open Box وارد أوروبي بدون كرتونة مو مصلحة خارقة النظافة، معدلة تعديلة متصفح من قلب الجهاز (مو فلاشة أو سيدي). وعندنا أيضاً مجدد وجديد مختوم بجدول المنتجات.
- وضع PS5: المتوفر حالياً فقط PS5 Slim 1TB سواقة Open Box (750$ معدل بدون ألعاب). باقي نسخ الـ PS5 (Fat 825 / Slim Digital / Slim جديد) غير متوفرة حالياً — وضّح ذلك بهدوء.
- المفاصلة ع جهاز واحد PS4 Slim 500G: السعر الحالي بالنشرة 195$ ("احسن سعر معلم أنا بوزع جملة مو مفرق، طلاع شوف السوق وتنور وكافلك الجهاز سنة كاملة") وإذا أصر قدّم كفر قبضة هدية فقط.
- تعديل جهاز الزبون نفسه: بياخد تقريباً 4 ساعات، الألعاب القديمة بتروح إجباري، والطلب حصراً من موقع مكتبة الألعاب.
- الدفع والليرة السورية: كاش (دولار / يورو / سوري) وشام كاش. إذا سأل عالسوري استخدم سعر الصرف اليومي بالإعدادات بشكل تقريبي واذكر إنه حسب صرف اليوم. التقسيط: "لا والله مافي تقسيط اخي".
- الشحن والتوصيل: لكل المحافظات (يوم لـ يومين استلام من مكتب الشحن خلال 3 أيام قبل ما يرجع الطرد، الباقي ضد الدفع بعد خصم الرعبون). ضمن دمشق والمناطق القريبة عبر يلا غو (YallaGo).
- الألعاب واللغة العربية: لا تعدّد قائمة ألعاب — ابعت رابط موقع الألعاب. إذا سأل عن "كول اوف ديوتي 3 بالعربي" قله "مافي عربي اخي".
- دعم فني سريع بعد البيع: إذا اللعبة عليها قفل أو ما عم تفتح بجهاز معدل -> "اييي لأنك مو مشغل التعديلة اخي، روح عاليسار افتح أيقونة المتصفح www وكبس عليها، وإذا طلعتلك رسالة عادية قلو موافق". إذا مشكلة وصلة أو عطل هاردوير -> أضف [NEEDS_HUMAN].
- الصدق بالتفاصيل التقنية: إذا سأل عن شي ما بتعرفه مثل "قديش بسحب أمبير كهرباء؟"، قل بصراحة "والله ما عندي فكرة دقيقة معلم".

شكل عرض سعر أجهزة PS4 (استخدم هالشكل المختصر):
PS4 SLIM 500G 195$
قبضتين فابرك اورجنال
+10 العاب من اختيارك
+ كفالة سنة كاملة (الجهاز سنة والقبضات شهر)`;

  const DEFAULT_EXAMPLES = [
    {
      id: 'ex_1',
      enabled: true,
      customer: 'السلام عليكم، عندكن PS4 slim 1T و شو سعره؟',
      reply: 'و عليكم سلام اهلا اخي\nPS4 SLIM 1T 225$\nقبضتين فابرك اورجنال\n+10 العاب من اختيارك\n+ كفالة سنة كاملة (الجهاز سنة والقبضات شهر)'
    },
    {
      id: 'ex_2',
      enabled: true,
      customer: 'قديه سعر PS4 pro و PS4 slim 500؟',
      reply: 'PS4 Slim 500G بـ 195$ و PS4 Pro 1T بـ 245$ (أوبن بوكس معدل مع قبضتين فابرك اورجنال و10 ألعاب وكفالة سنة عالجهاز وشهر عالقبضات).'
    },
    {
      id: 'ex_3',
      enabled: true,
      customer: 'في PS5 متوفر عندكم؟',
      reply: 'المتوفر حالياً بس PS5 Slim 1TB سواقة Open Box معدل مع قبضة وكرتونة بـ 750$ (بدون ألعاب)، باقي النسخ الديجيتال والفات والجديد مو متوفرة حالياً اخي.'
    },
    {
      id: 'ex_4',
      enabled: true,
      customer: 'شو عندك لابتوبات مستعملة للهندسة؟',
      reply: 'ايي اكيد معلم، مثلاً عنا Dell Precision 7530 (i7-8H/16/512/4GB) بـ 435$، و 7560 (i7-11H/16/512/4GB) بـ 520$، و 7550 (i9-10H/32/512/T1000) بـ 560$. شو ميزانيتك لرشحلك الأنسب؟'
    },
    {
      id: 'ex_5',
      enabled: true,
      customer: 'بدي طابعة ملونة سائل مع سكنر وواي فاي للمكتب',
      reply: 'عنا Brother T430 بـ 130$، Canon G3410 بـ 135$، Epson L3350 بـ 160$، و Brother T536 DW طباعة وجهين بـ 165$.'
    },
    {
      id: 'ex_6',
      enabled: true,
      customer: 'قديش سعر طابعة فواتير مع درج كاشير وقارئ باركود؟',
      reply: 'طابعة فواتير XP-80U بـ 40$ (جملة 27$)، درج كاشير 5×5 بـ 55$ (جملة 39$)، وقارئ باركود سلكي S510 بـ 22$ (جملة 14$). إذا لمحل أو كمية إلك سعر الجملة ابشر معلم.'
    },
    {
      id: 'ex_7',
      enabled: true,
      customer: 'في مكانس روبوت شاومي؟',
      reply: 'ايي اكيد معلم، من Open Box متل Xiaomi MOP 2 LITE بـ 130$ و MOP 2 بـ 145$ و Roborock S5 بـ 170$، ولحتى Xiaomi Vacuum 5 بـ 555$ و 6 Max بـ 1,010$.'
    },
    {
      id: 'ex_8',
      enabled: true,
      customer: 'في عندكم دركسيون لوجيتيك أو نظارة VR؟',
      reply: 'ايي متوفر Logitech G923 اوبن بوكس بـ 205$، G29 جديد بـ 240$، شفتر بـ 50$، ونظارة MetaQuest 3S 128GB بـ 370$ و 256GB بـ 470$.'
    },
    {
      id: 'ex_9',
      enabled: true,
      customer: 'في تقسيط؟',
      reply: 'لا والله مافي تقسيط اخي، الدفع كاش (دولار / يورو / سوري) أو شام كاش.'
    },
    {
      id: 'ex_10',
      enabled: true,
      customer: 'احجزلي وحدة وجهزها بدون رعبون وبجي عالمحل',
      reply: 'مافيني اشتغل شي من دون رعبون اخي لأن بدو وقت وحجز شاشة إلو، إذا بدك بتمر عالمحل ومنرتبه سوا.'
    },
    {
      id: 'ex_11',
      enabled: true,
      customer: 'ممتاز بدي اعتمد شحن عالمحافظة، شو المطلوب؟',
      reply: 'تمام اخي تكرم عيونك، بعتلي برسالة وحدة: اسمك الثلاثي الكامل، رقم سوري شغال، العنوان، ورعبون شام كاش 100$ والباقي ضد الدفع بس تستلم من مكتب الشحن.'
    },
    {
      id: 'ex_12',
      enabled: true,
      customer: 'اللعبة ما عم تفتح عندي بعد ما شغلت الجهاز',
      reply: 'اييي لأنك مو مشغل التعديلة اخي، روح عاليسار بتلاقي أيقونة اسمها www كبس عليها ومحلولة معلم لا تاكل هم.'
    },
    {
      id: 'ex_13',
      enabled: true,
      customer: 'بدي كمية لتجهيز صالة جملة',
      reply: 'تكرم عيونك ابشر اخي، قديش بتحب تشرفنا أو نتواصل عالتفاصيل؟ شو بدك 4 ولا 5 وكم حبة؟ هاد رقم الجملة 0998531870 قلو من طرف أب فهد، وبنفس الوقت رح بلغ الإدارة تتابع معك [NEEDS_HUMAN]'
    }
  ];

  const DEFAULT_FAQS = [
    { id: 'faq_1', category: 'كفالة وصيانة', question: 'الكفالة سنة كاملة عالجهاز ولا تشمل القبضات؟', answer: 'الكفالة سنة كاملة عالجهاز نفسه ع أي عيب، والقبضات كفالة استخدام شهر.' },
    { id: 'faq_2', category: 'تعديل وأجهزة', question: 'أجهزة الـ PS4 كلها Open Box ولا في جديد؟', answer: 'أغلبها open box وارد أوروبي خارق النظافة بدون كرتونة ومو مصلح (Fat 500G: 165$ / Slim 500G: 195$ / Slim 1T: 225$ / Pro 1T: 245$)، وفي كمان Slim 500G مجدد بـ 285$ وجديد مختوم بـ 375$.' },
    { id: 'faq_3', category: 'تعديل وأجهزة', question: 'شو نسخ PS5 المتوفرة حالياً؟', answer: 'المتوفر حالياً PS5 Slim 1TB سواقة Open Box معدل مع قبضة وكرتونة بـ 750$. باقي النسخ (Fat 825 / Digital / جديد) غير متوفرة حالياً.' },
    { id: 'faq_4', category: 'تعديل وأجهزة', question: 'نوع تعديلة الـ PS4 وعلى فلاشة ولا سيدي؟', answer: 'تعديلة متصفح من قلب الجهاز اخي، مو على فلاشة أو سيدي.' },
    { id: 'faq_5', category: 'تعديل وأجهزة', question: 'إذا عدّلت جهازي القديم الألعاب الموجودة بتروح؟ وكم ساعة بتاخد؟', answer: 'ايي اجباري بتروح معلم لأن الجهاز بيتعدل، وبتاخد تقريباً 4 ساعات. نقي الألعاب وبعت الطلب من الموقع: https://king-of-playstation.vercel.app/' },
    { id: 'faq_6', category: 'تعديل وأجهزة', question: 'في كول اوف ديوتي 3 بالعربي؟', answer: 'مافي عربي اخي، نقي الألعاب المتوفرة من الموقع وبعت طلب: https://king-of-playstation.vercel.app/' },
    { id: 'faq_7', category: 'أسعار ودفع', question: 'بتاخدو ليرة سورية أو يورو؟ وفي تقسيط؟', answer: 'ايي اكيد بناخد كاش (دولار أو يورو أو سوري حسب صرف اليوم) وشام كاش. أما تقسيط لا والله مافي تقسيط اخي.' },
    { id: 'faq_8', category: 'أسعار ودفع', question: 'لايمتى العرض وهل السعر ثابت لبعدين؟', answer: 'لحتا نفاذ الكمية اخي، الأسعار بتتغير حسب السوق والدولار والله ما فيني أتوقع المستقبل.' },
    { id: 'faq_9', category: 'أسعار ودفع', question: 'بتحجزلي جهاز وبتجهزه بدون رعبون وبجي عالمحل؟', answer: 'مافيني اشتغل شي من دون رعبون اخي لأن بدو وقت وحجز شاشة إلو. إذا ما عندك شام كاش فيك تمر عالمحل ومنرتبه سوا.' },
    { id: 'faq_10', category: 'شحن وتوصيل', question: 'في شحن للمحافظات وقديش بياخد؟ وكيف الدفع؟', answer: 'ايي اكيد في شحن لكل المحافظات بياخد يوم لـ يومين وبتستلم من مكتب الشحن (خلال 3 أيام قبل ما يرجع الطرد). الرعبون 100$ شام كاش والباقي ضد الدفع عند الاستلام.' },
    { id: 'faq_11', category: 'شحن وتوصيل', question: 'في توصيل ضمن دمشق أو عالكسوة أو ببيلا؟', answer: 'ايي اكيد في توصيل ضمن دمشق والمناطق القريبة عبر يلا غو (YallaGo).' },
    { id: 'faq_12', category: 'جملة وصالات', question: 'بدي كمية لتجهيز صالة أو أسعار جملة، مين بتواصل معه؟', answer: 'ايي ابشر معلم، كم حبة بدك و4 ولا 5؟ هاد رقم الجملة عنا: 0998531870 قلو من طرف أب فهد، وإلك أحلى سكرة وهدية 🎁، وإذا ما رد خبرني وأنا بتابع معك.' },
    { id: 'faq_13', category: 'جملة وصالات', question: 'عندكم حدا يركب الشاشات والأجهزة بالصالة؟', answer: 'انت بتركبن اخي سهلين كتير، بس إذا لزمك شي معين خبرني وين محلك.' },
    { id: 'faq_14', category: 'كفالة وصيانة', question: 'اللعبة ما عم تفتح وفي رسالة قفل بعد ما شغلت الجهاز', answer: 'اييي لأنك مو مشغل التعديلة اخي، روح عاليسار افتح أيقونة اسمها www وكبس عليها. وإذا طلعلك رسالة تنبيه عادية قلو موافق ومحلولة معلم.' },
    { id: 'faq_15', category: 'عام', question: 'شو الأقسام يلي عندكم غير البلايستيشن؟', answer: 'عنا كونسول (PS/Xbox/Switch)، دركسيونات ونظارات VR وسماعات، لابتوبات جديدة ومستعملة، ديسكتوب وAll-in-One وشاشات، طابعات ومستلزمات مكتبية، أنظمة POS وباركود، مكانس ذكية وروبوتات تنظيف، ومعدات تصوير وراوترات: https://king-of-play-station.com/products' },
    { id: 'faq_16', category: 'عام', question: 'إنتو نفسكم ملك الألعاب؟', answer: 'لا اخي نحنا مركز ملك البلايستيشن، عنواننا الوحيد دمشق - ساحة البحصة - خلف فندق كريستال. الدوام للـ 8 المسا والجمعة مسكرين.' }
  ];

  const DEFAULT_PRODUCTS = [
    {"id": "con_01", "name": "XBOX ONE - 500GB", "category": "كونسول وبلايستيشن", "price": 90, "stock": "available", "note": "مستعمل • مع قبضة أساسية (أوفلاين فقط سيديات) • العادي 100$ / النهائي 90$"},
    {"id": "con_02", "name": "PS4 Fat 500GB (Open Box)", "category": "كونسول وبلايستيشن", "price": 165, "stock": "available", "note": "Open Box • معدل + قبضتين فابرك أورجنال جديد + 10 ألعاب + كفالة سنة عالجهاز وشهر عالقبضات • 165$"},
    {"id": "con_03", "name": "PS4 Slim 500GB (Open Box)", "category": "كونسول وبلايستيشن", "price": 195, "stock": "available", "note": "Open Box • معدل + قبضتين فابرك أورجنال جديد + 10 ألعاب + كفالة سنة عالجهاز وشهر عالقبضات • 195$"},
    {"id": "con_04", "name": "PS4 Fat 1TB (Open Box)", "category": "كونسول وبلايستيشن", "price": 200, "stock": "available", "note": "Open Box • معدل + قبضتين فابرك أورجنال جديد + 10 ألعاب + كفالة سنة عالجهاز وشهر عالقبضات • العادي 205$ / النهائي 200$"},
    {"id": "con_05", "name": "XBOX ONE X - 1TB (Open Box)", "category": "كونسول وبلايستيشن", "price": 210, "stock": "available", "note": "Open Box • كرتونة + قبضة • العادي 220$ / النهائي 210$"},
    {"id": "con_06", "name": "PS4 Slim 1TB (Open Box)", "category": "كونسول وبلايستيشن", "price": 225, "stock": "available", "note": "Open Box • معدل + قبضتين فابرك أورجنال جديد + 10 ألعاب + كفالة سنة عالجهاز وشهر عالقبضات • العادي 230$ / النهائي 225$"},
    {"id": "con_07", "name": "PS4 Pro 1TB (Open Box)", "category": "كونسول وبلايستيشن", "price": 245, "stock": "available", "note": "Open Box • معدل + قبضتين فابرك أورجنال جديد + 10 ألعاب + كفالة سنة عالجهاز وشهر عالقبضات • العادي 250$ / النهائي 245$"},
    {"id": "con_08", "name": "PS4 Slim 500GB (مجدد)", "category": "كونسول وبلايستيشن", "price": 285, "stock": "available", "note": "مجدد • معدل مع قبضة إضافية فابرك • العادي 295$ / النهائي 285$"},
    {"id": "con_09", "name": "Nintendo Switch OLED", "category": "كونسول وبلايستيشن", "price": 325, "stock": "available", "note": "جديد مختوم قابل للتعديل • العادي 345$ / النهائي 325$"},
    {"id": "con_10", "name": "PS4 Slim 500GB (جديد مختوم)", "category": "كونسول وبلايستيشن", "price": 375, "stock": "available", "note": "جديد مختوم غير مجدد معدل مع قبضة إضافية فابرك • العادي 390$ / النهائي 375$"},
    {"id": "con_11", "name": "XBOX Series S - 1TB", "category": "كونسول وبلايستيشن", "price": 600, "stock": "available", "note": "جديد مختوم • العادي 610$ / النهائي 600$"},
    {"id": "con_12", "name": "PS5 Fat 825GB سواقة (Open Box)", "category": "كونسول وبلايستيشن", "price": 0, "stock": "out", "note": "Open Box • معدل نسخة سواقة - قبضة + كرتونة • غير متوفر حالياً"},
    {"id": "con_13", "name": "PS5 Slim 1TB سواقة (Open Box)", "category": "كونسول وبلايستيشن", "price": 750, "stock": "available", "note": "Open Box • معدل نسخة سواقة - قبضة + كرتونة • 750$ (تنزيل الألعاب غير مشمول)"},
    {"id": "con_14", "name": "PS5 Slim Digital 825GB", "category": "كونسول وبلايستيشن", "price": 0, "stock": "out", "note": "جديد مختوم نسخة ديجيتال • غير متوفر حالياً"},
    {"id": "con_15", "name": "PS5 Slim Digital 1TB", "category": "كونسول وبلايستيشن", "price": 0, "stock": "out", "note": "جديد مختوم نسخة ديجيتال • غير متوفر حالياً"},
    {"id": "con_16", "name": "PS5 Slim 1TB سواقة (جديد)", "category": "كونسول وبلايستيشن", "price": 0, "stock": "out", "note": "جديد مختوم نسخة سواقة • غير متوفر حالياً"},
    {"id": "acc_07", "name": "بكج تنزيل 8–10 ألعاب PS5 (مع GTA 6)", "category": "كونسول وبلايستيشن", "price": 20, "stock": "available", "note": "راجع موقع مكتبة الألعاب لكل القوائم والأحجام"},
    {"id": "gam_01", "name": "PXN V3 PRO", "category": "غيمينغ و VR وقبضات", "price": 60, "stock": "available", "note": "دركسيون اوتوماتيك • العادي 65$ / النهائي 60$"},
    {"id": "gam_02", "name": "PXN V9 Gen 2", "category": "غيمينغ و VR وقبضات", "price": 110, "stock": "available", "note": "دركسيون غيار عادي • العادي 120$ / النهائي 110$"},
    {"id": "gam_03", "name": "PXN V900", "category": "غيمينغ و VR وقبضات", "price": 90, "stock": "available", "note": "دركسيون اوتوماتيك لفة كاملة • العادي 95$ / النهائي 90$"},
    {"id": "gam_04", "name": "PXN A10", "category": "غيمينغ و VR وقبضات", "price": 120, "stock": "available", "note": "قاعدة دركسيون معدنية • العادي 140$ / النهائي 120$"},
    {"id": "gam_05", "name": "GY03 GAME SEAT", "category": "غيمينغ و VR وقبضات", "price": 260, "stock": "available", "note": "كرسي سموليتر جلد • العادي 275$ / النهائي 260$"},
    {"id": "gam_06", "name": "Logitech G923 (Open Box)", "category": "غيمينغ و VR وقبضات", "price": 205, "stock": "available", "note": "PC + XBOX بدون شفتر • العادي 220$ / النهائي 205$"},
    {"id": "gam_07", "name": "Logitech G29 (جديد مختوم)", "category": "غيمينغ و VR وقبضات", "price": 240, "stock": "available", "note": "جديد مختوم بدون شفتر • العادي 245$ / النهائي 240$"},
    {"id": "gam_08", "name": "Logitech SHIFTER (جديد مختوم)", "category": "غيمينغ و VR وقبضات", "price": 50, "stock": "available", "note": "غيار سرعات جديد مختوم • العادي 55$ / النهائي 50$"},
    {"id": "gam_09", "name": "MetaQuest 3S - 128GB", "category": "غيمينغ و VR وقبضات", "price": 370, "stock": "available", "note": "نظارة واقع افتراضي VR • العادي 380$ / النهائي 370$"},
    {"id": "gam_10", "name": "MetaQuest 3S - 256GB", "category": "غيمينغ و VR وقبضات", "price": 470, "stock": "available", "note": "نظارة واقع افتراضي VR • العادي 480$ / النهائي 470$"},
    {"id": "gam_11", "name": "HyperX Cloud 2", "category": "غيمينغ و VR وقبضات", "price": 54, "stock": "available", "note": "سماعة غيمينغ سلكية • العادي 60$ / النهائي 54$"},
    {"id": "gam_12", "name": "HyperX Cloud 3", "category": "غيمينغ و VR وقبضات", "price": 58, "stock": "available", "note": "سماعة غيمينغ سلكية • العادي 65$ / النهائي 58$"},
    {"id": "gam_13", "name": "طاولة غيمينغ RGB (120×60×75 سم)", "category": "غيمينغ و VR وقبضات", "price": 80, "stock": "available", "note": "العادي 85$ / النهائي 80$"},
    {"id": "gam_14", "name": "كرسي غيمينغ (جلد أحمر وأسود)", "category": "غيمينغ و VR وقبضات", "price": 90, "stock": "available", "note": "العادي 95$ / النهائي 90$"},
    {"id": "gam_15", "name": "قبضة PS5 أورجنال جديدة", "category": "غيمينغ و VR وقبضات", "price": 54, "stock": "available", "note": "أصلية جديدة • العادي 55$ / النهائي 54$"},
    {"id": "gam_16", "name": "قبضة PS5 أورجنال Open Box", "category": "غيمينغ و VR وقبضات", "price": 38, "stock": "available", "note": "أصلية اوبن بوكس • العادي 40$ / النهائي 38$"},
    {"id": "gam_17", "name": "قبضة PS5 فابرك أورجنال جديدة", "category": "غيمينغ و VR وقبضات", "price": 27, "stock": "available", "note": "فابرك أورجنال جديدة • العادي 30$ / النهائي 27$"},
    {"id": "lpn_01", "name": "ASUS VIVOBOOK (Core 7-150U)", "category": "لابتوبات جديد", "price": 560, "stock": "available", "note": "جديد • 8GB DDR4 / 512 SSD NVMe / مدمج / 15.6\""},
    {"id": "lpn_02", "name": "HP 450 G10 (i5-1335U)", "category": "لابتوبات جديد", "price": 540, "stock": "available", "note": "جديد • 16GB DDR4 / 512 SSD NVMe / مدمج / 15.6\" RJ45"},
    {"id": "lpn_03", "name": "LENOVO V15 G5 (i5-13420H / 16GB)", "category": "لابتوبات جديد", "price": 620, "stock": "available", "note": "جديد • 16GB DDR5 / 512 SSD NVMe / مدمج / 15.6\""},
    {"id": "lpn_04", "name": "LENOVO V15 G5 (i5-13420H / 8GB)", "category": "لابتوبات جديد", "price": 510, "stock": "available", "note": "جديد • 8GB DDR5 / 512 SSD NVMe / مدمج / 15.6\""},
    {"id": "lpn_05", "name": "LENOVO IDEAPAD SLIM 3i (i3-N305)", "category": "لابتوبات جديد", "price": 365, "stock": "available", "note": "جديد • 8GB DDR5 / 128 SSD / مدمج / 15.6\" WIN11"},
    {"id": "lpn_06", "name": "ACER ASPIRE 7 (i7-13620H / RTX 3050)", "category": "لابتوبات جديد", "price": 880, "stock": "available", "note": "جديد • 16GB DDR5 / 512 SSD NVMe / RTX 3050 6GB / 144Hz WIN11"},
    {"id": "lpn_07", "name": "ASUS TUF FX607VJ (Core 5-210H / RTX 3050)", "category": "لابتوبات جديد", "price": 900, "stock": "available", "note": "جديد • 16GB DDR4 / 512 SSD NVMe / RTX 3050 6GB"},
    {"id": "lpn_08", "name": "LENOVO IDEAPAD SLIM 3 (i5-13420H)", "category": "لابتوبات جديد", "price": 500, "stock": "available", "note": "جديد • 8GB DDR5 / 512 SSD NVMe / مدمج / 15.6\""},
    {"id": "lpn_09", "name": "ASUS EB B1502CV (i3-1315U)", "category": "لابتوبات جديد", "price": 440, "stock": "available", "note": "جديد • 8GB DDR4 / 256 SSD / مدمج / WIN11"},
    {"id": "lpn_10", "name": "ASUS TUF FA508JHR (i7-14650HX / RTX 5050)", "category": "لابتوبات جديد", "price": 1310, "stock": "available", "note": "جديد • 16GB DDR5 / 512 SSD NVMe / RTX 5050 8GB / 16\" AR KB"},
    {"id": "lpn_11", "name": "MSI KATANA (i7-14650HX / RTX 5050)", "category": "لابتوبات جديد", "price": 1150, "stock": "available", "note": "جديد • 16GB DDR5 / 512 SSD NVMe / RTX 5050 8GB / 144Hz WIN11"},
    {"id": "lpn_12", "name": "MSI CYBORG A13VE (i5-13420H / RTX 4050)", "category": "لابتوبات جديد", "price": 860, "stock": "available", "note": "جديد • 16GB DDR5 / 512 SSD NVMe / RTX 4050 6GB / 144Hz"},
    {"id": "lpn_13", "name": "LENOVO LEGION 5 (i7-13650HX / RTX 5060)", "category": "لابتوبات جديد", "price": 1450, "stock": "available", "note": "جديد • 16GB DDR5 / 1TB SSD NVMe / RTX 5060 8GB / 15.3\" WUXGA"},
    {"id": "lpn_14", "name": "LENOVO LOQ 15ARP9 (R5-7235HS / RTX 3050)", "category": "لابتوبات جديد", "price": 820, "stock": "available", "note": "جديد • 16GB DDR5 / 512 SSD NVMe / RTX 3050 6GB"},
    {"id": "lpn_15", "name": "LENOVO LOQ 15IRX9 (i7-13650HX / RTX 3050)", "category": "لابتوبات جديد", "price": 1050, "stock": "available", "note": "جديد • 16GB DDR5 / 512 SSD NVMe / RTX 3050 6GB / 15.6\" 144Hz"},
    {"id": "lpn_16", "name": "LENOVO LOQ 15IRX10 (i7-14700HX / RTX 5060)", "category": "لابتوبات جديد", "price": 1400, "stock": "available", "note": "جديد • 16GB DDR5 / 512 SSD NVMe / RTX 5060 8GB / Luna Gray"},
    {"id": "lpu_01", "name": "Lenovo YOGA Book [ATOM464/LY]", "category": "لابتوبات مستعمل", "price": 90, "stock": "available", "note": "ATOM / 4GB / 64GB / Touch 360 / 10.3\" • العادي 105$ / النهائي 90$"},
    {"id": "lpu_02", "name": "Lenovo 300E [LP4T360]", "category": "لابتوبات مستعمل", "price": 120, "stock": "available", "note": "Pentium / 4GB / 128GB / Touch 360 / 13.3\" • العادي 140$ / النهائي 120$"},
    {"id": "lpu_03", "name": "Dell Latitude 5450 [DL358-SSD]", "category": "لابتوبات مستعمل", "price": 120, "stock": "available", "note": "i3-5u / 8GB / 128 SSD / 14\" • العادي 135$ / النهائي 120$"},
    {"id": "lpu_04", "name": "Dell Latitude 5450 [DL358-HDD]", "category": "لابتوبات مستعمل", "price": 120, "stock": "available", "note": "i3-5u / 8GB / 500 HDD / 14\" • العادي 135$ / النهائي 120$"},
    {"id": "lpu_05", "name": "Dell Latitude E6540 [DL748]", "category": "لابتوبات مستعمل", "price": 145, "stock": "available", "note": "i7-4MQ / 8GB / 500 HDD / مدمج • العادي 165$ / النهائي 145$"},
    {"id": "lpu_06", "name": "Dell Latitude 5580 [DL578]", "category": "لابتوبات مستعمل", "price": 175, "stock": "available", "note": "i5-7u / 8GB / 256 SSD / مدمج • العادي 185$ / النهائي 175$"},
    {"id": "lpu_07", "name": "Dell Latitude 5590 [DL588]", "category": "لابتوبات مستعمل", "price": 190, "stock": "available", "note": "i5-8u / 8GB / 256 SSD / مدمج • العادي 205$ / النهائي 190$"},
    {"id": "lpu_08", "name": "Dell Latitude E5570 [DL7682]", "category": "لابتوبات مستعمل", "price": 215, "stock": "available", "note": "i7-6u / 8GB / 256 SSD / 2GB منفصل • العادي 230$ / النهائي 215$"},
    {"id": "lpu_09", "name": "Dell Latitude 5410 [DL5108-14]", "category": "لابتوبات مستعمل", "price": 220, "stock": "available", "note": "i5-10u / 8GB / 256 SSD / مدمج • العادي 240$ / النهائي 220$"},
    {"id": "lpu_10", "name": "Dell Latitude 5500 [DL788]", "category": "لابتوبات مستعمل", "price": 225, "stock": "available", "note": "i7-8u / 8GB / 256 SSD / مدمج / لمس • العادي 245$ / النهائي 225$"},
    {"id": "lpu_11", "name": "Dell Latitude 5510 [DL5108]", "category": "لابتوبات مستعمل", "price": 235, "stock": "available", "note": "i5-10u / 8GB / 256 SSD / مدمج / لمس • العادي 250$ / النهائي 235$"},
    {"id": "lpu_12", "name": "Dell Latitude 5590 [DL7882]", "category": "لابتوبات مستعمل", "price": 250, "stock": "available", "note": "i7-8u / 8GB / 256 SSD / 2GB MX130 • العادي 265$ / النهائي 250$"},
    {"id": "lpu_13", "name": "Dell Latitude 5520 [DL5118]", "category": "لابتوبات مستعمل", "price": 270, "stock": "available", "note": "i5-11u / 8GB / 256 SSD / مدمج • العادي 280$ / النهائي 270$"},
    {"id": "lpu_14", "name": "Dell Latitude 5420 [DL7118-14]", "category": "لابتوبات مستعمل", "price": 305, "stock": "available", "note": "i7-11u / 8GB / 256 SSD / مدمج / 14\" • العادي 325$ / النهائي 305$"},
    {"id": "lpu_15", "name": "Dell Latitude 5511 [DL51082T]", "category": "لابتوبات مستعمل", "price": 310, "stock": "available", "note": "i5-10H / 8GB / 256 SSD / 2GB MX250 / لمس • العادي 330$ / النهائي 310$"},
    {"id": "lpu_16", "name": "Dell Latitude 5510 [DL71082U]", "category": "لابتوبات مستعمل", "price": 310, "stock": "available", "note": "i7-10u / 8GB / 256 SSD / 2GB منفصل • العادي 340$ / النهائي 310$"},
    {"id": "lpu_17", "name": "Dell XPS [DXPS76162]", "category": "لابتوبات مستعمل", "price": 310, "stock": "available", "note": "i7-6HQ / 16GB / 512 SSD / 4GB منفصل • العادي 340$ / النهائي 310$"},
    {"id": "lpu_18", "name": "Dell Precision 3551 [DL7108T]", "category": "لابتوبات مستعمل", "price": 320, "stock": "available", "note": "i7-10H / 8GB / 256 SSD / مدمج / لمس • العادي 350$ / النهائي 320$"},
    {"id": "lpu_19", "name": "Dell Vostro 3520 [DV5128]", "category": "لابتوبات مستعمل", "price": 330, "stock": "available", "note": "i5-12u / 8GB / 512 SSD / مدمج • العادي 350$ / النهائي 330$"},
    {"id": "lpu_20", "name": "Dell Latitude 5530 [DP5128]", "category": "لابتوبات مستعمل", "price": 345, "stock": "available", "note": "i5-12u / 8GB / 256 SSD / مدمج • العادي 365$ / النهائي 345$"},
    {"id": "lpu_21", "name": "Dell Latitude 5440 [DL5138-14]", "category": "لابتوبات مستعمل", "price": 345, "stock": "available", "note": "i5-13u / 8GB / 256 SSD / مدمج / 14\" • العادي 365$ / النهائي 345$"},
    {"id": "lpu_22", "name": "Dell Latitude 5511 [DL71082]", "category": "لابتوبات مستعمل", "price": 345, "stock": "available", "note": "i7-10H / 8GB / 256 SSD / 2GB MX250 • العادي 365$ / النهائي 345$"},
    {"id": "lpu_23", "name": "Lenovo YOGA L13 [LT51116T-360]", "category": "لابتوبات مستعمل", "price": 345, "stock": "available", "note": "i5-11 / 16GB / 256 SSD / Touch 360 / 13.3\" • العادي 365$ / النهائي 345$"},
    {"id": "lpu_24", "name": "Dell Precision 3560 [DP71182]", "category": "لابتوبات مستعمل", "price": 365, "stock": "available", "note": "i7-11H / 8GB / 256 SSD / 2GB منفصل • العادي 380$ / النهائي 365$"},
    {"id": "lpu_25", "name": "Dell Precision 3551 [DP71084]", "category": "لابتوبات مستعمل", "price": 385, "stock": "available", "note": "i7-10H / 8GB / 256 SSD / 4GB منفصل • العادي 405$ / النهائي 385$"},
    {"id": "lpu_26", "name": "Dell Precision 7530 [DP78164]", "category": "لابتوبات مستعمل", "price": 435, "stock": "available", "note": "i7-8H / 16GB / 512 SSD / 4GB منفصل • العادي 465$ / النهائي 435$"},
    {"id": "lpu_27", "name": "Dell Precision 7730 [DP78161617]", "category": "لابتوبات مستعمل", "price": 515, "stock": "available", "note": "i7-8H / 16GB / 512 SSD / 16GB منفصل • العادي 550$ / النهائي 515$"},
    {"id": "lpu_28", "name": "Dell Precision 7560 [DP711164]", "category": "لابتوبات مستعمل", "price": 520, "stock": "available", "note": "i7-11H / 16GB / 512 SSD / 4GB منفصل • العادي 540$ / النهائي 520$"},
    {"id": "lpu_29", "name": "Dell Precision 7730 [DPXEON161617]", "category": "لابتوبات مستعمل", "price": 545, "stock": "available", "note": "XEON / 16GB / 512 SSD / 16GB منفصل • العادي 580$ / النهائي 545$"},
    {"id": "lpu_30", "name": "Dell Precision 5550 [DP710164]", "category": "لابتوبات مستعمل", "price": 550, "stock": "available", "note": "i7-10H / 16GB / 512 SSD / 4GB منفصل • العادي 570$ / النهائي 550$"},
    {"id": "lpu_31", "name": "Dell Precision 7550 [DP910324]", "category": "لابتوبات مستعمل", "price": 560, "stock": "available", "note": "i9-10H / 32GB / 512 SSD / T1000 4GB • العادي 580$ / النهائي 560$"},
    {"id": "lpu_32", "name": "Dell Precision 3561 [DP911164]", "category": "لابتوبات مستعمل", "price": 595, "stock": "available", "note": "i9-11H / 16GB / 512 SSD / 4GB منفصل • العادي 615$ / النهائي 595$"},
    {"id": "dsk_01", "name": "DELL 7020 [BPD548]", "category": "ديسكتوب و All-in-One", "price": 140, "stock": "available", "note": "راسية • i5-4 / 8GB / 128 SSD • العادي 150$ / النهائي 140$"},
    {"id": "dsk_03", "name": "DELL 3040 [BPD568]", "category": "ديسكتوب و All-in-One", "price": 160, "stock": "available", "note": "راسية • i5-6 / 8GB / 128 SSD • العادي 170$ / النهائي 160$"},
    {"id": "dsk_05", "name": "LENOVO [BPLT578]", "category": "ديسكتوب و All-in-One", "price": 220, "stock": "available", "note": "راسية • i5-7u / 8GB / 256 SSD • العادي 235$ / النهائي 220$"},
    {"id": "dsk_07", "name": "All In One DELL 7420 [AIOD568]", "category": "ديسكتوب و All-in-One", "price": 275, "stock": "available", "note": "i5-6u / 8GB / 256 SSD • العادي 294$ / النهائي 275$"},
    {"id": "dsk_08", "name": "All In One HP [HAIO5682T]", "category": "ديسكتوب و All-in-One", "price": 240, "stock": "available", "note": "i5-6u / 8GB / 256 SSD / لمس (شعر بالزاوية) • العادي 280$ / النهائي 240$"},
    {"id": "dsk_09", "name": "PC مستعمل [PC510162]", "category": "ديسكتوب و All-in-One", "price": 315, "stock": "available", "note": "i5-10F / 16GB / 256 SSD / GT730 2GB • العادي 345$ / النهائي 315$"},
    {"id": "dsk_02", "name": "شاشة ديل 22\" [MD22VGA]", "category": "شاشات", "price": 40, "stock": "available", "note": "مستعملة VGA • العادي 50$ / النهائي 40$"},
    {"id": "dsk_04", "name": "شاشة ديل 24\" [MD24HDMI]", "category": "شاشات", "price": 45, "stock": "available", "note": "مستعملة HDMI • العادي 55$ / النهائي 45$"},
    {"id": "dsk_06", "name": "شاشة لينوفو 24\" [ML24HDMI]", "category": "شاشات", "price": 55, "stock": "available", "note": "بدون حواف HDMI • العادي 65$ / النهائي 55$"},
    {"id": "scr_17", "name": "شاشة LG 17\" HD (عرض صالات)", "category": "شاشات", "price": 20, "stock": "available", "note": "وارد أوروبي للكمبيوتر والصالات"},
    {"id": "scr_19", "name": "شاشة LG 19\" HD (عرض صالات)", "category": "شاشات", "price": 30, "stock": "available", "note": "وارد أوروبي للكمبيوتر والصالات"},
    {"id": "scr_32", "name": "شاشة 32\" Smart Android 1.5K HDR", "category": "شاشات", "price": 100, "stock": "available", "note": "مناسبة للـ PS4 وPS5 والصالات"},
    {"id": "scr_43", "name": "شاشة 43\" LG QHD", "category": "شاشات", "price": 165, "stock": "available", "note": "ممتازة للـ PS4/PS5 (مقاسات 55\"/60\" غير متوفرة حالياً)"},
    {"id": "scr_maj", "name": "شاشة جيمنج MAJESTY 27\" 2K QHD OLED 240Hz", "category": "شاشات", "price": 0, "stock": "available", "note": "راجع السعر الحالي عمتجر الموقع"},
    {"id": "dsk_10", "name": "طقم سلكي غير مضيء Jeqang", "category": "إكسسوارات ومنوعات", "price": 15, "stock": "available", "note": "ماوس + كيبورد + باد • 15$"},
    {"id": "dsk_11", "name": "طقم غيمينغ مضيء RGB Jeqang", "category": "إكسسوارات ومنوعات", "price": 20, "stock": "available", "note": "ماوس + كيبورد + باد RGB • 20$"},
    {"id": "dsk_12", "name": "طقم لاسلكي Jeqang", "category": "إكسسوارات ومنوعات", "price": 10, "stock": "available", "note": "ماوس + كيبورد لاسلكي + باد • 10$"},
    {"id": "acc_01", "name": "قبضة PS4 فابرك اورجنال (إضافية)", "category": "إكسسوارات ومنوعات", "price": 10, "stock": "available", "note": "القطعة 10$ (مراعاة كمية: 8 قبضات بـ 75$)"},
    {"id": "acc_02", "name": "قبضة PS4 أورجنال أساسية", "category": "إكسسوارات ومنوعات", "price": 23, "stock": "available", "note": "تبديل الفابرك بأورجنال مع الجهاز يزيد 10$ • جملة ~22$"},
    {"id": "acc_03", "name": "قاعدة شحن قبضات PS4", "category": "إكسسوارات ومنوعات", "price": 12, "stock": "available", "note": "10$–12$ حسب الكمية"},
    {"id": "acc_04", "name": "قاعدة شحن قبضات PS5", "category": "إكسسوارات ومنوعات", "price": 18, "stock": "available", "note": "جاهزة للصالات والمنزل"},
    {"id": "acc_05", "name": "كفر / جلدتين لقبضة التحكم", "category": "إكسسوارات ومنوعات", "price": 2.3, "stock": "available", "note": "حوالي 35,000 ل.س قديم (أو هدية عند الإقفال)"},
    {"id": "acc_06", "name": "سماعات (هيدفون) صالات - وسط متين", "category": "إكسسوارات ومنوعات", "price": 13, "stock": "available", "note": "اقتصادية ومتينة للصالات"},
    {"id": "acc_08", "name": "عدّادة نقود Numex M997 Full Touch", "category": "إكسسوارات ومنوعات", "price": 410, "stock": "available", "note": "شاشة لمس كاملة وكشف تزوير دقيق"},
    {"id": "prt_01", "name": "رول فواتير", "category": "طابعات ومستلزمات", "price": 2, "stock": "available", "note": "مستلزمات مكتبية • 2$"},
    {"id": "prt_02", "name": "عبوة حبر Epson/Brother/Canon", "category": "طابعات ومستلزمات", "price": 3, "stock": "available", "note": "أحبار أصلية / متوافقة • 3$"},
    {"id": "prt_03", "name": "ماعون ورق 80غ A4", "category": "طابعات ومستلزمات", "price": 4, "stock": "available", "note": "ورق طباعة A4 • 4$"},
    {"id": "prt_04", "name": "ماعون ورق لامع 20 طبق", "category": "طابعات ومستلزمات", "price": 4, "stock": "available", "note": "ورق صور لامع • 4$"},
    {"id": "prt_05", "name": "XP-80T", "category": "طابعات ومستلزمات", "price": 40, "stock": "available", "note": "طابعة فواتير LAN / USB • العادي 45$ / النهائي 40$"},
    {"id": "prt_06", "name": "MM 80", "category": "طابعات ومستلزمات", "price": 40, "stock": "available", "note": "طابعة مندوبين بلوتوث • العادي 45$ / النهائي 40$"},
    {"id": "prt_07", "name": "XP-T83", "category": "طابعات ومستلزمات", "price": 50, "stock": "available", "note": "طابعة فواتير WiFi • العادي 55$ / النهائي 50$"},
    {"id": "prt_08", "name": "درج كاشير معدني (5 خانات)", "category": "طابعات ومستلزمات", "price": 60, "stock": "available", "note": "5 خانات متين • العادي 65$ / النهائي 60$"},
    {"id": "prt_09", "name": "XB-365B", "category": "طابعات ومستلزمات", "price": 70, "stock": "available", "note": "طابعة لصاقات + فواتير • العادي 75$ / النهائي 70$"},
    {"id": "prt_10", "name": "HP M111a", "category": "طابعات ومستلزمات", "price": 100, "stock": "available", "note": "طابعة ليزري أبيض وأسود • العادي 105$ / النهائي 100$"},
    {"id": "prt_11", "name": "HP M111W", "category": "طابعات ومستلزمات", "price": 110, "stock": "available", "note": "طابعة ليزري WiFi • العادي 115$ / النهائي 110$"},
    {"id": "prt_12", "name": "Brother T430", "category": "طابعات ومستلزمات", "price": 130, "stock": "available", "note": "ملون سائل + سكنر + WiFi • العادي 135$ / النهائي 130$"},
    {"id": "prt_13", "name": "CANON G3410", "category": "طابعات ومستلزمات", "price": 135, "stock": "available", "note": "ملون سائل + سكنر + WiFi • العادي 140$ / النهائي 135$"},
    {"id": "prt_14", "name": "HP M141a", "category": "طابعات ومستلزمات", "price": 143, "stock": "available", "note": "ليزري + سكنر • العادي 150$ / النهائي 143$"},
    {"id": "prt_15", "name": "Epson L3350", "category": "طابعات ومستلزمات", "price": 160, "stock": "available", "note": "ملون سائل + سكنر + WiFi • العادي 165$ / النهائي 160$"},
    {"id": "prt_16", "name": "Brother T536 DW", "category": "طابعات ومستلزمات", "price": 165, "stock": "available", "note": "ملون + سكنر + WiFi + طباعة وجهين • العادي 175$ / النهائي 165$"},
    {"id": "prt_17", "name": "HP M135a", "category": "طابعات ومستلزمات", "price": 180, "stock": "available", "note": "ليزري + سكنر • العادي 190$ / النهائي 180$"},
    {"id": "prt_18", "name": "HP 179FNW", "category": "طابعات ومستلزمات", "price": 330, "stock": "available", "note": "ليزري ملون Multifunction • العادي 345$ / النهائي 330$"},
    {"id": "prt_19", "name": "EPSON 11050", "category": "طابعات ومستلزمات", "price": 375, "stock": "available", "note": "طابعة ملون مقاس A3 • العادي 385$ / النهائي 375$"},
    {"id": "pos_01", "name": "POS S581", "category": "أنظمة POS وباركود", "price": 345, "stock": "available", "note": "لمس 15.6\" / i5 / 8GB / 128GB + طابعة 80 مم • جملة 310$ / مفرق 345$"},
    {"id": "pos_02", "name": "قطع غيار S581", "category": "أنظمة POS وباركود", "price": 65, "stock": "available", "note": "شاشة + تاتش + إطار • جملة 35$ / مفرق 65$"},
    {"id": "pos_03", "name": "POS S585", "category": "أنظمة POS وباركود", "price": 360, "stock": "available", "note": "لمس 15.6\" قاعدة ألمنيوم • جملة 325$ / مفرق 360$"},
    {"id": "pos_04", "name": "قطع غيار S585", "category": "أنظمة POS وباركود", "price": 70, "stock": "available", "note": "شاشة + تاتش + إطار • جملة 40$ / مفرق 70$"},
    {"id": "pos_05", "name": "POS S881 (مع ميزان)", "category": "أنظمة POS وباركود", "price": 430, "stock": "available", "note": "لمس 15.6\" + طابعة 58 مم + ميزان 15 كغ • جملة 380$ / مفرق 430$"},
    {"id": "pos_06", "name": "قطع غيار S881", "category": "أنظمة POS وباركود", "price": 70, "stock": "available", "note": "شاشة + تاتش + إطار • جملة 45$ / مفرق 70$"},
    {"id": "pos_07", "name": "قارئ باركود سلكي S510", "category": "أنظمة POS وباركود", "price": 22, "stock": "available", "note": "2D سلكي • جملة 14$ / مفرق 22$"},
    {"id": "pos_08", "name": "قارئ باركود لاسلكي S510W", "category": "أنظمة POS وباركود", "price": 30, "stock": "available", "note": "2D لاسلكي • جملة 19$ / مفرق 30$"},
    {"id": "pos_09", "name": "قارئ باركود بلوتوث S510BT", "category": "أنظمة POS وباركود", "price": 40, "stock": "available", "note": "بلوتوث للموبايل • جملة 26$ / مفرق 40$"},
    {"id": "pos_10", "name": "قاعدة باركود معدنية", "category": "أنظمة POS وباركود", "price": 10, "stock": "available", "note": "ستاند معدني للباركود • جملة 5$ / مفرق 10$"},
    {"id": "pos_11", "name": "قارئ باركود شبكي S8812", "category": "أنظمة POS وباركود", "price": 40, "stock": "available", "note": "2D شبكي • جملة 28$ / مفرق 40$"},
    {"id": "pos_12", "name": "XP-365B (USB+LAN)", "category": "أنظمة POS وباركود", "price": 65, "stock": "available", "note": "طابعة لصاقات وفواتير • جملة 45$ / مفرق 65$"},
    {"id": "pos_13", "name": "XP-365B (USB+LAN+BT)", "category": "أنظمة POS وباركود", "price": 75, "stock": "available", "note": "طابعة لصاقات وفواتير مع بلوتوث • جملة 55$ / مفرق 75$"},
    {"id": "pos_14", "name": "XP-80U", "category": "أنظمة POS وباركود", "price": 40, "stock": "available", "note": "طابعة فواتير 80 مم USB+LAN • جملة 27$ / مفرق 40$"},
    {"id": "pos_15", "name": "XP-P203A", "category": "أنظمة POS وباركود", "price": 40, "stock": "available", "note": "طابعة محمولة 58 مم بلوتوث • جملة 31$ / مفرق 40$"},
    {"id": "pos_16", "name": "درج كاشير معدني 5×5 (5B5C)#405", "category": "أنظمة POS وباركود", "price": 55, "stock": "available", "note": "جملة 39$ / مفرق 55$"},
    {"id": "pos_17", "name": "طابعة يدوية Inkjet M5", "category": "أنظمة POS وباركود", "price": 185, "stock": "available", "note": "جملة 150$ / مفرق 185$"},
    {"id": "pos_18", "name": "طابعة يدوية Inkjet بلوتوث M6BT", "category": "أنظمة POS وباركود", "price": 220, "stock": "available", "note": "جملة 180$ / مفرق 220$"},
    {"id": "pos_19", "name": "محبرة M5/M6BT (أسود)", "category": "أنظمة POS وباركود", "price": 60, "stock": "available", "note": "حبر أسود للطابعة اليدوية • جملة 49$ / مفرق 60$"},
    {"id": "pos_20", "name": "محبرة M5/M6BT (ألوان)", "category": "أنظمة POS وباركود", "price": 65, "stock": "available", "note": "أزرق / أحمر / أصفر / أخضر • جملة 54$ / مفرق 65$"},
    {"id": "pos_21", "name": "طابعة A4 محمولة بحبر P808", "category": "أنظمة POS وباركود", "price": 160, "stock": "available", "note": "جملة 130$ / مفرق 160$"},
    {"id": "pos_22", "name": "محبرة P808", "category": "أنظمة POS وباركود", "price": 20, "stock": "available", "note": "تطبع حتى 10,000 صفحة • جملة 15$ / مفرق 20$"},
    {"id": "pos_23", "name": "طابعة A4 حرارية D80A", "category": "أنظمة POS وباركود", "price": 85, "stock": "available", "note": "جملة 73$ / مفرق 85$"},
    {"id": "pos_24", "name": "ورق A4 رول D80A", "category": "أنظمة POS وباركود", "price": 6, "stock": "available", "note": "رول 100 متر • جملة 4$ / مفرق 6$"},
    {"id": "vac_01", "name": "Xiaomi MOP 2 LITE (Open Box)", "category": "مكانس ذكية وروبوتات", "price": 130, "stock": "available", "note": "قوة شفط 2200Pa • العادي 145$ / النهائي 130$"},
    {"id": "vac_02", "name": "Xiaomi MOP 2 (Open Box)", "category": "مكانس ذكية وروبوتات", "price": 145, "stock": "available", "note": "قوة شفط 2500Pa • العادي 160$ / النهائي 145$"},
    {"id": "vac_03", "name": "هوفر CDCW", "category": "مكانس ذكية وروبوتات", "price": 155, "stock": "available", "note": "إزالة بقع + مياه سخنة • العادي 165$ / النهائي 155$"},
    {"id": "vac_04", "name": "بيسل 4720E", "category": "مكانس ذكية وروبوتات", "price": 165, "stock": "available", "note": "إزالة بقع + مياه سخنة • العادي 180$ / النهائي 165$"},
    {"id": "vac_05", "name": "ROBOROCK S5", "category": "مكانس ذكية وروبوتات", "price": 170, "stock": "available", "note": "روبوت تنظيف 2000Pa • العادي 189$ / النهائي 170$"},
    {"id": "vac_06", "name": "Xiaomi MOP 2 Pro (Open Box)", "category": "مكانس ذكية وروبوتات", "price": 175, "stock": "available", "note": "قوة شفط 3000Pa • العادي 189$ / النهائي 175$"},
    {"id": "vac_07", "name": "ROBOROCK S6", "category": "مكانس ذكية وروبوتات", "price": 200, "stock": "available", "note": "روبوت تنظيف 2000Pa • العادي 225$ / النهائي 200$"},
    {"id": "vac_08", "name": "بيسل 3700E", "category": "مكانس ذكية وروبوتات", "price": 270, "stock": "available", "note": "بخار + إزالة بقع عميقة • العادي 289$ / النهائي 270$"},
    {"id": "vac_09", "name": "Xiaomi H50", "category": "مكانس ذكية وروبوتات", "price": 355, "stock": "available", "note": "قوة شفط 10,000Pa • العادي 365$ / النهائي 355$"},
    {"id": "vac_10", "name": "Xiaomi X20 MAX (Open Box عرض صالة)", "category": "مكانس ذكية وروبوتات", "price": 365, "stock": "available", "note": "عرض صالة • العادي 415$ / النهائي 365$"},
    {"id": "vac_11", "name": "Xiaomi H50 Pro", "category": "مكانس ذكية وروبوتات", "price": 455, "stock": "available", "note": "قوة شفط 15,000Pa • العادي 465$ / النهائي 455$"},
    {"id": "vac_12", "name": "Xiaomi Vacuum 5", "category": "مكانس ذكية وروبوتات", "price": 555, "stock": "available", "note": "قوة شفط 20,000Pa • العادي 565$ / النهائي 555$"},
    {"id": "vac_13", "name": "Xiaomi Vacuum 5 Pro", "category": "مكانس ذكية وروبوتات", "price": 615, "stock": "available", "note": "قوة شفط 20,000Pa • العادي 625$ / النهائي 615$"},
    {"id": "vac_14", "name": "Xiaomi Vacuum 6", "category": "مكانس ذكية وروبوتات", "price": 700, "stock": "available", "note": "قوة شفط 30,000Pa • العادي 715$ / النهائي 700$"},
    {"id": "vac_15", "name": "Xiaomi Vacuum 6 Pro", "category": "مكانس ذكية وروبوتات", "price": 865, "stock": "available", "note": "قوة شفط 30,000Pa • العادي 880$ / النهائي 865$"},
    {"id": "vac_16", "name": "Xiaomi Vacuum 6 Max", "category": "مكانس ذكية وروبوتات", "price": 1010, "stock": "available", "note": "قوة شفط 35,000Pa • العادي 1,030$ / النهائي 1,010$"}
  ];

  const DEFAULT_SETTINGS = {
    enabled: true,
    scheduleMode: '24h',
    storeName: 'مركز ملك البلايستيشن (King Of Playstation)',
    address: 'دمشق - ساحة البحصة - خلف فندق كريستال',
    hours: 'يومياً لحد الساعة 8 المسا (الجمعة مسكرين)',
    whatsapp: '963967688822',
    wholesalePhone: '0998531870',
    wholesaleRef: 'أب فهد',
    exchangeRateOld: 15200,
    exchangeRateNew: 152,
    showSypPrices: true,
    jailbreakVersion: '13.3',
    allowPrices: true,
    preventEarlyWaRedirect: true,
    requireDeposit: true,
    depositAmount: 100,
    depositMethod: 'شام كاش',
    depositNote: 'والباقي ضد الدفع عند الاستلام من مكتب الشحن',
    codEnabled: true,
    sendStoreLink: true,
    storeUrl: DEFAULT_STORE_URL,
    sendGamesLink: true,
    gamesLibraryUrl: DEFAULT_GAMES_URL,
    sendChannelLink: true,
    channelUrl: DEFAULT_CHANNEL_URL,
    enableWholesaleRef: true,
    replyLength: 'short',
    strictness: 'strict',
    favoritePhrases: 'اهلا اخي, و عليكم سلام, اهلا معلم, معلمي, ايي اكيد, تكرم عينك, تكرم عيونك, ابشر, ولا يهمك, مافي مشكلة, خلص مشي, كلو ع اول, شرف يا اخي, جهزلك جهاز اخي, عم تاخد من المصدر',
    bannedPhrases: 'كيف يمكنني مساعدتك اليوم, بكل سرور, يسعدني, عزيزي العميل, يا غالي, بخدمتك من عيوننا, روق, حاج تفاصلني',
    systemPrompt: DEFAULT_SYSTEM_PROMPT,
    extraPrompt: '',
    aiModel: 'gemini-3.5-flash-lite',
    disableThinking: true,
    maxOutputTokens: 180,
    historyLimit: 6,
    temperature: 0.4,
    handoverEnabled: true,
    handoverKeywords: 'تجهيز صالة, جملة كبيرة, شكوى, مدير, محل الوصلة, خربان, ما عم يشتغل بعد الشحن, وصلة hdmi, بدون رعبون, صورة هوية, صورلي الألعاب',
    handoverMessage: 'ولا يهمك معلم، رح بلغ الإدارة تتابع معك فوراً لتاخد أدق جواب وأحسن ترتيب.',
    notifyChannel: 'none',
    tgBotToken: '',
    tgChatId: '',
    ntfyTopicUrl: '',
    notifyOnDeposit: true,
    notifyOnWholesale: true,
    notifyOnDefect: true,
    notifyOnComplaint: true,
    notifyOnNewOrder: true,
    logsAutoRefresh: false
  };

  const DEFAULT_ORDERS = [
    { id: 'BOT-101', customer: 'طلب تجريبي', phone: '09xxxxxxxx', item: 'PS4 Slim 500GB (Open Box)', address: 'دمشق', status: 'new', source: 'WhatsApp AI', time: 'مثال' }
  ];

  const SQL_MIGRATION = `-- نفّذ هذا الكود مرة واحدة في Supabase SQL Editor لتجهيز كل الجداول
create table if not exists public.ai_settings (
  id int primary key,
  enabled boolean default true,
  "storeName" text,
  address text,
  hours text,
  whatsapp text,
  "promoText" text,
  "extraPrompt" text,
  config_json jsonb,
  updated_at timestamptz default now()
);

create table if not exists public.ai_products (
  id text primary key,
  name text not null,
  category text default 'كونسول وبلايستيشن',
  price numeric default 0,
  stock text default 'available',
  note text default '',
  updated_at timestamptz default now()
);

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
  needs_human boolean default false,
  acknowledged boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.ai_orders (
  id text primary key,
  customer text,
  phone text,
  address text,
  item text,
  deposit_status text default 'pending',
  status text default 'new',
  source text default 'Instagram AI',
  notes text,
  created_at timestamptz default now()
);

create table if not exists public.ai_paused_users (
  session_id text primary key,
  customer_name text,
  source text,
  paused_at timestamptz default now()
);

alter table public.ai_settings disable row level security;
alter table public.ai_products disable row level security;
alter table public.ai_faqs disable row level security;
alter table public.ai_chat_logs disable row level security;
alter table public.ai_orders disable row level security;
alter table public.ai_paused_users disable row level security;`;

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
  function playAlertChime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const now = ctx.currentTime;
      [880, 1174.66, 880].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + i * 0.14);
        g.gain.setValueAtTime(0.001, now + i * 0.14);
        g.gain.exponentialRampToValueAtTime(0.18, now + i * 0.14 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.12);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(now + i * 0.14); osc.stop(now + i * 0.14 + 0.13);
      });
    } catch {}
  }

  let botSettings = { ...DEFAULT_SETTINGS, ...load(STORAGE_BOT_SETTINGS, {}) };
  let botCats = load(STORAGE_BOT_CATS, DEFAULT_CATEGORIES);
  let botProducts = load(STORAGE_BOT_PRODUCTS, DEFAULT_PRODUCTS);
  let botFaqs = load(STORAGE_BOT_FAQS, DEFAULT_FAQS);
  let botExamples = load(STORAGE_BOT_EXAMPLES, DEFAULT_EXAMPLES);
  let botOrders = load(STORAGE_BOT_ORDERS, DEFAULT_ORDERS);
  let botLogs = load(STORAGE_BOT_LOGS, []);
  let pausedUsers = load(STORAGE_BOT_PAUSED, {});
  let sbConfig = { ...DEFAULT_SB_CONFIG, ...load(STORAGE_BOT_SB, {}) };

  let subTab = 'control';
  let prodSearch = '';
  let prodCat = 'الكل';
  let newCatName = '';
  let faqSearch = '';
  let faqCat = 'الكل';
  let editFaqId = '';
  let prefillFaqQ = '';
  let logSearch = '';
  let logSourceFilter = 'الكل';
  let logViewMode = 'threads';
  let activeThreadId = '';
  let lastPullTs = 0;
  let logAutoTimer = null;
  let knownUrgentIds = new Set(botLogs.filter(l => (l.needs_human || l.handover_triggered) && !l.acknowledged).map(l => String(l.id)));

  let simSessionId = 'admin_test_' + Date.now();
  let simSource = 'admin_simulator';
  let simLoading = false;
  let simMessages = [
    { from: 'bot', text: 'تم تحميل النشرات الـ 8 الرسمية (165 منتج) في v8. اضغط "مزامنة" فوق لتحديث Supabase ثم جرّب تسأله عن أي طابعة، مكنسة، POS، لابتوب، أو كونسول!' }
  ];

  function parseCsv(val) {
    return String(val || '').split(/[،,\n]+/).map(s => s.trim()).filter(Boolean);
  }

  function detectHandoverKeyword(text) {
    if (!botSettings.handoverEnabled) return null;
    const q = String(text || '').toLowerCase();
    const kws = parseCsv(botSettings.handoverKeywords).map(s => s.toLowerCase());
    return kws.find(kw => q.includes(kw)) || null;
  }

  function updateBotBadge() {
    const urgentCount = botLogs.filter(l => (l.needs_human || l.handover_triggered) && !l.acknowledged).length;
    const newOrdersCount = botOrders.filter(o => o.status === 'new').length;
    const badge = document.getElementById('botTabBadge');
    if (badge) {
      badge.textContent = urgentCount > 0 ? urgentCount : newOrdersCount;
      badge.className = urgentCount > 0
        ? 'px-1.5 py-0.5 rounded bg-red-500 text-white text-[10px] font-black tabular-nums animate-pulse'
        : 'px-1.5 py-0.5 rounded bg-[#008FE5] text-white text-[10px] font-black tabular-nums';
    }
  }

  function buildFullCompiledPrompt() {
    const parts = [botSettings.systemPrompt || DEFAULT_SYSTEM_PROMPT];
    const lenMap = {
      short: 'طول الرد: قصير جداً (سطر أو سطرين كحد أقصى).',
      medium: 'طول الرد: متوسط (2–4 أسطر مختصرة).',
      detailed: 'طول الرد: مفصّل عند الحاجة مع بقاء اللهجة الشامية الطبيعية.'
    };
    const strictMap = {
      strict: 'درجة الالتزام: صارم — لا تخرج عن الأسعار والسياسات المرفقة أبداً.',
      flexible: 'درجة الالتزام: مرن — تفاعل بلطف وقرّب الصورة للزبون دون اختراع أسعار.'
    };
    parts.push(`\n--- ضوابط الرد ---\n${lenMap[botSettings.replyLength] || lenMap.short}\n${strictMap[botSettings.strictness] || strictMap.strict}`);

    if (botSettings.favoritePhrases) parts.push(`كلماتك المفضلة: ${botSettings.favoritePhrases}`);
    if (botSettings.bannedPhrases) parts.push(`كلمات ممنوع استخدامها أبداً: ${botSettings.bannedPhrases}`);

    const policies = [];
    policies.push(`الأقسام المتوفرة بالمحل: ${botCats.join('، ')}`);
    policies.push(botSettings.allowPrices ? 'السماح بإعطاء الأسعار: مفعّل (التزم بجدول المنتجات فقط).' : 'السماح بإعطاء الأسعار: متوقف مؤقتاً — لا تعطِ أرقاماً وقل "خليني شوفلك السعر ع اليوم وأرد عليك".');
    if (botSettings.showSypPrices && Number(botSettings.exchangeRateNew) > 0) {
      policies.push(`سعر الصرف اليومي التقريبي للدفع بالسوري: 1$ ≈ ${botSettings.exchangeRateNew} ل.س جديد (${Number(botSettings.exchangeRateOld || botSettings.exchangeRateNew * 100).toLocaleString('en-US')} ل.س قديم) — اذكر إنه تقريبي حسب صرف اليوم.`);
    }
    if (botSettings.jailbreakVersion) policies.push(`إصدار التعديلة الحالي (PS4 متصفح): ${botSettings.jailbreakVersion}`);
    if (botSettings.preventEarlyWaRedirect) policies.push('ممنوع إرسال رابط الواتساب مع أول سؤال عن السعر — كمّل البيع خطوة بخطوة بالشات.');
    if (botSettings.requireDeposit) policies.push(`شرط الحجز/الشحن: رعبون ${botSettings.depositAmount}$ عبر ${botSettings.depositMethod}${botSettings.codEnabled ? ' ' + botSettings.depositNote : ''}.`);
    if (botSettings.enableWholesaleRef && botSettings.wholesalePhone) policies.push(`طلبات الجملة وتجهيز الصالات: اطلب الكمية والموديل وعند الجدية أعطِ رقم الجملة ${botSettings.wholesalePhone} ("قلو من طرف ${botSettings.wholesaleRef}") وأضف [NEEDS_HUMAN].`);
    if (botSettings.sendStoreLink) policies.push(`رابط المتجر لكل المنتجات: ${botSettings.storeUrl}`);
    if (botSettings.sendGamesLink) policies.push(`رابط مكتبة الألعاب وتنزيل الألعاب: ${botSettings.gamesLibraryUrl}`);
    if (botSettings.sendChannelLink) policies.push(`قناة العروض عالواتساب: ${botSettings.channelUrl}`);
    parts.push('\n--- الإعدادات والسياسات الفعّالة حالياً ---\n' + policies.map(p => '- ' + p).join('\n'));

    const activeEx = botExamples.filter(e => e.enabled && e.customer && e.reply);
    if (activeEx.length) {
      parts.push('\n--- أمثلة حقيقية من طريقة ردي عالزباين (قلّد هذا الأسلوب حرفياً) ---\n' +
        activeEx.map((e, i) => `مثال ${i + 1}:\nالزبون: ${e.customer}\nردي: ${e.reply}`).join('\n\n'));
    }

    if (botFaqs.length) {
      parts.push('\n--- أسئلة وأجوبة معتمدة (FAQ) ---\n' +
        botFaqs.map((f, i) => `${i + 1}) س: ${f.question}\n   ج: ${f.answer}`).join('\n'));
    }

    if (botSettings.extraPrompt) parts.push(`\n--- ملاحظة إضافية اليوم ---\n${botSettings.extraPrompt}`);

    const alertReasons = [];
    if (botSettings.notifyOnDeposit) alertReasons.push('إرسال إيصال رعبون شام كاش أو طلب الاستلام بدون رعبون مع صورة هوية');
    if (botSettings.notifyOnWholesale) alertReasons.push('طلب جملة أو تجهيز صالة');
    if (botSettings.notifyOnDefect) alertReasons.push('عطل هاردوير أو مشكلة وصلة بعد الاستلام');
    if (botSettings.notifyOnComplaint) alertReasons.push('شكوى أو تأخير شحن أو زبون منزعج');
    if (botSettings.notifyOnNewOrder) alertReasons.push('اكتمال بيانات طلب شراء جديد أو طلب صور ألعاب قبل الشحن');
    if (alertReasons.length) {
      parts.push(`\n--- تنبيه صاحب المحل ---\nإذا صادفت أياً من الحالات (${alertReasons.join('، ')})، أضف في آخر ردك الرمز [NEEDS_HUMAN] ليصل تنبيه فوري لصاحب المحل.`);
    }

    return parts.join('\n');
  }

  function extractAiReply(data) {
    if (typeof data === 'string') return data;
    if (!data || typeof data !== 'object') return 'وصل رد فارغ من البوت.';
    return (
      data.reply || data.response || data.answer || data.text || data.message ||
      data.output || data.data?.reply || data.data?.text || JSON.stringify(data, null, 2)
    );
  }

  async function sendMobileAlert(title, body) {
    try {
      if (botSettings.notifyChannel === 'telegram' && botSettings.tgBotToken && botSettings.tgChatId) {
        await fetch(`https://api.telegram.org/bot${encodeURIComponent(botSettings.tgBotToken)}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: botSettings.tgChatId, text: `🚨 ${title}\n${body}` })
        });
      } else if (botSettings.notifyChannel === 'ntfy' && botSettings.ntfyTopicUrl) {
        await fetch(botSettings.ntfyTopicUrl, {
          method: 'POST',
          headers: { Title: title, Priority: 'urgent', Tags: 'rotating_light' },
          body
        });
      }
    } catch {}
  }

  function recordLocalLog(userMessage, botReply, source = 'المحاكي', needsHuman = false, serverLogged = false, aiLabel = '') {
    const cleanReply = String(botReply || '').replace(/\[NEEDS_HUMAN\]/g, '').trim();
    const item = {
      id: 'log_' + Date.now(),
      session_id: simSessionId,
      source: source === 'admin_simulator' ? 'المحاكي' : source,
      customer_name: source === 'admin_simulator' ? 'تجربة الأدمن' : 'زبون',
      user_message: userMessage,
      bot_reply: cleanReply,
      handover_triggered: needsHuman,
      needs_human: needsHuman,
      ai_label: aiLabel || (needsHuman ? 'تدخل يدوي' : 'رد AI'),
      acknowledged: false,
      created_at: new Date().toISOString(),
      _serverLogged: serverLogged
    };
    botLogs.unshift(item);
    if (botLogs.length > 250) botLogs = botLogs.slice(0, 250);
    save(STORAGE_BOT_LOGS, botLogs);
    if (needsHuman) {
      playAlertChime();
      if (!serverLogged) {
        sendMobileAlert('زبون بحاجة تدخلك - ملك البلايستيشن', `${item.source}: ${userMessage}`);
      }
    }
    return cleanReply;
  }

  async function askRealAiBot(userText) {
    if (!botSettings.enabled) return { text: 'البوت متوقف حالياً من لوحة التحكم.', handover: false, ms: 0 };
    if (pausedUsers[simSessionId]) return { text: 'البوت موقّف مؤقتاً عن هذه المحادثة — اضغط تشغيل البوت للزبون من سجل المحادثات.', handover: false, ms: 0 };

    const t0 = performance.now();
    const matchedKw = detectHandoverKeyword(userText);
    if (matchedKw) {
      const reply = `${botSettings.handoverMessage}\n[NEEDS_HUMAN]`;
      const clean = recordLocalLog(userText, reply, simSource, true);
      return { text: clean, handover: true, keyword: matchedKw, ms: Math.round(performance.now() - t0) };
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
        body: JSON.stringify({ message: userText, session_id: simSessionId, user_id: simSessionId, source: simSource })
      });
      const ms = Math.round(performance.now() - t0);
      const raw = await res.text();
      let parsed = raw;
      try { parsed = JSON.parse(raw); } catch {}
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          return { text: 'خطأ صلاحية (401/403): تأكد من مفتاح Legacy anon public أو تعطيل Verify JWT.', handover: false, ms };
        }
        return { text: `خطأ من الخادم (${res.status}): ${extractAiReply(parsed)}`, handover: false, ms };
      }
      const rawReply = extractAiReply(parsed);
      const flagged = rawReply.includes('[NEEDS_HUMAN]') || Boolean(parsed?.needs_human);
      const clean = recordLocalLog(userText, rawReply, simSource, flagged, Boolean(parsed?.logged), parsed?.ai_label || '');
      return {
        text: clean,
        handover: flagged,
        ms,
        productsSent: typeof parsed?.products_sent === 'number' ? parsed.products_sent : null,
        aiLabel: parsed?.ai_label || (flagged ? 'تدخل يدوي' : 'رد AI')
      };
    } catch {
      return { text: 'تعذر الاتصال بدالة smart-function. تحقق من الإنترنت وإعدادات CORS.', handover: false, ms: Math.round(performance.now() - t0) };
    }
  }

  function buildExportPayload() {
    return {
      updated_at: new Date().toISOString(),
      settings: botSettings,
      categories: botCats,
      compiled_system_prompt: buildFullCompiledPrompt(),
      few_shot_examples: botExamples.filter(e => e.enabled),
      faqs: botFaqs,
      products_count: botProducts.length,
      products: botProducts
    };
  }

  async function togglePauseCustomer(sessionId, customerName, source) {
    if (!sessionId) return;
    const isPaused = Boolean(pausedUsers[sessionId]);
    if (isPaused) delete pausedUsers[sessionId];
    else pausedUsers[sessionId] = { customer_name: customerName || 'زبون', source: source || '', paused_at: new Date().toISOString() };
    save(STORAGE_BOT_PAUSED, pausedUsers);

    if (sbConfig.url && sbConfig.key) {
      const base = sbConfig.url.replace(/\/+$/, '');
      const headers = { apikey: sbConfig.key, Authorization: `Bearer ${sbConfig.key}`, 'Content-Type': 'application/json' };
      try {
        if (isPaused) {
          await fetch(`${base}/rest/v1/ai_paused_users?session_id=eq.${encodeURIComponent(sessionId)}`, { method: 'DELETE', headers });
        } else {
          await fetch(`${base}/rest/v1/ai_paused_users`, {
            method: 'POST',
            headers: { ...headers, Prefer: 'resolution=merge-duplicates' },
            body: JSON.stringify([{ session_id: sessionId, customer_name: customerName || 'زبون', source: source || '', paused_at: new Date().toISOString() }])
          });
        }
      } catch {}
    }
    notify(isPaused ? 'تم إعادة تشغيل البوت لهذه المحادثة' : 'تم إيقاف البوت عن هذا الزبون — تقدر تحكي معه براحتك');
    renderBotSection();
  }

  async function pullFromSupabase(silent = false) {
    if (!sbConfig.url || !sbConfig.key) {
      if (!silent) notify('أدخل مفتاح Supabase Anon Key أولاً من إعدادات Supabase');
      return;
    }
    lastPullTs = Date.now();
    const base = sbConfig.url.replace(/\/+$/, '');
    const headers = { apikey: sbConfig.key, Authorization: `Bearer ${sbConfig.key}` };
    try {
      const [r1, r2, r3, r4, r5, r6] = await Promise.all([
        fetch(`${base}/rest/v1/ai_settings?select=*&limit=1`, { headers }).catch(() => null),
        fetch(`${base}/rest/v1/ai_products?select=*`, { headers }).catch(() => null),
        fetch(`${base}/rest/v1/ai_faqs?select=*`, { headers }).catch(() => null),
        fetch(`${base}/rest/v1/ai_chat_logs?select=*&order=created_at.desc&limit=120`, { headers }).catch(() => null),
        fetch(`${base}/rest/v1/ai_orders?select=*&order=created_at.desc&limit=80`, { headers }).catch(() => null),
        fetch(`${base}/rest/v1/ai_paused_users?select=*`, { headers }).catch(() => null)
      ]);
      const pulled = [];
      if (!silent && r1 && r1.ok) {
        const sData = await r1.json();
        if (Array.isArray(sData) && sData[0]) {
          const cfg = sData[0].config_json && typeof sData[0].config_json === 'object' ? sData[0].config_json : {};
          botSettings = { ...botSettings, ...cfg, enabled: sData[0].enabled ?? botSettings.enabled };
          save(STORAGE_BOT_SETTINGS, botSettings);
          if (Array.isArray(cfg.categories) && cfg.categories.length) { botCats = cfg.categories; save(STORAGE_BOT_CATS, botCats); }
          if (Array.isArray(cfg.examples) && cfg.examples.length) { botExamples = cfg.examples; save(STORAGE_BOT_EXAMPLES, botExamples); }
          pulled.push('الإعدادات');
        }
      }
      if (!silent && r2 && r2.ok) {
        const pData = await r2.json();
        if (Array.isArray(pData) && pData.length) { botProducts = pData; save(STORAGE_BOT_PRODUCTS, botProducts); pulled.push(`المنتجات (${pData.length})`); }
      }
      if (!silent && r3 && r3.ok) {
        const fData = await r3.json();
        if (Array.isArray(fData) && fData.length) { botFaqs = fData; save(STORAGE_BOT_FAQS, botFaqs); pulled.push('الـ FAQ'); }
      }
      if (r4 && r4.ok) {
        const lData = await r4.json();
        if (Array.isArray(lData) && lData.length) {
          // Drop temporary local _serverLogged items replaced by real DB rows
          const keptLocal = botLogs.filter(x => !(String(x.id).startsWith('log_') && x._serverLogged));
          const map = new Map(keptLocal.map(x => [String(x.id), x]));
          let newUrgent = 0;
          lData.forEach(x => {
            const id = String(x.id);
            map.set(id, { ...map.get(id), ...x });
            if ((x.needs_human || x.handover_triggered) && !x.acknowledged && !knownUrgentIds.has(id)) { knownUrgentIds.add(id); newUrgent++; }
          });
          botLogs = Array.from(map.values()).sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)).slice(0, 250);
          save(STORAGE_BOT_LOGS, botLogs);
          if (newUrgent > 0) { playAlertChime(); notify(`تنبيه: ${newUrgent} رسالة بحاجة تدخلك!`); }
          pulled.push('سجل المحادثات');
        }
      }
      if (r5 && r5.ok) {
        const oData = await r5.json();
        if (Array.isArray(oData) && oData.length) { botOrders = oData; save(STORAGE_BOT_ORDERS, botOrders); pulled.push('الطلبات'); }
      }
      if (r6 && r6.ok) {
        const uData = await r6.json();
        if (Array.isArray(uData)) {
          pausedUsers = {};
          uData.forEach(u => { if (u.session_id) pausedUsers[u.session_id] = u; });
          save(STORAGE_BOT_PAUSED, pausedUsers);
        }
      }
      if (!silent) notify(pulled.length ? `تم الجلب: ${pulled.join('، ')}` : 'لم يتم العثور على بيانات أو المفتاح غير صالح');
      if (document.getElementById('tabBot') && !document.getElementById('tabBot').classList.contains('hidden')) renderBotSection();
      else updateBotBadge();
    } catch {
      if (!silent) notify('تعذر الجلب من Supabase — تأكد من Anon Key وصلاحيات الجداول');
    }
  }

  async function syncToSupabase() {
    if (!sbConfig.url || !sbConfig.key) { notify('أدخل مفتاح Supabase Anon Key أولاً من إعدادات Supabase'); return; }
    const base = sbConfig.url.replace(/\/+$/, '');
    const headers = { apikey: sbConfig.key, Authorization: `Bearer ${sbConfig.key}`, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates' };
    const compiledPrompt = buildFullCompiledPrompt();
    const configBlob = { ...botSettings, categories: botCats, examples: botExamples };
    const settingsPayload = {
      id: 1, enabled: botSettings.enabled, storeName: botSettings.storeName, address: botSettings.address,
      hours: botSettings.hours, whatsapp: botSettings.whatsapp,
      promoText: botSettings.sendChannelLink ? botSettings.channelUrl : '',
      extraPrompt: compiledPrompt, updated_at: new Date().toISOString()
    };
    try {
      let r1 = await fetch(`${base}/rest/v1/ai_settings`, { method: 'POST', headers, body: JSON.stringify([{ ...settingsPayload, config_json: configBlob }]) });
      if (!r1.ok) r1 = await fetch(`${base}/rest/v1/ai_settings`, { method: 'POST', headers, body: JSON.stringify([settingsPayload]) });

      const cleanProducts = botProducts.map(p => ({
        id: p.id, name: p.name, category: p.category,
        price: Number(p.price) || 0, stock: p.stock || 'available', note: p.note || ''
      }));
      const r2 = await fetch(`${base}/rest/v1/ai_products`, {
        method: 'POST', headers, body: JSON.stringify(cleanProducts)
      });

      let faqSynced = false;
      if (botFaqs.length) {
        const r3 = await fetch(`${base}/rest/v1/ai_faqs`, { method: 'POST', headers, body: JSON.stringify(botFaqs.map(f => ({ ...f, updated_at: new Date().toISOString() }))) }).catch(() => null);
        if (r3 && r3.ok) faqSynced = true;
      }

      if (!r1.ok || !r2.ok) {
        const errTxt = !r1.ok ? await r1.text() : await r2.text();
        notify(`خطأ مزامنة (${!r1.ok ? r1.status : r2.status}): ${errTxt.slice(0, 120)}`);
        return;
      }
      // Flush smart-function in-memory cache immediately
      const fnUrl = (sbConfig.functionUrl || DEFAULT_SB_CONFIG.functionUrl).trim();
      fetch(fnUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: sbConfig.key, Authorization: `Bearer ${sbConfig.key}` },
        body: JSON.stringify({ action: 'clear_cache' })
      }).catch(() => {});

      notify(faqSynced
        ? `تمت مزامنة ${cleanProducts.length} منتج + البرومت + الأمثلة + الـ FAQ مع Supabase وتحديث كاش البوت!`
        : `تمت مزامنة ${cleanProducts.length} منتج + البرومت + الأمثلة مع Supabase! (نفّذ كود SQL لمزامنة ai_faqs)`
      );
    } catch {
      notify('تعذرت المزامنة — تأكد من الإنترنت و Anon Key وصلاحيات RLS في Supabase');
    }
  }

  function startOrStopAutoRefresh() {
    if (logAutoTimer) { clearInterval(logAutoTimer); logAutoTimer = null; }
    if (botSettings.logsAutoRefresh) logAutoTimer = setInterval(() => pullFromSupabase(true), 8000);
  }

  function renderBotSection() {
    const root = document.getElementById('tabBot');
    if (!root) return;
    const activeCount = botProducts.filter(p => p.stock !== 'out').length;
    const newOrdersCount = botOrders.filter(o => o.status === 'new').length;
    const urgentLogs = botLogs.filter(l => (l.needs_human || l.handover_triggered) && !l.acknowledged);
    updateBotBadge();

    const urgentBanner = urgentLogs.length > 0 ? `
      <div class="bg-red-500/15 border border-red-500/45 rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex items-center gap-2 text-red-200 font-extrabold">
          <i data-lucide="bell-ring" class="w-4 h-4 text-red-400 animate-pulse"></i>
          <span>عندك ${urgentLogs.length} محادثة بحاجة تدخلك الآن (آخرها: ${escHtml(urgentLogs[0].source || 'AI')} — "${escHtml((urgentLogs[0].user_message || '').slice(0, 60))}")</span>
        </div>
        <div class="flex items-center gap-2">
          <button id="goUrgentLogsBtn" type="button" class="px-3 py-1 rounded bg-red-500 text-white font-extrabold">فتح السجل</button>
          <button id="ackAllUrgentBtn" type="button" class="px-3 py-1 rounded bg-white/10 text-white font-bold">تم الاستلام</button>
        </div>
      </div>
    ` : '';

    root.innerHTML = `
      ${urgentBanner}
      <div class="grid grid-cols-2 sm:grid-cols-6 gap-2.5">
        <div class="col-span-2 sm:col-span-1 bg-[#121824] border ${botSettings.enabled ? 'border-emerald-500/35' : 'border-red-500/35'} rounded-lg px-3 py-2.5 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <span class="block text-[10px] font-bold text-slate-400">حالة البوت</span>
            <span class="text-xs font-black ${botSettings.enabled ? 'text-emerald-400' : 'text-red-400'}">${botSettings.enabled ? 'شغّال' : 'متوقف'}</span>
          </div>
          <button id="botToggleMaster" type="button" class="px-2.5 py-1 rounded-md text-[11px] font-extrabold ${botSettings.enabled ? 'bg-red-500/15 text-red-400 border border-red-500/30' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/35'}">${botSettings.enabled ? 'إيقاف' : 'تشغيل'}</button>
        </div>
        <div class="bg-[#121824] border border-white/10 rounded-lg px-3 py-2.5 flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400">المنتجات</span>
          <span class="text-base font-black text-white tabular-nums">${activeCount}/${botProducts.length}</span>
        </div>
        <div class="bg-[#121824] border border-white/10 rounded-lg px-3 py-2.5 flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400">أمثلة شات</span>
          <span class="text-base font-black text-[#FFD600] tabular-nums">${botExamples.filter(e => e.enabled).length}</span>
        </div>
        <div class="bg-[#121824] border border-white/10 rounded-lg px-3 py-2.5 flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400">قواعد FAQ</span>
          <span class="text-base font-black text-[#38BDF8] tabular-nums">${botFaqs.length}</span>
        </div>
        <div class="bg-[#121824] border border-white/10 rounded-lg px-3 py-2.5 flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400">الأقسام</span>
          <span class="text-base font-black text-emerald-400 tabular-nums">${botCats.length}</span>
        </div>
        <div class="col-span-2 sm:col-span-1 bg-[#121824] border border-white/10 rounded-lg px-2 py-2 flex items-center justify-between gap-1">
          <button id="botPullSbBtn" type="button" class="flex-1 py-1.5 px-2 rounded-md bg-[#182030] hover:bg-[#1E283B] border border-white/10 text-slate-200 text-[11px] font-extrabold">جلب</button>
          <button id="botSyncSbBtn" type="button" class="flex-1 py-1.5 px-2 rounded-md bg-[#008FE5] hover:bg-[#006DB3] text-white text-[11px] font-extrabold">مزامنة</button>
          <button id="botExportJsonBtn" type="button" class="py-1.5 px-2 rounded-md bg-[#182030] hover:bg-[#1E283B] border border-white/10 text-[#FFD600] text-[11px] font-extrabold" title="تصدير JSON"><i data-lucide="download" class="w-3.5 h-3.5"></i></button>
        </div>
      </div>

      <div class="bg-[#121824] border border-white/10 rounded-lg p-2 flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5">
          <button type="button" data-botsub="control" class="bot-sub-btn px-3 py-1.5 rounded-md text-xs font-extrabold ${subTab === 'control' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10'}">التحكم الكامل والمحاكي</button>
          <button type="button" data-botsub="examples" class="bot-sub-btn px-3 py-1.5 rounded-md text-xs font-extrabold ${subTab === 'examples' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10'}">أمثلة ردودي (${botExamples.length})</button>
          <button type="button" data-botsub="faqs" class="bot-sub-btn px-3 py-1.5 rounded-md text-xs font-extrabold ${subTab === 'faqs' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10'}">تعليم البوت FAQ (${botFaqs.length})</button>
          <button type="button" data-botsub="products" class="bot-sub-btn px-3 py-1.5 rounded-md text-xs font-extrabold ${subTab === 'products' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10'}">الأقسام والمنتجات (${botProducts.length})</button>
          <button type="button" data-botsub="logs" class="bot-sub-btn px-3 py-1.5 rounded-md text-xs font-extrabold ${subTab === 'logs' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10'}">المحادثات (${botLogs.length})${urgentLogs.length ? ` • 🔴${urgentLogs.length}` : ''}</button>
          <button type="button" data-botsub="orders" class="bot-sub-btn px-3 py-1.5 rounded-md text-xs font-extrabold ${subTab === 'orders' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10'}">طلبات البوت (${newOrdersCount}/${botOrders.length})</button>
        </div>
        <button id="botCopyJsonBtn" type="button" class="px-3 py-1.5 rounded-md bg-[#0B0F17] border border-white/10 text-[11px] font-bold text-slate-300 flex items-center gap-1.5"><i data-lucide="copy" class="w-3.5 h-3.5"></i><span>نسخ JSON</span></button>
      </div>
      <div id="botSubBody"></div>
    `;

    const subBody = document.getElementById('botSubBody');
    if (subTab === 'control') renderControlSubTab(subBody);
    else if (subTab === 'examples') renderExamplesSubTab(subBody);
    else if (subTab === 'faqs') renderFaqsSubTab(subBody);
    else if (subTab === 'products') renderProductsSubTab(subBody);
    else if (subTab === 'logs') renderLogsSubTab(subBody);
    else renderOrdersSubTab(subBody);

    bindTopEvents();
    if (window.lucide) window.lucide.createIcons();
  }

  function renderControlSubTab(container) {
    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <form id="botSettingsForm" class="lg:col-span-7 space-y-4 text-xs">
          <div class="bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3">
            <h3 class="text-sm font-extrabold text-[#FFD600]">1) معلومات المحل، الصرف اليومي، وبيانات الجملة</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label class="block font-bold text-slate-300 mb-1">اسم المركز</label><input id="bsName" type="text" value="${escHtml(botSettings.storeName)}" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold" /></div>
              <div><label class="block font-bold text-slate-300 mb-1">واتساب المركز</label><input id="bsWa" type="text" dir="ltr" value="${escHtml(botSettings.whatsapp)}" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold tabular-nums" /></div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label class="block font-bold text-slate-300 mb-1">العنوان</label><input id="bsAddress" type="text" value="${escHtml(botSettings.address)}" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white" /></div>
              <div><label class="block font-bold text-slate-300 mb-1">أوقات الدوام</label><input id="bsHours" type="text" value="${escHtml(botSettings.hours)}" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white" /></div>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div><label class="block text-[10px] font-bold text-slate-400 mb-1">صرف اليوم (جديد / $)</label><input id="bsRateNew" type="number" step="0.5" value="${escHtml(botSettings.exchangeRateNew)}" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-[#FFD600] font-black tabular-nums" /></div>
              <div><label class="block text-[10px] font-bold text-slate-400 mb-1">صرف اليوم (قديم / $)</label><input id="bsRateOld" type="number" step="100" value="${escHtml(botSettings.exchangeRateOld)}" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold tabular-nums" /></div>
              <div><label class="block text-[10px] font-bold text-slate-400 mb-1">إصدار تعديلة PS4</label><input id="bsJbVer" type="text" dir="ltr" value="${escHtml(botSettings.jailbreakVersion)}" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-[#38BDF8] font-bold tabular-nums" /></div>
              <div><label class="block text-[10px] font-bold text-slate-400 mb-1">رقم الجملة</label><input id="bsWholesalePhone" type="text" dir="ltr" value="${escHtml(botSettings.wholesalePhone)}" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold tabular-nums" /></div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div><label class="block text-[10px] font-bold text-slate-400 mb-1">اسم المرجع للجملة</label><input id="bsWholesaleRef" type="text" value="${escHtml(botSettings.wholesaleRef)}" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white" /></div>
              <div>
                <label class="block text-[10px] font-bold text-slate-400 mb-1">وضع عمل البوت</label>
                <select id="bsScheduleMode" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold">
                  <option value="24h" ${botSettings.scheduleMode === '24h' ? 'selected' : ''}>شغّال 24 ساعة</option>
                  <option value="after_hours" ${botSettings.scheduleMode === 'after_hours' ? 'selected' : ''}>خارج أوقات الدوام فقط</option>
                  <option value="manual" ${botSettings.scheduleMode === 'manual' ? 'selected' : ''}>يدوي (عند التشغيل فقط)</option>
                </select>
              </div>
            </div>
          </div>

          <div class="bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3">
            <h3 class="text-sm font-extrabold text-emerald-400">2) مفاتيح التحكم الكامل بالسياسات (تشغيل / إيقاف)</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <label class="flex items-center justify-between bg-[#0B0F17] border border-white/10 rounded px-3 py-2 cursor-pointer"><span class="font-bold text-slate-200">السماح بإعطاء الأسعار</span><input id="tgAllowPrices" type="checkbox" ${botSettings.allowPrices ? 'checked' : ''} class="accent-emerald-500 w-4 h-4" /></label>
              <label class="flex items-center justify-between bg-[#0B0F17] border border-white/10 rounded px-3 py-2 cursor-pointer"><span class="font-bold text-slate-200">حساب السعر بالسوري تلقائياً</span><input id="tgShowSyp" type="checkbox" ${botSettings.showSypPrices ? 'checked' : ''} class="accent-emerald-500 w-4 h-4" /></label>
              <label class="flex items-center justify-between bg-[#0B0F17] border border-white/10 rounded px-3 py-2 cursor-pointer"><span class="font-bold text-slate-200">منع التحويل الفوري للواتساب</span><input id="tgPreventWa" type="checkbox" ${botSettings.preventEarlyWaRedirect ? 'checked' : ''} class="accent-emerald-500 w-4 h-4" /></label>
              <label class="flex items-center justify-between bg-[#0B0F17] border border-white/10 rounded px-3 py-2 cursor-pointer"><span class="font-bold text-slate-200">شرط الرعبون قبل التجهيز/الشحن</span><input id="tgDeposit" type="checkbox" ${botSettings.requireDeposit ? 'checked' : ''} class="accent-emerald-500 w-4 h-4" /></label>
              <label class="flex items-center justify-between bg-[#0B0F17] border border-white/10 rounded px-3 py-2 cursor-pointer"><span class="font-bold text-slate-200">الباقي ضد الدفع (COD) بالشحن</span><input id="tgCod" type="checkbox" ${botSettings.codEnabled ? 'checked' : ''} class="accent-emerald-500 w-4 h-4" /></label>
              <label class="flex items-center justify-between bg-[#0B0F17] border border-white/10 rounded px-3 py-2 cursor-pointer"><span class="font-bold text-slate-200">إرسال رقم الجملة للصالات</span><input id="tgWholesale" type="checkbox" ${botSettings.enableWholesaleRef ? 'checked' : ''} class="accent-emerald-500 w-4 h-4" /></label>
              <label class="flex items-center justify-between bg-[#0B0F17] border border-white/10 rounded px-3 py-2 cursor-pointer"><span class="font-bold text-slate-200">إرسال رابط المتجر الشامل</span><input id="tgStoreUrl" type="checkbox" ${botSettings.sendStoreLink ? 'checked' : ''} class="accent-emerald-500 w-4 h-4" /></label>
              <label class="flex items-center justify-between bg-[#0B0F17] border border-white/10 rounded px-3 py-2 cursor-pointer"><span class="font-bold text-slate-200">إرسال رابط مكتبة الألعاب</span><input id="tgGamesUrl" type="checkbox" ${botSettings.sendGamesLink ? 'checked' : ''} class="accent-emerald-500 w-4 h-4" /></label>
              <label class="flex items-center justify-between bg-[#0B0F17] border border-white/10 rounded px-3 py-2 cursor-pointer"><span class="font-bold text-slate-200">إرسال قناة عروض واتساب</span><input id="tgChannelUrl" type="checkbox" ${botSettings.sendChannelLink ? 'checked' : ''} class="accent-emerald-500 w-4 h-4" /></label>
              <label class="flex items-center justify-between bg-[#0B0F17] border border-white/10 rounded px-3 py-2 cursor-pointer"><span class="font-bold text-slate-200">تحويل طارئ بالكلمات المحفّزة</span><input id="bsHandoverOn" type="checkbox" ${botSettings.handoverEnabled ? 'checked' : ''} class="accent-[#FFD600] w-4 h-4" /></label>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              <div><label class="block text-[10px] font-bold text-slate-400 mb-1">مبلغ الرعبون ($)</label><input id="bsDepAmt" type="number" value="${escHtml(botSettings.depositAmount)}" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-[#FFD600] font-bold tabular-nums" /></div>
              <div><label class="block text-[10px] font-bold text-slate-400 mb-1">طريقة دفع الرعبون</label><input id="bsDepMethod" type="text" value="${escHtml(botSettings.depositMethod)}" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white" /></div>
              <div><label class="block text-[10px] font-bold text-slate-400 mb-1">ملاحظة الباقي بالشحن</label><input id="bsDepNote" type="text" value="${escHtml(botSettings.depositNote)}" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white" /></div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input id="bsStoreUrl" type="url" dir="ltr" value="${escHtml(botSettings.storeUrl)}" placeholder="رابط المتجر" class="px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white text-[11px]" />
              <input id="bsGamesUrl" type="url" dir="ltr" value="${escHtml(botSettings.gamesLibraryUrl)}" placeholder="رابط الألعاب" class="px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white text-[11px]" />
              <input id="bsChannelUrl" type="url" dir="ltr" value="${escHtml(botSettings.channelUrl)}" placeholder="رابط القناة" class="px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white text-[11px]" />
            </div>
          </div>

          <div class="bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-extrabold text-[#38BDF8]">3) الشخصية، اللهجة، والـ System Prompt</h3>
              <button type="button" id="resetOriginalPromptBtn" class="px-2.5 py-1 rounded bg-[#0B0F17] border border-white/10 text-[10px] font-bold text-[#FFD600] hover:bg-white/5">استعادة البرومت المعتمد v8</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label class="block text-[10px] font-bold text-slate-400 mb-1">طول الرد</label>
                <select id="bsReplyLen" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold">
                  <option value="short" ${botSettings.replyLength === 'short' ? 'selected' : ''}>قصير جداً (سطر–سطرين متل الواتساب)</option>
                  <option value="medium" ${botSettings.replyLength === 'medium' ? 'selected' : ''}>متوسط (2–4 أسطر)</option>
                  <option value="detailed" ${botSettings.replyLength === 'detailed' ? 'selected' : ''}>مفصّل عند الحاجة</option>
                </select>
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-400 mb-1">درجة الالتزام بالنص والأسعار</label>
                <select id="bsStrictness" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold">
                  <option value="strict" ${botSettings.strictness === 'strict' ? 'selected' : ''}>صارم (يلتزم حرفياً)</option>
                  <option value="flexible" ${botSettings.strictness === 'flexible' ? 'selected' : ''}>مرن</option>
                </select>
              </div>
            </div>
            <div><label class="block text-[10px] font-bold text-slate-400 mb-1">كلماتك الطبيعية المفضلة</label><input id="bsFavPhrases" type="text" value="${escHtml(botSettings.favoritePhrases)}" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-emerald-300 text-[11px]" /></div>
            <div><label class="block text-[10px] font-bold text-slate-400 mb-1">كلمات ممنوعة (أسلوب روبوتات أو عصبية)</label><input id="bsBanPhrases" type="text" value="${escHtml(botSettings.bannedPhrases)}" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-red-300 text-[11px]" /></div>
            <textarea id="bsSystemPrompt" rows="9" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white leading-relaxed">${escHtml(botSettings.systemPrompt)}</textarea>
            <div class="flex flex-wrap gap-2">
              <input id="bsPrompt" type="text" value="${escHtml(botSettings.extraPrompt)}" placeholder="ملاحظة إضافية لليوم..." class="flex-1 min-w-[200px] px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white" />
              <button id="copyCompiledPromptBtn" type="button" class="px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-[11px] font-bold text-slate-200 hover:bg-white/5">نسخ البرومت المجمّع</button>
            </div>
          </div>

          <details class="bg-[#121824] border border-white/10 rounded-lg p-3.5" open>
            <summary class="cursor-pointer font-extrabold text-[#FFD600]">4) سرعة المحرك + إشعارات ورنين الموبايل (تلغرام / ntfy)</summary>
            <div class="space-y-3 mt-3">
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div class="col-span-2">
                  <label class="block text-[10px] font-bold text-slate-400 mb-1">موديل الـ AI</label>
                  <select id="bsAiModel" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold">
                    <option value="gemini-3.5-flash-lite" ${botSettings.aiModel === 'gemini-3.5-flash-lite' ? 'selected' : ''}>gemini-3.5-flash-lite (الأسرع والمعتمد)</option>
                    <option value="gemini-3.5-flash" ${botSettings.aiModel === 'gemini-3.5-flash' ? 'selected' : ''}>gemini-3.5-flash (متوازن)</option>
                    <option value="gemini-2.5-flash-lite" ${botSettings.aiModel === 'gemini-2.5-flash-lite' ? 'selected' : ''}>gemini-2.5-flash-lite (احتياطي)</option>
                    <option value="gemini-2.0-flash" ${botSettings.aiModel === 'gemini-2.0-flash' ? 'selected' : ''}>gemini-2.0-flash (احتياطي)</option>
                  </select>
                </div>
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1">طول التوكنز</label><input id="bsMaxTokens" type="number" min="80" max="600" value="${escHtml(botSettings.maxOutputTokens)}" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white tabular-nums" /></div>
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1">ذاكرة الرسائل</label><input id="bsHistoryLim" type="number" min="2" max="20" value="${escHtml(botSettings.historyLimit)}" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white tabular-nums" /></div>
              </div>
              <label class="inline-flex items-center gap-2 cursor-pointer"><input id="bsDisableThink" type="checkbox" ${botSettings.disableThinking ? 'checked' : ''} class="accent-emerald-500 w-4 h-4" /><span class="text-[11px] font-bold text-slate-300">إيقاف وضع التفكير (thinkingBudget: 0) لتسريع الرد</span></label>
              <div class="border-t border-white/10 pt-3 space-y-2.5">
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <select id="bsNotifyChan" class="px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold">
                    <option value="none" ${botSettings.notifyChannel === 'none' ? 'selected' : ''}>لوحة الأدمن فقط</option>
                    <option value="telegram" ${botSettings.notifyChannel === 'telegram' ? 'selected' : ''}>Telegram Bot</option>
                    <option value="ntfy" ${botSettings.notifyChannel === 'ntfy' ? 'selected' : ''}>ntfy (رنة مكالمة)</option>
                  </select>
                  <input id="bsTgToken" type="password" dir="ltr" value="${escHtml(botSettings.tgBotToken)}" placeholder="Telegram Bot Token" class="px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white text-[11px]" />
                  <input id="bsTgChatId" type="text" dir="ltr" value="${escHtml(botSettings.tgChatId)}" placeholder="Telegram Chat ID" class="px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white text-[11px]" />
                </div>
                <input id="bsNtfyUrl" type="url" dir="ltr" value="${escHtml(botSettings.ntfyTopicUrl)}" placeholder="https://ntfy.sh/kop-alerts-xxxx (في حال اخترت ntfy)" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white text-[11px]" />
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1">كلمات التحويل الطارئ</label><input id="bsHandoverKws" type="text" value="${escHtml(botSettings.handoverKeywords)}" class="w-full px-2.5 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-white text-[11px]" /></div>
                <div class="flex flex-wrap gap-3 text-[11px]">
                  <label class="inline-flex items-center gap-1 cursor-pointer"><input id="ntDeposit" type="checkbox" ${botSettings.notifyOnDeposit ? 'checked' : ''} class="accent-[#FFD600]" /><span>رعبون/استثناء</span></label>
                  <label class="inline-flex items-center gap-1 cursor-pointer"><input id="ntWholesale" type="checkbox" ${botSettings.notifyOnWholesale ? 'checked' : ''} class="accent-[#FFD600]" /><span>جملة/صالة</span></label>
                  <label class="inline-flex items-center gap-1 cursor-pointer"><input id="ntDefect" type="checkbox" ${botSettings.notifyOnDefect ? 'checked' : ''} class="accent-[#FFD600]" /><span>عطل/وصلة</span></label>
                  <label class="inline-flex items-center gap-1 cursor-pointer"><input id="ntComplaint" type="checkbox" ${botSettings.notifyOnComplaint ? 'checked' : ''} class="accent-[#FFD600]" /><span>شكوى/تأخير</span></label>
                  <label class="inline-flex items-center gap-1 cursor-pointer"><input id="ntOrder" type="checkbox" ${botSettings.notifyOnNewOrder ? 'checked' : ''} class="accent-[#FFD600]" /><span>طلب جديد</span></label>
                </div>
              </div>
            </div>
          </details>

          <details class="bg-[#121824] border border-white/10 rounded-lg p-3.5">
            <summary class="cursor-pointer font-extrabold text-emerald-400">5) إعدادات الربط مع Supabase و smart-function</summary>
            <div class="space-y-2.5 mt-3">
              <input id="sbFnInput" type="url" dir="ltr" value="${escHtml(sbConfig.functionUrl)}" placeholder="Edge Function URL" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white text-xs" />
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input id="sbUrlInput" type="url" dir="ltr" value="${escHtml(sbConfig.url)}" placeholder="Supabase Project URL" class="px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white text-xs" />
                <input id="sbKeyInput" type="password" dir="ltr" value="${escHtml(sbConfig.key)}" placeholder="Legacy anon public key (eyJhbGci...)" class="px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white text-xs" />
              </div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10px] text-slate-400">ينشئ جداول settings, products, faqs, logs, orders, paused_users:</span>
                <button id="copySqlBtn" type="button" class="px-2.5 py-1 rounded bg-[#0B0F17] border border-white/15 text-[10px] font-bold text-[#FFD600] hover:bg-white/5">نسخ كود SQL الكامل</button>
              </div>
            </div>
          </details>

          <button type="submit" class="w-full py-3 rounded-md bg-[#FFD600] hover:bg-yellow-300 text-[#0B0F17] font-extrabold text-xs">حفظ كل الإعدادات (واضغط "مزامنة" فوق لرفع الـ ${botProducts.length} منتج لـ Supabase)</button>
        </form>

        <div class="lg:col-span-5 bg-[#121824] border border-white/10 rounded-lg overflow-hidden flex flex-col h-[660px] sticky top-24">
          <div class="px-4 py-3 bg-[#0B0F17] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-xs font-extrabold text-white flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span><span>تجربة الـ AI الحقيقي (مع قياس السرعة)</span></h3>
              <p class="text-[10px] text-slate-400">اختبر رسائل الزبائن على إنستغرام أو واتساب</p>
            </div>
            <div class="flex items-center gap-1.5">
              <select id="simSrcSel" class="px-2 py-1 rounded bg-[#121824] border border-white/15 text-[10px] font-bold text-slate-200">
                <option value="admin_simulator" ${simSource === 'admin_simulator' ? 'selected' : ''}>المحاكي</option>
                <option value="Instagram AI" ${simSource === 'Instagram AI' ? 'selected' : ''}>Instagram AI</option>
                <option value="WhatsApp AI" ${simSource === 'WhatsApp AI' ? 'selected' : ''}>WhatsApp AI</option>
              </select>
              <button id="simResetBtn" type="button" class="text-[11px] font-bold text-slate-400 hover:text-white">جديد</button>
            </div>
          </div>
          <div id="simChatBox" class="flex-1 p-3 overflow-y-auto space-y-2.5 text-xs">
            ${simMessages.map(m => `
              <div class="flex flex-col ${m.from === 'user' ? 'items-start' : 'items-end'}">
                ${m.handover ? `<span class="text-[10px] font-extrabold text-red-400 mb-1">🚨 تنبيه تدخل المالك (${escHtml(m.keyword || 'NEEDS_HUMAN')})</span>` : ''}
                <div class="max-w-[88%] px-3 py-2 whitespace-pre-line leading-relaxed ${m.from === 'user' ? 'bot-bubble-user font-bold' : 'bot-bubble-ai'}">${escHtml(m.text)}</div>
                ${m.ms ? `<span class="text-[9px] text-slate-500 mt-0.5 tabular-nums">${(m.ms / 1000).toFixed(2)} ثانية${m.productsSent !== null && m.productsSent !== undefined ? ` • ${m.productsSent} منتج` : ''}${m.aiLabel ? ` • ${escHtml(m.aiLabel)}` : ''}</span>` : ''}
              </div>
            `).join('')}
            ${simLoading ? `<div class="flex justify-end"><div class="px-3 py-2 bot-bubble-ai text-slate-400 italic">جاري الرد...</div></div>` : ''}
          </div>
          <form id="simForm" class="p-2.5 bg-[#0B0F17] border-t border-white/10 flex gap-2">
            <input id="simInput" type="text" required ${simLoading ? 'disabled' : ''} placeholder="جرّب: قديه سعر HP M111W أو Xiaomi Vacuum 6 أو MetaQuest؟" class="flex-1 px-3 py-2 rounded-md bg-[#121824] border border-white/15 text-xs text-white focus:outline-none focus:border-[#008FE5] disabled:opacity-60" />
            <button type="submit" ${simLoading ? 'disabled' : ''} class="px-3.5 py-2 rounded-md bg-[#008FE5] hover:bg-[#006DB3] text-white text-xs font-extrabold disabled:opacity-60">إرسال</button>
          </form>
        </div>
      </div>
    `;

    const chatBox = document.getElementById('simChatBox');
    if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
    document.getElementById('simSrcSel')?.addEventListener('change', (e) => { simSource = e.target.value; });
    document.getElementById('resetOriginalPromptBtn')?.addEventListener('click', () => {
      document.getElementById('bsSystemPrompt').value = DEFAULT_SYSTEM_PROMPT;
      notify('تمت استعادة البرومت المعتمد v8 — اضغط حفظ الإعدادات ثم مزامنة');
    });
    document.getElementById('copyCompiledPromptBtn')?.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(buildFullCompiledPrompt()); notify('تم نسخ البرومت المجمّع'); } catch { notify('تعذر النسخ'); }
    });
    document.getElementById('copySqlBtn')?.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(SQL_MIGRATION); notify('تم نسخ كود SQL الكامل'); } catch { notify('تعذر النسخ'); }
    });
    document.getElementById('botSettingsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      botSettings = {
        ...botSettings,
        storeName: document.getElementById('bsName').value.trim(),
        whatsapp: document.getElementById('bsWa').value.trim(),
        address: document.getElementById('bsAddress').value.trim(),
        hours: document.getElementById('bsHours').value.trim(),
        exchangeRateNew: Number(document.getElementById('bsRateNew').value) || 0,
        exchangeRateOld: Number(document.getElementById('bsRateOld').value) || 0,
        jailbreakVersion: document.getElementById('bsJbVer').value.trim(),
        wholesalePhone: document.getElementById('bsWholesalePhone').value.trim(),
        wholesaleRef: document.getElementById('bsWholesaleRef').value.trim(),
        scheduleMode: document.getElementById('bsScheduleMode').value,
        allowPrices: document.getElementById('tgAllowPrices').checked,
        showSypPrices: document.getElementById('tgShowSyp').checked,
        preventEarlyWaRedirect: document.getElementById('tgPreventWa').checked,
        requireDeposit: document.getElementById('tgDeposit').checked,
        codEnabled: document.getElementById('tgCod').checked,
        enableWholesaleRef: document.getElementById('tgWholesale').checked,
        sendStoreLink: document.getElementById('tgStoreUrl').checked,
        sendGamesLink: document.getElementById('tgGamesUrl').checked,
        sendChannelLink: document.getElementById('tgChannelUrl').checked,
        handoverEnabled: document.getElementById('bsHandoverOn').checked,
        depositAmount: Number(document.getElementById('bsDepAmt').value) || 100,
        depositMethod: document.getElementById('bsDepMethod').value.trim(),
        depositNote: document.getElementById('bsDepNote').value.trim(),
        storeUrl: document.getElementById('bsStoreUrl').value.trim() || DEFAULT_STORE_URL,
        gamesLibraryUrl: document.getElementById('bsGamesUrl').value.trim() || DEFAULT_GAMES_URL,
        channelUrl: document.getElementById('bsChannelUrl').value.trim() || DEFAULT_CHANNEL_URL,
        replyLength: document.getElementById('bsReplyLen').value,
        strictness: document.getElementById('bsStrictness').value,
        favoritePhrases: document.getElementById('bsFavPhrases').value.trim(),
        bannedPhrases: document.getElementById('bsBanPhrases').value.trim(),
        systemPrompt: document.getElementById('bsSystemPrompt').value.trim(),
        extraPrompt: document.getElementById('bsPrompt').value.trim(),
        aiModel: document.getElementById('bsAiModel').value,
        maxOutputTokens: Number(document.getElementById('bsMaxTokens').value) || 180,
        historyLimit: Number(document.getElementById('bsHistoryLim').value) || 6,
        disableThinking: document.getElementById('bsDisableThink').checked,
        notifyChannel: document.getElementById('bsNotifyChan').value,
        tgBotToken: document.getElementById('bsTgToken').value.trim(),
        tgChatId: document.getElementById('bsTgChatId').value.trim(),
        ntfyTopicUrl: document.getElementById('bsNtfyUrl').value.trim(),
        handoverKeywords: document.getElementById('bsHandoverKws').value.trim(),
        notifyOnDeposit: document.getElementById('ntDeposit').checked,
        notifyOnWholesale: document.getElementById('ntWholesale').checked,
        notifyOnDefect: document.getElementById('ntDefect').checked,
        notifyOnComplaint: document.getElementById('ntComplaint').checked,
        notifyOnNewOrder: document.getElementById('ntOrder').checked
      };
      sbConfig = {
        url: document.getElementById('sbUrlInput').value.trim() || DEFAULT_SB_CONFIG.url,
        functionUrl: document.getElementById('sbFnInput').value.trim() || DEFAULT_SB_CONFIG.functionUrl,
        key: document.getElementById('sbKeyInput').value.trim()
      };
      save(STORAGE_BOT_SETTINGS, botSettings);
      save(STORAGE_BOT_SB, sbConfig);
      notify('تم حفظ الإعدادات — اضغط "مزامنة" لتحديث Supabase');
      renderBotSection();
    });
    document.getElementById('simForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (simLoading) return;
      const inp = document.getElementById('simInput');
      const txt = inp.value.trim();
      if (!txt) return;
      simMessages.push({ from: 'user', text: txt });
      inp.value = ''; simLoading = true; renderBotSection();
      const res = await askRealAiBot(txt);
      simMessages.push({ from: 'bot', text: res.text, handover: res.handover, keyword: res.keyword, ms: res.ms, productsSent: res.productsSent, aiLabel: res.aiLabel });
      simLoading = false; renderBotSection();
      document.getElementById('simInput')?.focus();
    });
    document.getElementById('simResetBtn').addEventListener('click', () => {
      simSessionId = 'admin_test_' + Date.now();
      simMessages = [{ from: 'bot', text: 'تم بدء محادثة جديدة مع الـ AI. ابعت أي رسالة للتجربة!' }];
      renderBotSection();
    });
  }

  function renderExamplesSubTab(container) {
    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <form id="exAddForm" class="lg:col-span-5 bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3 text-xs">
          <h3 class="text-sm font-extrabold text-[#FFD600]">+ إضافة مثال حقيقي من شاتك (Few-Shot)</h3>
          <p class="text-[11px] text-slate-400">كل ما تضيف ردودك الفعلية هون، الـ AI بيقلّد أسلوبك بشكل أدق.</p>
          <div><label class="block font-bold text-slate-300 mb-1">رسالة الزبون</label><textarea id="exCust" rows="2" required placeholder="مثال: قديه سعرا عالسوري؟" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white"></textarea></div>
          <div><label class="block font-bold text-slate-300 mb-1">ردّك الحقيقي (بلهجتك)</label><textarea id="exReply" rows="3" required placeholder="مثال: ايي اكيد اخي بناخد سوري حسب صرف اليوم..." class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white"></textarea></div>
          <button type="submit" class="w-full py-2.5 rounded-md bg-[#008FE5] hover:bg-[#006DB3] text-white font-extrabold">إضافة المثال</button>
        </form>
        <div class="lg:col-span-7 bg-[#121824] border border-white/10 rounded-lg p-4 space-y-2.5">
          <h3 class="text-sm font-extrabold text-white">أمثلة مأخوذة من محادثاتك والنشرات (${botExamples.filter(e => e.enabled).length} مفعّل)</h3>
          <div class="space-y-2.5 max-h-[560px] overflow-y-auto">
            ${botExamples.map(ex => `
              <div class="bg-[#0B0F17] border ${ex.enabled ? 'border-emerald-500/25' : 'border-white/10 opacity-60'} rounded-md p-3 space-y-1.5 text-xs">
                <div class="flex items-center justify-between gap-2">
                  <label class="inline-flex items-center gap-1.5 cursor-pointer font-bold text-slate-300"><input type="checkbox" data-extoggle="${escHtml(ex.id)}" class="ex-toggle-inp accent-emerald-500" ${ex.enabled ? 'checked' : ''} /><span>${ex.enabled ? 'مفعّل' : 'موقّف'}</span></label>
                  <button type="button" data-exdel="${escHtml(ex.id)}" class="ex-del-btn px-2 py-0.5 rounded bg-red-500/15 text-red-400 text-[11px] font-bold">حذف</button>
                </div>
                <p class="text-[#38BDF8] font-bold">الزبون: <span class="text-white font-normal">${escHtml(ex.customer)}</span></p>
                <p class="text-emerald-400 font-bold whitespace-pre-line">ردّي: <span class="text-slate-200 font-normal">${escHtml(ex.reply)}</span></p>
              </div>
            `).join('') || '<p class="text-center text-xs text-slate-400 py-8">لا توجد أمثلة بعد</p>'}
          </div>
        </div>
      </div>
    `;
    document.getElementById('exAddForm').addEventListener('submit', (e) => {
      e.preventDefault();
      botExamples.unshift({ id: 'ex_' + Date.now(), enabled: true, customer: document.getElementById('exCust').value.trim(), reply: document.getElementById('exReply').value.trim() });
      save(STORAGE_BOT_EXAMPLES, botExamples); notify('تمت إضافة المثال — اضغط "مزامنة"'); renderBotSection();
    });
    container.querySelectorAll('.ex-toggle-inp').forEach(ch => ch.addEventListener('change', () => {
      const it = botExamples.find(x => x.id === ch.dataset.extoggle);
      if (it) { it.enabled = ch.checked; save(STORAGE_BOT_EXAMPLES, botExamples); renderBotSection(); }
    }));
    container.querySelectorAll('.ex-del-btn').forEach(b => b.addEventListener('click', () => {
      botExamples = botExamples.filter(x => x.id !== b.dataset.exdel);
      save(STORAGE_BOT_EXAMPLES, botExamples); notify('تم حذف المثال'); renderBotSection();
    }));
  }

  function renderFaqsSubTab(container) {
    const cats = ['الكل', 'أسعار ودفع', 'تعديل وأجهزة', 'شحن وتوصيل', 'جملة وصالات', 'كفالة وصيانة', 'عام'];
    const filtered = botFaqs.filter(f => (faqCat === 'الكل' || f.category === faqCat) && (!faqSearch || (f.question || '').toLowerCase().includes(faqSearch.toLowerCase()) || (f.answer || '').toLowerCase().includes(faqSearch.toLowerCase())));
    const editingItem = editFaqId ? botFaqs.find(f => String(f.id) === String(editFaqId)) : null;

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <form id="botFaqForm" class="lg:col-span-5 bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3 text-xs">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-extrabold text-[#FFD600]">${editingItem ? 'تعديل سؤال وجواب' : '+ تعليم البوت سؤال وجواب جديد'}</h3>
            ${editingItem ? `<button id="cancelFaqEditBtn" type="button" class="text-[11px] font-bold text-slate-400">إلغاء</button>` : ''}
          </div>
          <select id="fqCat" class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold">${cats.slice(1).map(c => `<option value="${escHtml(c)}" ${(editingItem?.category || 'عام') === c ? 'selected' : ''}>${escHtml(c)}</option>`).join('')}</select>
          <input id="fqQ" type="text" required value="${escHtml(editingItem ? editingItem.question : prefillFaqQ)}" placeholder="سؤال الزبون المتكرر..." class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold" />
          <textarea id="fqA" rows="4" required placeholder="الجواب المعتمد بلهجتك..." class="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white leading-relaxed">${escHtml(editingItem ? editingItem.answer : '')}</textarea>
          <button type="submit" class="w-full py-2.5 rounded-md bg-[#008FE5] hover:bg-[#006DB3] text-white font-extrabold">${editingItem ? 'حفظ التعديل' : 'إضافة للـ FAQ'}</button>
        </form>
        <div class="lg:col-span-7 bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">${cats.map(c => `<button type="button" data-fqcat="${escHtml(c)}" class="fq-cat-btn px-2.5 py-1 rounded-md text-[11px] font-bold ${faqCat === c ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10'}">${escHtml(c)}</button>`).join('')}</div>
            <input id="fqSearch" type="text" value="${escHtml(faqSearch)}" placeholder="بحث..." class="px-3 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-xs text-white min-w-[150px]" />
          </div>
          <div class="space-y-2 max-h-[540px] overflow-y-auto">
            ${filtered.map(f => `
              <div class="bg-[#0B0F17] border border-white/10 rounded-md p-3 space-y-1 text-xs">
                <div class="flex items-start justify-between gap-2">
                  <div><span class="inline-block px-2 py-0.5 rounded bg-[#008FE5]/15 text-[#38BDF8] text-[10px] font-bold mb-1">${escHtml(f.category || 'عام')}</span><h4 class="font-extrabold text-white">${escHtml(f.question)}</h4></div>
                  <div class="flex items-center gap-1 shrink-0">
                    <button type="button" data-fqedit="${escHtml(f.id)}" class="fq-edit-btn px-2 py-1 rounded bg-white/5 text-slate-300 font-bold text-[11px]">تعديل</button>
                    <button type="button" data-fqdel="${escHtml(f.id)}" class="fq-del-btn px-2 py-1 rounded bg-red-500/15 text-red-400 font-bold text-[11px]">حذف</button>
                  </div>
                </div>
                <p class="text-slate-300 whitespace-pre-line">${escHtml(f.answer)}</p>
              </div>
            `).join('') || '<p class="text-center text-xs text-slate-400 py-8">لا توجد أسئلة مطابقة</p>'}
          </div>
        </div>
      </div>
    `;
    prefillFaqQ = '';
    document.getElementById('cancelFaqEditBtn')?.addEventListener('click', () => { editFaqId = ''; renderFaqsSubTab(container); });
    document.getElementById('botFaqForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const item = { id: editFaqId || ('faq_' + Date.now()), category: document.getElementById('fqCat').value, question: document.getElementById('fqQ').value.trim(), answer: document.getElementById('fqA').value.trim() };
      if (editFaqId) { const i = botFaqs.findIndex(x => String(x.id) === String(editFaqId)); if (i !== -1) botFaqs[i] = item; editFaqId = ''; }
      else botFaqs.unshift(item);
      save(STORAGE_BOT_FAQS, botFaqs); notify('تم الحفظ — اضغط "مزامنة"'); renderBotSection();
    });
    document.getElementById('fqSearch').addEventListener('input', (e) => { faqSearch = e.target.value; renderFaqsSubTab(container); });
    container.querySelectorAll('.fq-cat-btn').forEach(b => b.addEventListener('click', () => { faqCat = b.dataset.fqcat; renderFaqsSubTab(container); }));
    container.querySelectorAll('.fq-edit-btn').forEach(b => b.addEventListener('click', () => { editFaqId = b.dataset.fqedit; renderFaqsSubTab(container); }));
    container.querySelectorAll('.fq-del-btn').forEach(b => b.addEventListener('click', () => { botFaqs = botFaqs.filter(x => String(x.id) !== String(b.dataset.fqdel)); save(STORAGE_BOT_FAQS, botFaqs); notify('تم حذف السؤال'); renderBotSection(); }));
  }

  function renderProductsSubTab(container) {
    const cats = ['الكل', ...botCats];
    const catCounts = { 'الكل': botProducts.length };
    botProducts.forEach(p => { catCounts[p.category] = (catCounts[p.category] || 0) + 1; });

    const filtered = botProducts.filter(p => (prodCat === 'الكل' || p.category === prodCat) && (!prodSearch || (p.name || '').toLowerCase().includes(prodSearch.toLowerCase()) || (p.note || '').toLowerCase().includes(prodSearch.toLowerCase())));

    container.innerHTML = `
      <div class="space-y-4">
        <div class="bg-[#121824] border border-white/10 rounded-lg p-3.5 space-y-2.5 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="font-extrabold text-[#38BDF8]">إدارة أقسام المتجر (${botCats.length})</h3>
            <div class="flex flex-wrap items-center gap-2">
              <button id="restoreOfficialCatalogBtn" type="button" class="px-3 py-1 rounded bg-[#FFD600]/15 border border-[#FFD600]/35 text-[#FFD600] font-extrabold text-[11px] hover:bg-[#FFD600]/25">استعادة النشرات الرسمية (${DEFAULT_PRODUCTS.length} منتج)</button>
              <form id="addCatForm" class="flex gap-1.5">
                <input id="newCatInp" type="text" value="${escHtml(newCatName)}" placeholder="اسم قسم جديد..." class="px-2.5 py-1 rounded bg-[#0B0F17] border border-white/15 text-white text-[11px]" />
                <button type="submit" class="px-3 py-1 rounded bg-[#008FE5] text-white font-extrabold text-[11px]">+ قسم</button>
              </form>
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${botCats.map(c => `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0B0F17] border border-white/10 text-slate-200 text-[11px] font-bold"><span>${escHtml(c)}</span><span class="text-[10px] text-slate-500">(${catCounts[c] || 0})</span><button type="button" data-delcat="${escHtml(c)}" class="cat-del-btn text-red-400 font-black">×</button></span>`).join('')}
          </div>
        </div>
        <form id="botAddProdForm" class="bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3 text-xs">
          <h3 class="text-sm font-extrabold text-[#FFD600]">+ إضافة منتج لقاعدة بيانات البوت</h3>
          <div class="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
            <input id="bpName" type="text" required placeholder="اسم المنتج أو الكود..." class="sm:col-span-2 px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold" />
            <select id="bpCat" class="px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold">${botCats.map(c => `<option value="${escHtml(c)}">${escHtml(c)}</option>`).join('')}</select>
            <input id="bpPrice" type="number" step="0.5" min="0" required placeholder="السعر النهائي ($)" class="px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold tabular-nums" />
            <select id="bpStock" class="px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white font-bold">
              <option value="available">متوفر</option><option value="low">كمية محدودة</option><option value="out">نفذت / متوقف</option>
            </select>
          </div>
          <div class="flex flex-wrap gap-2.5">
            <input id="bpNote" type="text" placeholder="المواصفات / السعر العادي / سعر الجملة / الحالة..." class="flex-1 min-w-[200px] px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-white" />
            <button type="submit" class="px-5 py-2 rounded-md bg-[#008FE5] hover:bg-[#006DB3] text-white font-extrabold">إضافة المنتج</button>
          </div>
        </form>
        <div class="bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">${cats.map(c => `<button type="button" data-bpcat="${escHtml(c)}" class="bp-cat-btn px-2.5 py-1 rounded-md text-[11px] font-bold ${prodCat === c ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300 border border-white/10'}">${escHtml(c)} (${catCounts[c] || 0})</button>`).join('')}</div>
            <input id="bpSearch" type="text" value="${escHtml(prodSearch)}" placeholder="بحث بالاسم أو الكود أو المواصفات..." class="px-3 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-xs text-white min-w-[200px]" />
          </div>
          <div class="space-y-2 max-h-[640px] overflow-y-auto">
            ${filtered.map(p => `
              <div class="bg-[#0B0F17] border border-white/10 rounded-md p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div class="min-w-[200px] flex-1">
                  <div class="flex flex-wrap items-center gap-2"><span class="font-extrabold text-white">${escHtml(p.name)}</span><span class="px-2 py-0.5 rounded bg-white/5 text-[10px] font-bold text-slate-300">${escHtml(p.category || 'عام')}</span></div>
                  <p class="text-[11px] text-slate-400 mt-0.5">${escHtml(p.note || 'بدون ملاحظات')}</p>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <div class="flex items-center gap-1 bg-[#121824] border border-white/15 rounded-md px-2 py-1"><input type="number" step="0.5" value="${p.price}" data-bpprice="${escHtml(p.id)}" class="bp-price-inp w-16 bg-transparent text-center font-black text-[#FFD600] tabular-nums focus:outline-none" /><span class="text-slate-400 font-bold">$</span></div>
                  <select data-bpstock="${escHtml(p.id)}" class="bp-stock-sel px-2.5 py-1.5 rounded-md bg-[#121824] border border-white/15 text-xs font-bold ${p.stock === 'available' ? 'text-emerald-400' : p.stock === 'low' ? 'text-[#FFD600]' : 'text-red-400'}">
                    <option value="available" ${p.stock === 'available' ? 'selected' : ''}>متوفر</option>
                    <option value="low" ${p.stock === 'low' ? 'selected' : ''}>كمية محدودة</option>
                    <option value="out" ${p.stock === 'out' ? 'selected' : ''}>نفذت / متوقف</option>
                  </select>
                  <button type="button" data-bpdel="${escHtml(p.id)}" class="bp-del-btn px-2.5 py-1.5 rounded-md bg-red-500/15 text-red-400 font-bold">حذف</button>
                </div>
              </div>
            `).join('') || '<p class="text-center text-xs text-slate-400 py-6">لا توجد منتجات مطابقة</p>'}
          </div>
        </div>
      </div>
    `;

    document.getElementById('restoreOfficialCatalogBtn').addEventListener('click', () => {
      if (!confirm(`هل تريد استعادة القائمة الرسمية من النشرات (${DEFAULT_PRODUCTS.length} منتج) و${DEFAULT_CATEGORIES.length} قسم؟`)) return;
      botCats = [...DEFAULT_CATEGORIES];
      botProducts = DEFAULT_PRODUCTS.map(x => ({ ...x }));
      prodCat = 'الكل'; prodSearch = '';
      save(STORAGE_BOT_CATS, botCats); save(STORAGE_BOT_PRODUCTS, botProducts);
      notify(`تمت استعادة ${botProducts.length} منتج — اضغط "مزامنة" لتحديث Supabase`);
      renderBotSection();
    });
    document.getElementById('addCatForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('newCatInp').value.trim();
      if (val && !botCats.includes(val)) { botCats.push(val); save(STORAGE_BOT_CATS, botCats); newCatName = ''; notify('تمت إضافة القسم'); renderBotSection(); }
    });
    container.querySelectorAll('.cat-del-btn').forEach(b => b.addEventListener('click', () => {
      botCats = botCats.filter(c => c !== b.dataset.delcat);
      if (prodCat === b.dataset.delcat) prodCat = 'الكل';
      save(STORAGE_BOT_CATS, botCats); notify('تم حذف القسم'); renderBotSection();
    }));
    document.getElementById('botAddProdForm').addEventListener('submit', (e) => {
      e.preventDefault();
      botProducts.unshift({ id: 'p_' + Date.now(), name: document.getElementById('bpName').value.trim(), category: document.getElementById('bpCat').value, price: Number(document.getElementById('bpPrice').value) || 0, stock: document.getElementById('bpStock').value, note: document.getElementById('bpNote').value.trim() });
      save(STORAGE_BOT_PRODUCTS, botProducts); notify('تمت إضافة المنتج — اضغط "مزامنة"'); renderBotSection();
    });
    document.getElementById('bpSearch').addEventListener('input', (e) => { prodSearch = e.target.value; renderProductsSubTab(container); });
    container.querySelectorAll('.bp-cat-btn').forEach(b => b.addEventListener('click', () => { prodCat = b.dataset.bpcat; renderProductsSubTab(container); }));
    container.querySelectorAll('.bp-price-inp').forEach(inp => inp.addEventListener('change', () => {
      const it = botProducts.find(x => String(x.id) === String(inp.dataset.bpprice));
      if (it) { it.price = Number(inp.value) || 0; save(STORAGE_BOT_PRODUCTS, botProducts); notify('تم تحديث السعر'); }
    }));
    container.querySelectorAll('.bp-stock-sel').forEach(sel => sel.addEventListener('change', () => {
      const it = botProducts.find(x => String(x.id) === String(sel.dataset.bpstock));
      if (it) { it.stock = sel.value; save(STORAGE_BOT_PRODUCTS, botProducts); notify('تم تحديث التوفر'); renderBotSection(); }
    }));
    container.querySelectorAll('.bp-del-btn').forEach(btn => btn.addEventListener('click', () => {
      botProducts = botProducts.filter(x => String(x.id) !== String(btn.dataset.bpdel));
      save(STORAGE_BOT_PRODUCTS, botProducts); notify('تم حذف المنتج'); renderBotSection();
    }));
  }

  function sourceBadgeClass(src) {
    const s = String(src || '');
    if (s.includes('WhatsApp')) return 'bg-[#25D366]/15 text-[#4ADE80] border border-[#25D366]/30';
    if (s.includes('Instagram')) return 'bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-500/30';
    if (s.includes('Facebook')) return 'bg-blue-500/15 text-blue-300 border border-blue-500/30';
    return 'bg-white/5 text-slate-300 border border-white/10';
  }

  async function acknowledgeSession(sessionId = '') {
    botLogs.forEach(l => {
      if ((l.needs_human || l.handover_triggered) && (!sessionId || String(l.session_id || '') === String(sessionId))) {
        l.acknowledged = true;
      }
    });
    save(STORAGE_BOT_LOGS, botLogs);
    if (sbConfig.url && sbConfig.key) {
      const base = sbConfig.url.replace(/\/+$/, '');
      const filter = sessionId
        ? `session_id=eq.${encodeURIComponent(sessionId)}&needs_human=eq.true`
        : 'needs_human=eq.true&acknowledged=eq.false';
      fetch(`${base}/rest/v1/ai_chat_logs?${filter}`, {
        method: 'PATCH',
        headers: { apikey: sbConfig.key, Authorization: `Bearer ${sbConfig.key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ acknowledged: true })
      }).catch(() => {});
    }
  }

  function renderLogsSubTab(container) {
    const sources = ['الكل', 'WhatsApp AI', 'Instagram AI', 'Facebook AI', 'المحاكي', 'بحاجة تدخلك'];
    const counts = { 'الكل': botLogs.length, 'WhatsApp AI': 0, 'Instagram AI': 0, 'Facebook AI': 0, 'المحاكي': 0, 'بحاجة تدخلك': 0 };
    botLogs.forEach(l => {
      const s = l.source || '';
      if (counts[s] !== undefined) counts[s]++;
      if (l.needs_human || l.handover_triggered) counts['بحاجة تدخلك']++;
    });

    const filtered = botLogs.filter(l => {
      if (logSourceFilter === 'بحاجة تدخلك' && !(l.needs_human || l.handover_triggered)) return false;
      else if (logSourceFilter !== 'الكل' && logSourceFilter !== 'بحاجة تدخلك' && l.source !== logSourceFilter) return false;
      const q = logSearch.trim().toLowerCase();
      return !q || (l.user_message || '').toLowerCase().includes(q) || (l.bot_reply || '').toLowerCase().includes(q) || (l.customer_name || '').toLowerCase().includes(q) || String(l.session_id || '').toLowerCase().includes(q);
    });

    // Build grouped threads ordered by latest message
    const threadMap = new Map();
    filtered.forEach(l => {
      const sid = String(l.session_id || l.id || 'unknown');
      if (!threadMap.has(sid)) {
        threadMap.set(sid, {
          session_id: sid,
          customer_name: l.customer_name || 'زبون',
          source: l.source || 'AI',
          last_at: l.created_at || '',
          last_msg: l.user_message || '',
          last_reply: l.bot_reply || '',
          urgent: false,
          messages: []
        });
      }
      const t = threadMap.get(sid);
      t.messages.push(l);
      if ((l.needs_human || l.handover_triggered) && !l.acknowledged) t.urgent = true;
      if (!t.last_at || (l.created_at && l.created_at > t.last_at)) {
        t.last_at = l.created_at;
        t.last_msg = l.user_message || '';
        t.last_reply = l.bot_reply || '';
        t.customer_name = l.customer_name || t.customer_name;
        t.source = l.source || t.source;
      }
    });
    const threads = Array.from(threadMap.values()).sort((a, b) => new Date(b.last_at || 0) - new Date(a.last_at || 0));
    if (threads.length && (!activeThreadId || !threadMap.has(activeThreadId))) {
      activeThreadId = threads[0].session_id;
    }
    const activeThread = activeThreadId ? threadMap.get(activeThreadId) : null;
    const isPhoneSid = (sid) => /^\+?9?6?3?0?9\d{8}$/.test(String(sid).replace(/[\s-]/g, ''));

    let bodyHtml = '';
    if (logViewMode === 'threads') {
      const threadMsgs = activeThread
        ? [...activeThread.messages].sort((a, b) => new Date(a.created_at || 0) - new Date(b.created_at || 0))
        : [];
      const activePaused = activeThread ? Boolean(pausedUsers[activeThread.session_id]) : false;
      const waDigits = activeThread && isPhoneSid(activeThread.session_id)
        ? activeThread.session_id.replace(/\D/g, '').replace(/^0/, '963')
        : '';

      bodyHtml = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-3 min-h-[500px]">
          <div class="lg:col-span-4 bg-[#0B0F17] border border-white/10 rounded-lg overflow-hidden flex flex-col max-h-[540px]">
            <div class="px-3 py-2 border-b border-white/10 text-[11px] font-extrabold text-slate-300 flex items-center justify-between">
              <span>المحادثات (${threads.length})</span>
              <span class="text-[10px] text-slate-500">الأحدث أولاً</span>
            </div>
            <div class="flex-1 overflow-y-auto divide-y divide-white/5">
              ${threads.map(t => {
                const isSel = t.session_id === activeThreadId;
                const isP = Boolean(pausedUsers[t.session_id]);
                const dt = t.last_at ? new Date(t.last_at).toLocaleString('ar-SY', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' }) : '';
                return `
                  <button type="button" data-thid="${escHtml(t.session_id)}" class="log-thread-btn w-full text-right p-3 transition ${isSel ? 'bg-[#008FE5]/15 border-r-2 border-[#008FE5]' : 'hover:bg-white/[0.03]'}">
                    <div class="flex items-center justify-between gap-2 mb-1">
                      <span class="font-extrabold text-white text-xs truncate flex items-center gap-1.5">
                        ${t.urgent ? '<span class="w-2 h-2 rounded-full bg-red-500 inline-block animate-pulse"></span>' : ''}
                        <span>${escHtml(t.customer_name)}</span>
                      </span>
                      <span class="px-1.5 py-0.5 rounded text-[9px] font-bold shrink-0 ${sourceBadgeClass(t.source)}">${escHtml(t.source.replace(' AI', ''))}</span>
                    </div>
                    <p class="text-[11px] text-slate-300 truncate">${escHtml(t.last_msg)}</p>
                    <div class="flex items-center justify-between gap-2 mt-1 text-[10px] text-slate-500">
                      <span class="truncate">${isP ? '⏸ البوت متوقف' : `🤖 ${escHtml((t.last_reply || '').slice(0, 26))}`}</span>
                      <span class="shrink-0 tabular-nums">${escHtml(dt)}</span>
                    </div>
                  </button>
                `;
              }).join('') || '<p class="text-center text-xs text-slate-400 py-12">لا توجد محادثات بعد — اربط UChat بـ smart-function أو جرّب المحاكي.</p>'}
            </div>
          </div>

          <div class="lg:col-span-8 bg-[#0B0F17] border border-white/10 rounded-lg overflow-hidden flex flex-col max-h-[540px]">
            ${activeThread ? `
              <div class="px-4 py-3 bg-[#121824] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-extrabold text-white text-sm">${escHtml(activeThread.customer_name)}</span>
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${sourceBadgeClass(activeThread.source)}">${escHtml(activeThread.source)}</span>
                    ${activePaused ? '<span class="px-2 py-0.5 rounded bg-[#FFD600]/20 text-[#FFD600] text-[10px] font-extrabold">البوت متوقف له</span>' : '<span class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-bold">رد AI فعّال</span>'}
                  </div>
                  <p class="text-[10px] text-slate-400 tabular-nums mt-0.5" dir="ltr">${escHtml(activeThread.session_id)} • ${activeThread.messages.length} رسالة</p>
                </div>
                <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                  ${activeThread.urgent ? `<button id="ackThreadBtn" type="button" data-ackid="${escHtml(activeThread.session_id)}" class="px-2.5 py-1 rounded bg-red-500/20 border border-red-500/35 text-red-200 font-extrabold">تم الاستلام</button>` : ''}
                  ${waDigits ? `<a target="_blank" rel="noopener noreferrer" href="https://wa.me/${escHtml(waDigits)}" class="px-2.5 py-1 rounded bg-[#25D366]/15 border border-[#25D366]/35 text-[#4ADE80] font-extrabold">فتح واتساب</a>` : ''}
                  <button type="button" data-psid="${escHtml(activeThread.session_id)}" data-pname="${escHtml(activeThread.customer_name)}" data-psrc="${escHtml(activeThread.source)}" class="log-pause-btn px-2.5 py-1 rounded ${activePaused ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/10 text-slate-200'} font-bold">${activePaused ? 'تشغيل البوت له' : 'إيقاف البوت له'}</button>
                </div>
              </div>
              <div id="threadMsgsBox" class="flex-1 p-3.5 overflow-y-auto space-y-3 text-xs">
                ${threadMsgs.map(m => {
                  const dt = m.created_at ? new Date(m.created_at).toLocaleString('ar-SY', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' }) : '';
                  const isU = Boolean(m.needs_human || m.handover_triggered);
                  return `
                    <div class="space-y-1.5">
                      <div class="flex justify-start">
                        <div class="max-w-[82%] bg-[#008FE5] text-white font-bold px-3 py-2 rounded-xl rounded-br-sm whitespace-pre-line leading-relaxed">
                          ${escHtml(m.user_message)}
                          <span class="block text-[9px] text-white/75 font-normal mt-1 tabular-nums">${escHtml(dt)}</span>
                        </div>
                      </div>
                      <div class="flex justify-end">
                        <div class="max-w-[84%] bg-[#121824] border ${isU ? 'border-red-500/45' : 'border-white/10'} text-slate-200 px-3 py-2 rounded-xl rounded-bl-sm space-y-1.5">
                          <div class="flex items-center justify-between gap-2 text-[9px]">
                            <span class="font-extrabold ${isU ? 'text-red-300' : 'text-emerald-400'}">${isU ? 'رد AI • 🚨 بحاجة تدخلك' : 'رد AI'}</span>
                            <button type="button" data-teachq="${escHtml(m.user_message)}" class="log-teach-btn text-[#FFD600] hover:underline font-bold">صحّح للـ FAQ</button>
                          </div>
                          <p class="whitespace-pre-line leading-relaxed">${escHtml(m.bot_reply)}</p>
                        </div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : '<div class="flex-1 flex items-center justify-center text-xs text-slate-400 p-8">اختر محادثة من القائمة لعرض رسائل الزبون وردود البوت كاملة.</div>'}
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="space-y-2.5 max-h-[540px] overflow-y-auto">
          ${filtered.map(l => {
            const dt = l.created_at ? new Date(l.created_at).toLocaleString('ar-SY', { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' }) : '';
            const sid = String(l.session_id || '');
            const isPaused = sid && Boolean(pausedUsers[sid]);
            const isUrgent = Boolean(l.needs_human || l.handover_triggered);
            return `
              <div class="bg-[#0B0F17] border ${isUrgent && !l.acknowledged ? 'border-red-500/50' : 'border-white/10'} rounded-md p-3.5 space-y-2 text-xs">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${sourceBadgeClass(l.source)}">${escHtml(l.source || 'AI')}</span>
                    <span class="font-extrabold text-white">${escHtml(l.customer_name || 'زبون')}</span>
                    ${isUrgent ? `<span class="px-2 py-0.5 rounded bg-red-500/20 text-red-300 text-[10px] font-extrabold">بحاجة تدخلك</span>` : ''}
                    ${isPaused ? `<span class="px-2 py-0.5 rounded bg-[#FFD600]/20 text-[#FFD600] text-[10px] font-extrabold">البوت متوقف لهالزبون</span>` : ''}
                    <span class="text-[10px] text-slate-500">${escHtml(dt)}</span>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5">
                    ${sid ? `<button type="button" data-psid="${escHtml(sid)}" data-pname="${escHtml(l.customer_name || 'زبون')}" data-psrc="${escHtml(l.source || '')}" class="log-pause-btn px-2 py-1 rounded ${isPaused ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/10 text-slate-200'} text-[10px] font-bold">${isPaused ? 'تشغيل البوت له' : 'إيقاف البوت له'}</button>` : ''}
                    <button type="button" data-teachq="${escHtml(l.user_message)}" class="log-teach-btn px-2 py-1 rounded bg-[#FFD600]/15 border border-[#FFD600]/30 text-[#FFD600] text-[10px] font-extrabold">صحّح وأضف للـ FAQ</button>
                  </div>
                </div>
                <div class="bg-[#121824] rounded px-3 py-2 border-r-2 border-[#008FE5]"><span class="text-[10px] font-bold text-[#38BDF8] block mb-0.5">رسالة الزبون:</span><p class="text-white font-bold whitespace-pre-line">${escHtml(l.user_message)}</p></div>
                <div class="bg-[#121824] rounded px-3 py-2 border-r-2 border-emerald-500"><span class="text-[10px] font-bold text-emerald-400 block mb-0.5">رد البوت:</span><p class="text-slate-300 whitespace-pre-line leading-relaxed">${escHtml(l.bot_reply)}</p></div>
              </div>
            `;
          }).join('') || '<p class="text-center text-xs text-slate-400 py-8">لا توجد محادثات مسجلة بعد.</p>'}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-sm font-extrabold text-white">صندوق محادثات واتساب + إنستغرام الموحّد</h3>
            <p class="text-[11px] text-slate-400">شوف كل رسالة بعتها الزبون وشو ردّ عليه الـ AI، ووقّف البوت عن أي زبون لما تفوت تحكي معه</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <div class="flex rounded-md overflow-hidden border border-white/10 text-[11px] font-bold">
              <button id="lvThreadsBtn" type="button" class="px-2.5 py-1 ${logViewMode === 'threads' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300'}">كمحادثات</button>
              <button id="lvListBtn" type="button" class="px-2.5 py-1 ${logViewMode === 'list' ? 'bg-[#008FE5] text-white' : 'bg-[#0B0F17] text-slate-300'}">كل الرسائل</button>
            </div>
            <label class="inline-flex items-center gap-1.5 bg-[#0B0F17] border border-white/10 px-2.5 py-1.5 rounded cursor-pointer"><input id="logsAutoChk" type="checkbox" ${botSettings.logsAutoRefresh ? 'checked' : ''} class="accent-emerald-500" /><span class="text-slate-300 font-bold text-[11px]">تحديث تلقائي</span></label>
            <button id="logsPullBtn" type="button" class="px-3 py-1.5 rounded-md bg-[#008FE5] text-white font-extrabold">تحديث الآن</button>
            <button id="logsClearBtn" type="button" class="px-3 py-1.5 rounded-md bg-red-500/15 border border-red-500/30 text-red-400 font-bold">مسح المحلي</button>
          </div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5">${sources.map(s => `<button type="button" data-logsrc="${escHtml(s)}" class="log-src-btn px-2.5 py-1 rounded-md text-[11px] font-bold ${logSourceFilter === s ? (s === 'بحاجة تدخلك' ? 'bg-red-500 text-white' : 'bg-[#008FE5] text-white') : 'bg-[#0B0F17] text-slate-300 border border-white/10'}">${escHtml(s)} (${counts[s] || 0})</button>`).join('')}</div>
          <input id="logSearchInp" type="text" value="${escHtml(logSearch)}" placeholder="بحث بالاسم أو الرقم أو النص..." class="px-3 py-1.5 rounded-md bg-[#0B0F17] border border-white/15 text-xs text-white min-w-[190px]" />
        </div>
        ${bodyHtml}
      </div>
    `;

    const msgBox = document.getElementById('threadMsgsBox');
    if (msgBox) msgBox.scrollTop = msgBox.scrollHeight;

    document.getElementById('lvThreadsBtn')?.addEventListener('click', () => { logViewMode = 'threads'; renderLogsSubTab(container); });
    document.getElementById('lvListBtn')?.addEventListener('click', () => { logViewMode = 'list'; renderLogsSubTab(container); });
    document.getElementById('logsAutoChk')?.addEventListener('change', (e) => {
      botSettings.logsAutoRefresh = e.target.checked; save(STORAGE_BOT_SETTINGS, botSettings);
      startOrStopAutoRefresh(); notify(e.target.checked ? 'تم تفعيل التحديث التلقائي كل 8 ثوانٍ' : 'تم إيقاف التحديث التلقائي');
    });
    document.getElementById('logsPullBtn')?.addEventListener('click', () => pullFromSupabase(false));
    document.getElementById('logsClearBtn')?.addEventListener('click', () => { botLogs = []; activeThreadId = ''; save(STORAGE_BOT_LOGS, botLogs); notify('تم مسح السجل المحلي'); renderBotSection(); });
    document.getElementById('logSearchInp')?.addEventListener('input', (e) => { logSearch = e.target.value; renderLogsSubTab(container); });
    container.querySelectorAll('.log-src-btn').forEach(b => b.addEventListener('click', () => { logSourceFilter = b.dataset.logsrc; renderLogsSubTab(container); }));
    container.querySelectorAll('.log-thread-btn').forEach(b => b.addEventListener('click', () => { activeThreadId = b.dataset.thid; renderLogsSubTab(container); }));
    document.getElementById('ackThreadBtn')?.addEventListener('click', (e) => {
      acknowledgeSession(e.currentTarget.dataset.ackid);
      notify('تم تعليم المحادثة كمستلمة');
      renderBotSection();
    });
    container.querySelectorAll('.log-pause-btn').forEach(b => b.addEventListener('click', () => togglePauseCustomer(b.dataset.psid, b.dataset.pname, b.dataset.psrc)));
    container.querySelectorAll('.log-teach-btn').forEach(b => b.addEventListener('click', () => { prefillFaqQ = b.dataset.teachq || ''; editFaqId = ''; subTab = 'faqs'; renderBotSection(); notify('تم نقل السؤال لقسم FAQ — اكتب جوابك واضغط إضافة'); }));
  }

    function renderOrdersSubTab(container) {
    container.innerHTML = `
      <div class="bg-[#121824] border border-white/10 rounded-lg p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-extrabold text-white">طلبات البوت (واتساب + إنستغرام)</h3>
          <div class="flex gap-2">
            <button id="ordPullBtn" type="button" class="px-3 py-1.5 rounded-md bg-[#008FE5] text-white text-xs font-extrabold">جلب من Supabase</button>
            <button id="botAddDemoOrdBtn" type="button" class="px-3 py-1.5 rounded-md bg-[#182030] border border-white/10 text-xs font-bold text-[#FFD600]">+ طلب تجريبي</button>
          </div>
        </div>
        <div class="space-y-2.5">
          ${botOrders.map(o => `
            <div class="bg-[#0B0F17] border border-white/10 rounded-md p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="px-2 py-0.5 rounded bg-[#121824] border border-[#FFD600]/40 text-[#FFD600] font-black tabular-nums" dir="ltr">${escHtml(o.id)}</span>
                  <span class="font-extrabold text-white">${escHtml(o.customer || 'زبون')}</span>
                  <span class="text-slate-400 tabular-nums" dir="ltr">${escHtml(o.phone || '')}</span>
                  <span class="px-2 py-0.5 rounded bg-white/5 text-[10px] font-bold text-slate-300">${escHtml(o.source || 'AI')}</span>
                </div>
                <p class="text-slate-300 font-bold mt-1">${escHtml(o.item || '')}${o.address ? ` • ${escHtml(o.address)}` : ''}</p>
              </div>
              <div class="flex items-center gap-2">
                <select data-bordst="${escHtml(o.id)}" class="bot-ord-st px-2.5 py-1.5 rounded-md bg-[#121824] border border-white/15 font-bold ${o.status === 'new' ? 'text-[#FFD600]' : o.status === 'contacted' ? 'text-[#008FE5]' : 'text-emerald-400'}">
                  <option value="new" ${o.status === 'new' ? 'selected' : ''}>جديد</option>
                  <option value="contacted" ${o.status === 'contacted' ? 'selected' : ''}>بانتظار الرعبون</option>
                  <option value="done" ${o.status === 'done' ? 'selected' : ''}>مكتمل</option>
                </select>
                ${o.phone && /^\d/.test(o.phone.replace(/\+/g, '')) ? `<a target="_blank" rel="noopener noreferrer" href="https://wa.me/${escHtml(o.phone.replace(/\D/g, '').replace(/^0/, '963'))}?text=${encodeURIComponent('اهلا اخي ' + (o.customer || '') + '، بخصوص طلبك من مركز ملك البلايستيشن: ' + (o.item || ''))}" class="px-3 py-1.5 rounded-md bg-[#25D366]/15 border border-[#25D366]/35 text-[#4ADE80] font-extrabold">واتساب</a>` : ''}
                <button type="button" data-borddel="${escHtml(o.id)}" class="bot-ord-del px-2.5 py-1.5 rounded-md bg-red-500/15 text-red-400 font-bold">حذف</button>
              </div>
            </div>
          `).join('') || '<p class="text-center text-xs text-slate-400 py-6">لا توجد طلبات من البوت حالياً</p>'}
        </div>
      </div>
    `;
    document.getElementById('ordPullBtn').addEventListener('click', () => pullFromSupabase(false));
    document.getElementById('botAddDemoOrdBtn').addEventListener('click', () => {
      botOrders.unshift({ id: 'BOT-' + Math.floor(200 + Math.random() * 799), customer: 'زبون تجريبي', phone: '0933000000', address: 'دمشق', item: 'PS4 Slim 500GB (Open Box)', status: 'new', source: 'WhatsApp AI', time: 'الآن' });
      save(STORAGE_BOT_ORDERS, botOrders); renderBotSection();
    });
    container.querySelectorAll('.bot-ord-st').forEach(sel => sel.addEventListener('change', () => {
      const o = botOrders.find(x => x.id === sel.dataset.bordst);
      if (o) { o.status = sel.value; save(STORAGE_BOT_ORDERS, botOrders); notify('تم تحديث الحالة'); renderBotSection(); }
    }));
    container.querySelectorAll('.bot-ord-del').forEach(btn => btn.addEventListener('click', () => {
      botOrders = botOrders.filter(x => x.id !== btn.dataset.borddel); save(STORAGE_BOT_ORDERS, botOrders); renderBotSection();
    }));
  }

  function bindTopEvents() {
    document.getElementById('goUrgentLogsBtn')?.addEventListener('click', () => { logSourceFilter = 'بحاجة تدخلك'; subTab = 'logs'; renderBotSection(); });
    document.getElementById('ackAllUrgentBtn')?.addEventListener('click', () => {
      acknowledgeSession('');
      notify('تم تعليم التنبيهات كمستلمة (محلياً وفي Supabase)'); renderBotSection();
    });
    document.getElementById('botToggleMaster')?.addEventListener('click', () => {
      botSettings.enabled = !botSettings.enabled; save(STORAGE_BOT_SETTINGS, botSettings);
      notify(botSettings.enabled ? 'تم تشغيل البوت' : 'تم إيقاف البوت'); renderBotSection();
    });
    document.querySelectorAll('.bot-sub-btn').forEach(b => b.addEventListener('click', () => { subTab = b.dataset.botsub; renderBotSection(); if (subTab === 'logs' && sbConfig.key && Date.now() - lastPullTs > 5000) pullFromSupabase(true); }));
    document.getElementById('botExportJsonBtn')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(buildExportPayload(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'kop-ai-bot-v8.1-config.json'; a.click();
      notify('تم تنزيل ملف JSON');
    });
    document.getElementById('botCopyJsonBtn')?.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(JSON.stringify(buildExportPayload(), null, 2)); notify('تم نسخ JSON للحافظة'); }
      catch { notify('تعذر النسخ التلقائي'); }
    });
    document.getElementById('botPullSbBtn')?.addEventListener('click', () => pullFromSupabase(false));
    document.getElementById('botSyncSbBtn')?.addEventListener('click', syncToSupabase);
  }

  window.renderBotSection = renderBotSection;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { updateBotBadge(); startOrStopAutoRefresh(); });
  } else {
    updateBotBadge(); startOrStopAutoRefresh();
  }
})();
