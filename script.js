/* ==========================================================================
   Mathora — From Real Problems to Mathematical Models
   Vanilla JavaScript Engine | Bilingual (UZ/EN) | Chart.js + KaTeX
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEYS = {
    lang: "mathora_lang",
    theme: "mathora_theme",
    savedModels: "mathora_saved_models",
    profile: "mathora_profile",
    profileDismissed: "mathora_profile_dismissed",
    apiConfig: "mathora_api_config"
  };

  const SERIES_COLORS = [
    { border: "#16A34A", bg: "rgba(22, 163, 74, 0.12)", dash: [] },
    { border: "#0EA5A4", bg: "rgba(14, 165, 164, 0.10)", dash: [8, 5] },
    { border: "#D97706", bg: "rgba(217, 119, 6, 0.10)", dash: [3, 4] }
  ];

  /* --------------------------------------------------------------------------
     1. I18N DICTIONARY (Default: Uzbek Latin 'uz', plus English 'en')
     -------------------------------------------------------------------------- */
  const I18N = {
    uz: {
      "brand.shortTag": "Matematik modellashtirish",
      "nav.home": "Bosh sahifa",
      "nav.problem": "Muammodan modelga",
      "nav.saved": "Mening modellarim",
      "nav.explorer": "Model tadqiqotchisi",
      "nav.compare": "Modellarni solishtirish",
      "nav.about": "Mathora haqida",
      "profile.guest": "Mehmon foydalanuvchi",
      "profile.addHint": "Profilni sozlash",
      "profile.modalTitle": "Xush kelibsiz! (Ixtiyoriy)",
      "profile.modalSub": "Tajribangizni moslashtirish uchun ismingiz va o‘qish/ish sohangizni kiritishingiz mumkin. Email yoki parol so‘ralmaydi.",
      "profile.nameLabel": "Ismingiz",
      "profile.namePlaceholder": "Masalan: Azizbek",
      "profile.fieldLabel": "O‘qish yoki faoliyat sohasi",
      "profile.fieldPlaceholder": "Masalan: Fizika, Iqtisodiyot, Muhandislik",
      "profile.skipBtn": "O‘tkazib yuborish",
      "profile.saveBtn": "Saqlash va davom etish",
      "profile.savedToast": "Profil saqlandi.",
      "topbar.apiBtn": "AI / API",
      "mode.localShort": "Mahalliy demo rejimi",
      "mode.apiShort": "AI API ulangan",
      "home.badge": "Zamonaviy ilmiy modellashtirish muhiti",
      "home.tagline": "Real muammolardan matematik modellargacha",
      "home.subtitle": "Tabiiy tilda yozilgan hayotiy muammolarni tahlil qiling, matematik tenglamalarga aylantiring, interaktiv grafiklar bilan tajriba o‘tkazing va turli ssenariylarni ilmiy asosda solishtiring.",
      "home.startBtn": "Modellashtirishni boshlash",
      "home.exploreBtn": "Model tadqiqotchisi",
      "home.step1Title": "Muammoni tuzilmaviy tahlil qilish",
      "home.step1Desc": "Erkin va bog‘liq o‘zgaruvchilar, ma’lum va noma’lum parametrlar, cheklovlar hamda modeling farazlarini aniq ajratib ko‘rsatadi.",
      "home.step2Title": "Bir nechta mos modellar",
      "home.step2Desc": "Bitta muammoga mos keladigan chiziqli, eksponensial, logistik, kvadratik yoki trigonometrik modellarni sabablari bilan taklif etadi.",
      "home.step3Title": "Interaktiv grafik va tushunish",
      "home.step3Desc": "Parametrlarni slayderlar bilan o‘zgartiring, egri chiziqlar qanday siljishini real vaqt rejimida kuzating va formulalarni tushuning.",
      "home.step4Title": "Ssenariylarni solishtirish",
      "home.step4Desc": "Bir nechta model yoki parametr to‘plamlarini bitta grafikda ustma-ust solishtiring va ularning cheklovlarini baholang.",
      "home.methodsTitle": "Qo‘llab-quvvatlanadigan matematik usullar",
      "home.methodsSub": "Har bir muammo o‘z tabiatiga mos keladigan matematik yondashuv bilan yechiladi.",
      "home.learnMore": "Batafsil",
      "problem.title": "Muammodan modelga",
      "problem.subtitle": "O‘z hayotiy muammoingizni tabiiy tilda yozing. Mathora uning matematik tuzilishini tahlil qiladi, yetishmayotgan ma’lumotlarni so‘raydi va mos modellar yaratadi.",
      "problem.localNotice": "<strong>Mahalliy demo rejimi faol:</strong> Tashqi AI API kaliti sozlanmagan. Tahlil brauzer ichidagi real matematik tahlil dvigateli yordamida bajariladi va hech qanday soxta API so‘rovi yuborilmaydi.",
      "problem.apiNotice": "<strong>AI API rejimi faol:</strong> Tahlil siz sozlagan endpoint orqali yuboriladi. Agar so‘rov xato bersa, bu haqda ochiq xabar beriladi.",
      "problem.label": "Muammo tavsifi",
      "problem.placeholder": "Masalan: Issiq suv harorati vaqt o‘tishi bilan qanday o‘zgarishini tushunmoqchiman...",
      "problem.analyzeBtn": "Muammoni tahlil qilish",
      "problem.clearBtn": "Tozalash",
      "problem.hint": "Ma’lumotlar o‘ylab topilmaydi — yetishmayotgan qiymatlar sizdan so‘raladi.",
      "problem.examplesLabel": "Ixtiyoriy misollar:",
      "problem.errEmpty": "Iltimos, avval real muammoni kamida 12 ta belgidan iborat qilib yozing.",
      "analysis.step": "1-qadam",
      "analysis.title": "Muammo tahlili",
      "analysis.assumptions": "Zarur farazlar",
      "analysis.approaches": "Potensial matematik yondashuvlar",
      "analysis.indepVar": "Erkin o‘zgaruvchi",
      "analysis.depVar": "Bog‘liq o‘zgaruvchi",
      "analysis.knownParams": "Ma’lum parametrlar",
      "analysis.unknownParams": "Noma’lum / kerakli parametrlar",
      "analysis.constraints": "Cheklovlar",
      "analysis.method": "Tanlangan usul",
      "analysis.noneProvided": "Hali kiritilmagan",
      "missing.step": "2-qadam",
      "missing.title": "Kirish ma’lumotlarini tasdiqlash",
      "missing.subtitle": "Haqiqiy ma’lumotlaringizni kiriting. Quyida foydalanuvchi kiritgan, ko‘rgazmali va noma’lum qiymatlar aniq ajratilgan.",
      "missing.generateBtn": "Modellarni yaratish",
      "missing.illustrativeBtn": "Ko‘rgazmali qiymatlardan foydalanish",
      "missing.errIncomplete": "Iltimos, barcha noma’lum parametrlarni kiriting yoki «Ko‘rgazmali qiymatlardan foydalanish» tugmasini bosing.",
      "missing.errInvalidNum": "Kiritilgan qiymatlardan biri noto‘g‘ri son. Iltimos, raqamli qiymatlarni tekshiring.",
      "badge.user": "Foydalanuvchi qiymati",
      "badge.illustrative": "Ko‘rgazmali qiymat",
      "badge.unknown": "Noma’lum qiymat",
      "models.step": "3-qadam",
      "models.title": "Taklif etilgan matematik modellar",
      "models.countMsg": "Ushbu muammo uchun {n} ta matematik jihatdan asosli model tanlandi.",
      "models.variables": "O‘zgaruvchilar va parametrlar",
      "models.assumptions": "Farazlar",
      "models.advantages": "Afzalliklari",
      "models.limitations": "Cheklovlari",
      "models.when": "Qachon mos keladi",
      "models.selectGraph": "Grafikda tanlash",
      "models.openExplorer": "Tadqiqotchida ochish",
      "understanding.title": "Modelni tushunish",
      "graph.step": "4-qadam",
      "graph.title": "Interaktiv grafik",
      "graph.subtitle": "Sichqoncha g‘ildiragi bilan kattalashtiring, sudrab suring yoki parametrlarni o‘zgartirib natijani darhol ko‘ring.",
      "graph.resetZoom": "Masshtabni tiklash",
      "graph.compareAll": "Taqqoslashga o‘tkazish",
      "graph.controlsTitle": "Faol model parametrlari",
      "actions.saveModel": "Modelni saqlash",
      "actions.addToCompare": "Taqqoslashga qo‘shish",
      "actions.reopen": "Qayta ochish",
      "actions.delete": "O‘chirish",
      "disclaimer.prediction": "Matematik modellar soddalashtirilgan farazlarga tayanadi. Grafikdagi egri chiziqlar real dunyo kafolati emas, balki berilgan parametrlar asosidagi nazariy bashoratdir.",
      "saved.title": "Mening modellarim",
      "saved.subtitle": "Saqlangan modellaringiz faqat brauzeringizdagi localStorage xotirasida saqlanadi — ro‘yxatdan o‘tish talab qilinmaydi.",
      "saved.emptyTitle": "Hali saqlangan modellar yo‘q",
      "saved.emptyDesc": "«Muammodan modelga» yoki «Model tadqiqotchisi» bo‘limida model yaratib, saqlash tugmasini bosing.",
      "saved.deletedToast": "Model o‘chirildi.",
      "saved.savedToast": "Model «Mening modellarim» ga saqlandi.",
      "explorer.title": "Model tadqiqotchisi",
      "explorer.subtitle": "Matematik model oilasini tanlang yoki o‘z tenglamangizni kiriting. Parametrlarni o‘zgartirib, grafik va talqinni real vaqtda kuzating.",
      "explorer.tabFamily": "Model oilalari",
      "explorer.tabCustom": "Erkin tenglama",
      "explorer.selectModel": "Model turi",
      "explorer.symbolicFormula": "Umumiy formula",
      "explorer.liveFormula": "Joriy qiymatlar bilan",
      "explorer.customLabel": "f(x) tenglama",
      "explorer.customHint": "Qo‘llab-quvvatlanadi: +, -, *, /, ^, sin, cos, tan, exp, ln, log, sqrt, abs, pi, e.",
      "explorer.plotBtn": "Grafikni chizish",
      "explorer.effectTitle": "Parametr o‘zgarishining ta’siri",
      "explorer.errDomain": "x min qiymati x max qiymatidan kichik bo‘lishi kerak.",
      "explorer.errExpr": "Ifodani hisoblab bo‘lmadi. Sintaksisni tekshiring (masalan: 2*sin(x) + x^2).",
      "compare.title": "Modellarni solishtirish",
      "compare.subtitle": "2–3 ta model yoki parametr ssenariysini bitta grafikda taqqoslang, natijalar farqini va cheklovlarini ko‘ring.",
      "compare.addBtn": "+ Ssenariy qo‘shish",
      "compare.chartTitle": "Ustma-ust solishtirish grafigi",
      "compare.probeLabel": "Tekshirish x:",
      "compare.tableTitle": "Natijalar va cheklovlar jadvali",
      "compare.colScenario": "Ssenariy / Model",
      "compare.colFormula": "Formula",
      "compare.colProbe": "Natija",
      "compare.colLimit": "Asosiy cheklov",
      "compare.maxToast": "Bir vaqtda eng ko‘pi bilan 3 ta ssenariyni solishtirish mumkin.",
      "compare.addedToast": "Ssenariy taqqoslashga qo‘shildi.",
      "about.title": "Mathora haqida",
      "about.tagline": "Real muammolardan matematik modellargacha.",
      "about.whatTitle": "Mathora nima?",
      "about.whatBody": "Mathora — bu oddiy formulalar kutubxonasi yoki oddiy grafik kalkulyator emas. U hayotiy muammolarni tabiiy tildan matematik tuzilmaga o‘giruvchi, mos modellarni taklif qiluvchi va ularni interaktiv tarzda sinab ko‘rish imkonini beruvchi ilmiy platforma.",
      "about.aiTitle": "Mahalliy demo va AI API integratsiyasi",
      "about.aiBody": "API kaliti sozlanmagan holatda Mathora to‘liq shaffof mahalliy demo rejimida ishlaydi. Agar o‘zingizning OpenAI-mos API kalitingizni «AI / API» oynasida kiritsangiz, muammolar jonli til modeli orqali tahlil qilinadi. Kalit faqat sizning brauzeringizdagi localStorage xotirasida saqlanadi.",
      "about.privacyTitle": "Maxfiylik va mahalliy saqlash",
      "about.privacyBody": "Ro‘yxatdan o‘tish, elektron pochta yoki parol talab qilinmaydi. Barcha saqlangan modellar, til sozlamalari, mavzu va ixtiyoriy profil ma’lumotlari faqat qurilmangizda saqlanadi.",
      "about.methodsTitle": "Matematik usullar",
      "api.pill": "Ixtiyoriy integratsiya",
      "api.title": "AI API sozlamalari",
      "api.desc": "Mathora sukut bo‘yicha mahalliy matematik demo rejimida ishlaydi. Istasangiz, OpenAI-mos endpoint va API kalitni kiritib real AI tahlilini ulashingiz mumkin.",
      "api.endpointLabel": "API Endpoint URL",
      "api.modelLabel": "Model nomi",
      "api.keyLabel": "API Kalit (faqat brauzerda saqlanadi)",
      "api.clearBtn": "Mahalliy rejimga qaytish",
      "api.saveBtn": "Sozlamalarni saqlash",
      "api.savedToast": "API sozlamalari saqlandi.",
      "api.clearedToast": "Mahalliy demo rejimiga qaytildi."
    },
    en: {
      "brand.shortTag": "Mathematical Modeling",
      "nav.home": "Home",
      "nav.problem": "Problem to Model",
      "nav.saved": "My Models",
      "nav.explorer": "Model Explorer",
      "nav.compare": "Compare Models",
      "nav.about": "About Mathora",
      "profile.guest": "Guest User",
      "profile.addHint": "Set up profile",
      "profile.modalTitle": "Welcome! (Optional)",
      "profile.modalSub": "Optionally share your name and field of study to personalize Mathora. No email or password is ever requested.",
      "profile.nameLabel": "Name",
      "profile.namePlaceholder": "e.g. Azizbek",
      "profile.fieldLabel": "Field of study",
      "profile.fieldPlaceholder": "e.g. Physics, Economics, Engineering",
      "profile.skipBtn": "Skip",
      "profile.saveBtn": "Save & Continue",
      "profile.savedToast": "Profile saved.",
      "topbar.apiBtn": "AI / API",
      "mode.localShort": "Local Demo Mode",
      "mode.apiShort": "AI API Connected",
      "home.badge": "Fresh Scientific Modeling Workspace",
      "home.tagline": "From Real Problems to Mathematical Models",
      "home.subtitle": "Analyze real-world problems written in natural language, turn them into equations, experiment with interactive graphs, and compare scenarios with scientific clarity.",
      "home.startBtn": "Start Modeling",
      "home.exploreBtn": "Model Explorer",
      "home.step1Title": "Structured Problem Analysis",
      "home.step1Desc": "Identifies independent and dependent variables, known and unknown parameters, constraints, and modeling assumptions.",
      "home.step2Title": "Multiple Valid Models",
      "home.step2Desc": "Proposes genuinely appropriate linear, exponential, logistic, quadratic, or trigonometric models with clear reasoning.",
      "home.step3Title": "Interactive Graphs & Understanding",
      "home.step3Desc": "Adjust parameters with sliders, watch curves respond instantaneously, and understand how every equation behaves.",
      "home.step4Title": "Scenario Comparison",
      "home.step4Desc": "Overlay multiple models or parameter sets on one graph, compare outputs, and inspect each model’s limitations.",
      "home.methodsTitle": "Supported Mathematical Methods",
      "home.methodsSub": "Every problem is matched to the mathematical approach that fits its structure.",
      "home.learnMore": "Learn More",
      "problem.title": "Problem to Model",
      "problem.subtitle": "Describe a real-world problem in natural language. Mathora analyzes its mathematical structure, asks for missing information, and generates suitable models.",
      "problem.localNotice": "<strong>Local Demonstration Mode Active:</strong> No external AI API key is configured. Analysis runs locally using a genuine mathematical modeling engine—no fake AI calls are made.",
      "problem.apiNotice": "<strong>AI API Mode Active:</strong> Problem analysis is sent to your configured endpoint. Any request error is reported transparently.",
      "problem.label": "Problem Description",
      "problem.placeholder": "Example: I want to understand how the temperature of hot water changes over time...",
      "problem.analyzeBtn": "Analyze Problem",
      "problem.clearBtn": "Clear",
      "problem.hint": "Real-world inputs are never invented—missing values are requested from you.",
      "problem.examplesLabel": "Optional examples:",
      "problem.errEmpty": "Please describe a real-world problem using at least 12 characters.",
      "analysis.step": "Step 1",
      "analysis.title": "Problem Analysis",
      "analysis.assumptions": "Required Assumptions",
      "analysis.approaches": "Potential Mathematical Approaches",
      "analysis.indepVar": "Independent Variable",
      "analysis.depVar": "Dependent Variable",
      "analysis.knownParams": "Known Parameters",
      "analysis.unknownParams": "Unknown / Needed Parameters",
      "analysis.constraints": "Constraints",
      "analysis.method": "Mathematical Method",
      "analysis.noneProvided": "Not yet provided",
      "missing.step": "Step 2",
      "missing.title": "Confirm Input Data",
      "missing.subtitle": "Provide your real values. Below we clearly distinguish user-provided, assumed illustrative, and unknown values.",
      "missing.generateBtn": "Generate Models",
      "missing.illustrativeBtn": "Use Illustrative Values",
      "missing.errIncomplete": "Please fill in all unknown parameters or click 'Use Illustrative Values'.",
      "missing.errInvalidNum": "One of the entered values is not a valid number. Please double-check your inputs.",
      "badge.user": "User-provided",
      "badge.illustrative": "Illustrative value",
      "badge.unknown": "Unknown value",
      "models.step": "Step 3",
      "models.title": "Proposed Mathematical Models",
      "models.countMsg": "{n} mathematically appropriate model(s) selected for this problem.",
      "models.variables": "Variables & Parameters",
      "models.assumptions": "Assumptions",
      "models.advantages": "Advantages",
      "models.limitations": "Limitations",
      "models.when": "Appropriate When",
      "models.selectGraph": "Select on Graph",
      "models.openExplorer": "Open in Explorer",
      "understanding.title": "Understanding the Model",
      "graph.step": "Step 4",
      "graph.title": "Interactive Graph",
      "graph.subtitle": "Scroll to zoom, drag to pan, and adjust parameters live to see how the mathematical model responds.",
      "graph.resetZoom": "Reset Zoom",
      "graph.compareAll": "Send to Compare",
      "graph.controlsTitle": "Active Model Parameters",
      "actions.saveModel": "Save Model",
      "actions.addToCompare": "Add to Compare",
      "actions.reopen": "Reopen",
      "actions.delete": "Delete",
      "disclaimer.prediction": "Mathematical models rely on simplified assumptions. Plotted curves represent theoretical predictions for the given parameters, not real-world certainty.",
      "saved.title": "My Models",
      "saved.subtitle": "Your saved models are stored locally in browser localStorage—no account or email required.",
      "saved.emptyTitle": "No saved models yet",
      "saved.emptyDesc": "Create a model in 'Problem to Model' or 'Model Explorer' and click Save Model.",
      "saved.deletedToast": "Model deleted.",
      "saved.savedToast": "Model saved to My Models.",
      "explorer.title": "Model Explorer",
      "explorer.subtitle": "Pick a mathematical model family or enter a custom expression. Experiment with parameters and watch the graph and explanation update live.",
      "explorer.tabFamily": "Model Families",
      "explorer.tabCustom": "Custom Expression",
      "explorer.selectModel": "Model Family",
      "explorer.symbolicFormula": "General Formula",
      "explorer.liveFormula": "With Current Values",
      "explorer.customLabel": "f(x) Expression",
      "explorer.customHint": "Supported: +, -, *, /, ^, sin, cos, tan, exp, ln, log, sqrt, abs, pi, e.",
      "explorer.plotBtn": "Plot Graph",
      "explorer.effectTitle": "Effect of Parameter Changes",
      "explorer.errDomain": "x min must be strictly less than x max.",
      "explorer.errExpr": "Could not evaluate this expression. Please check syntax (e.g., 2*sin(x) + x^2).",
      "compare.title": "Compare Models",
      "compare.subtitle": "Overlay 2–3 models or parameter scenarios on a single graph to compare equations, numeric outputs, and limitations.",
      "compare.addBtn": "+ Add Scenario",
      "compare.chartTitle": "Model Overlay Graph",
      "compare.probeLabel": "Probe x:",
      "compare.tableTitle": "Results & Limitations Comparison",
      "compare.colScenario": "Scenario / Model",
      "compare.colFormula": "Formula",
      "compare.colProbe": "Output",
      "compare.colLimit": "Key Limitation",
      "compare.maxToast": "You can compare up to 3 scenarios at a time.",
      "compare.addedToast": "Scenario added to Compare Models.",
      "about.title": "About Mathora",
      "about.tagline": "From Real Problems to Mathematical Models.",
      "about.whatTitle": "What is Mathora?",
      "about.whatBody": "Mathora is not a traditional formula library or a simple graphing calculator. It is a scientific platform that transforms real-world problems into mathematical structures, proposes suitable models, and lets you explore them interactively.",
      "about.aiTitle": "Local Demo & AI API Integration",
      "about.aiBody": "Without an API key, Mathora operates transparently in Local Demonstration Mode. You can optionally enter an OpenAI-compatible endpoint and key in 'AI / API' settings to enable live AI analysis. Keys remain strictly in your browser’s localStorage.",
      "about.privacyTitle": "Privacy & Local Storage",
      "about.privacyBody": "No registration, email, or password is required. Saved models, language, theme, and optional profile details stay entirely on your device.",
      "about.methodsTitle": "Mathematical Methods",
      "api.pill": "Optional Integration",
      "api.title": "AI API Settings",
      "api.desc": "Mathora runs in Local Demo Mode by default. Optionally connect an OpenAI-compatible endpoint and API key for live AI-powered problem analysis.",
      "api.endpointLabel": "API Endpoint URL",
      "api.modelLabel": "Model Name",
      "api.keyLabel": "API Key (stored locally in browser)",
      "api.clearBtn": "Revert to Local Mode",
      "api.saveBtn": "Save Settings",
      "api.savedToast": "API settings saved.",
      "api.clearedToast": "Reverted to Local Demo Mode."
    }
  };

  const METHODS_LIST = {
    uz: [
      "Algebraik modellashtirish",
      "Funksiyalar va tenglamalar",
      "Differensial tenglamalar",
      "Eksponensial va logistik o‘sish",
      "Optimallashtirish",
      "Ehtimollar va statistika",
      "Trigonometrik / davriy modellar"
    ],
    en: [
      "Algebraic Modeling",
      "Functions & Equations",
      "Differential Equations",
      "Exponential & Logistic Growth",
      "Optimization",
      "Probability & Statistics",
      "Trigonometric / Periodic Models"
    ]
  };

  /* --------------------------------------------------------------------------
     2. MATHEMATICAL MODEL FAMILIES (Real Evaluated Functions)
     -------------------------------------------------------------------------- */
  const MODEL_FAMILIES = {
    linear: {
      id: "linear",
      name: { uz: "Chiziqli model", en: "Linear Model" },
      symbolicLatex: "y = a + b x",
      params: [
        { key: "a", label: "a", desc: { uz: "Boshlang‘ich qiymat (y-kesishish)", en: "Initial value (y-intercept)" }, min: -50, max: 100, step: 0.5, default: 10 },
        { key: "b", label: "b", desc: { uz: "O‘zgarish tezligi (qiyalik)", en: "Rate of change (slope)" }, min: -20, max: 20, step: 0.2, default: 2.5 }
      ],
      domain: [0, 10],
      eval: (x, p) => p.a + p.b * x,
      liveLatex: (p) => `y = ${fmt(p.a)} ${p.b >= 0 ? "+" : "-"} ${fmt(Math.abs(p.b))}x`,
      limitation: {
        uz: "Doimiy o‘zgarish tezligini faraz qiladi; egilish yoki to‘yinishni aks ettira olmaydi.",
        en: "Assumes a constant rate of change; cannot capture curvature or saturation."
      },
      explainEffect: (p, lang) => {
        const dir = p.b > 0
          ? (lang === "uz" ? "o‘sib bormoqda" : "increasing")
          : p.b < 0
            ? (lang === "uz" ? "kamayib bormoqda" : "decreasing")
            : (lang === "uz" ? "o‘zgarmas (gorizontal)" : "constant (horizontal)");
        return lang === "uz"
          ? `Grafik y = ${fmt(p.a)} nuqtadan boshlanadi va x ning har bir birligiga ${fmt(p.b)} birlik tezlikda ${dir}.`
          : `The line starts at y = ${fmt(p.a)} and is ${dir} at a constant rate of ${fmt(p.b)} per unit of x.`;
      }
    },
    quadratic: {
      id: "quadratic",
      name: { uz: "Kvadratik model", en: "Quadratic Model" },
      symbolicLatex: "y = a x^{2} + b x + c",
      params: [
        { key: "a", label: "a", desc: { uz: "Egrilik (tezlanish/sekinlashish)", en: "Curvature coefficient" }, min: -10, max: 10, step: 0.1, default: -0.5 },
        { key: "b", label: "b", desc: { uz: "Boshlang‘ich qiyalik", en: "Initial slope" }, min: -30, max: 50, step: 0.5, default: 10 },
        { key: "c", label: "c", desc: { uz: "Boshlang‘ich balandlik / qiymat", en: "Initial value (intercept)" }, min: -50, max: 100, step: 1, default: 2 }
      ],
      domain: [0, 22],
      eval: (x, p) => p.a * x * x + p.b * x + p.c,
      liveLatex: (p) => `y = ${fmt(p.a)}x^{2} ${p.b >= 0 ? "+" : "-"} ${fmt(Math.abs(p.b))}x ${p.c >= 0 ? "+" : "-"} ${fmt(Math.abs(p.c))}`,
      limitation: {
        uz: "Simmetrik parabola beradi; uzoq muddatda havo qarshiligi yoki cheklovlarni hisobga olmaydi.",
        en: "Produces a symmetric parabola; ignores damping, drag, or asymmetric limits."
      },
      explainEffect: (p, lang) => {
        const shape = p.a > 0
          ? (lang === "uz" ? "yuqoriga ochiladi (minimum mavjud)" : "opens upward (has a minimum)")
          : p.a < 0
            ? (lang === "uz" ? "pastga ochiladi (maksimum mavjud)" : "opens downward (has a maximum)")
            : (lang === "uz" ? "chiziqli to‘g‘ri chiziqqa aylanadi" : "degenerates to a straight line");
        const vertex = Math.abs(p.a) > 1e-6 ? (-p.b / (2 * p.a)) : null;
        const vText = vertex !== null
          ? (lang === "uz" ? ` Cho‘qqi nuqtasi x ≈ ${fmt(vertex)} da joylashgan.` : ` Vertex lies near x ≈ ${fmt(vertex)}.`)
          : "";
        return lang === "uz"
          ? `Parabola y = ${fmt(p.c)} dan boshlanadi va ${shape}.${vText}`
          : `The parabola starts at y = ${fmt(p.c)} and ${shape}.${vText}`;
      }
    },
    polynomial: {
      id: "polynomial",
      name: { uz: "Polinomial (kubik) model", en: "Polynomial (Cubic) Model" },
      symbolicLatex: "y = a x^{3} + b x^{2} + c x + d",
      params: [
        { key: "a", label: "a", desc: { uz: "Kubik koeffitsient", en: "Cubic term" }, min: -2, max: 2, step: 0.05, default: 0.1 },
        { key: "b", label: "b", desc: { uz: "Kvadratik koeffitsient", en: "Quadratic term" }, min: -10, max: 10, step: 0.2, default: -1.2 },
        { key: "c", label: "c", desc: { uz: "Chiziqli koeffitsient", en: "Linear term" }, min: -20, max: 20, step: 0.5, default: 3 },
        { key: "d", label: "d", desc: { uz: "Erkin had", en: "Constant intercept" }, min: -30, max: 50, step: 1, default: 5 }
      ],
      domain: [-2, 12],
      eval: (x, p) => p.a * x ** 3 + p.b * x ** 2 + p.c * x + p.d,
      liveLatex: (p) => `y = ${fmt(p.a)}x^{3} ${p.b >= 0 ? "+" : "-"} ${fmt(Math.abs(p.b))}x^{2} ${p.c >= 0 ? "+" : "-"} ${fmt(Math.abs(p.c))}x ${p.d >= 0 ? "+" : "-"} ${fmt(Math.abs(p.d))}`,
      limitation: {
        uz: "Kuzatilgan oraliqdan tashqarida (ekstrapolyatsiyada) juda tez o‘sib yoki tushib ketishi mumkin.",
        en: "Can diverge wildly outside the observed data range (overfitting risk)."
      },
      explainEffect: (p, lang) =>
        lang === "uz"
          ? `a = ${fmt(p.a)} uzoq oraliqdagi egilish yo‘nalishini belgilaydi, d = ${fmt(p.d)} esa x = 0 dagi balandlikni siljitadi.`
          : `a = ${fmt(p.a)} controls long-range tail direction, while d = ${fmt(p.d)} shifts the vertical intercept at x = 0.`
    },
    exponential: {
      id: "exponential",
      name: { uz: "Eksponensial model", en: "Exponential Model" },
      symbolicLatex: "y = a e^{b x}",
      params: [
        { key: "a", label: "a", desc: { uz: "Boshlang‘ich miqdor", en: "Initial quantity" }, min: 1, max: 200, step: 1, default: 20 },
        { key: "b", label: "b", desc: { uz: "O‘sish/so‘nish koeffitsienti", en: "Growth/decay rate" }, min: -1, max: 1, step: 0.02, default: 0.18 }
      ],
      domain: [0, 15],
      eval: (x, p) => p.a * Math.exp(p.b * x),
      liveLatex: (p) => `y = ${fmt(p.a)} e^{${fmt(p.b)} x}`,
      limitation: {
        uz: "Cheksiz o‘sishni faraz qiladi; resurslar chegarasini hisobga olmaydi.",
        en: "Assumes unbounded growth or decay; ignores resource limits."
      },
      explainEffect: (p, lang) => {
        const mode = p.b > 0
          ? (lang === "uz" ? "tezlashtirilgan o‘sish" : "exponential growth")
          : p.b < 0
            ? (lang === "uz" ? "eksponensial so‘nish" : "exponential decay")
            : (lang === "uz" ? "o‘zgarmas holat" : "constant value");
        const dbl = Math.abs(p.b) > 1e-4 ? fmt(Math.LN2 / Math.abs(p.b)) : "∞";
        const extra = p.b > 0
          ? (lang === "uz" ? ` Ikki barobar oshish davri ≈ ${dbl}.` : ` Doubling time ≈ ${dbl}.`)
          : p.b < 0
            ? (lang === "uz" ? ` Yarim yemirilish/kamayish davri ≈ ${dbl}.` : ` Half-life ≈ ${dbl}.`)
            : "";
        return lang === "uz"
          ? `Model ${mode} ni ifodalaydi (boshlanishi a = ${fmt(p.a)}).${extra}`
          : `This represents ${mode} starting from a = ${fmt(p.a)}.${extra}`;
      }
    },
    logistic: {
      id: "logistic",
      name: { uz: "Logistik model", en: "Logistic Model" },
      symbolicLatex: "y = \\frac{K}{1 + \\frac{K - P_0}{P_0} e^{-r x}}",
      params: [
        { key: "K", label: "K", desc: { uz: "Maksimal sig‘im (limit)", en: "Carrying capacity" }, min: 20, max: 500, step: 5, default: 200 },
        { key: "P0", label: "P₀", desc: { uz: "Boshlang‘ich qiymat", en: "Initial population" }, min: 1, max: 150, step: 1, default: 15 },
        { key: "r", label: "r", desc: { uz: "O‘sish tezligi", en: "Growth rate" }, min: 0.02, max: 1.5, step: 0.02, default: 0.35 }
      ],
      domain: [0, 25],
      eval: (x, p) => {
        const safeP0 = Math.max(0.01, p.P0);
        const A = (p.K - safeP0) / safeP0;
        return p.K / (1 + A * Math.exp(-p.r * x));
      },
      liveLatex: (p) => `y = \\frac{${fmt(p.K)}}{1 + ${fmt((p.K - Math.max(0.01, p.P0)) / Math.max(0.01, p.P0))} e^{-${fmt(p.r)} x}}`,
      limitation: {
        uz: "Maksimal sig‘im (K) o‘zgarmas deb qabul qilinadi; tashqi zarbalarni aks ettirmaydi.",
        en: "Assumes carrying capacity K stays constant; ignores sudden external shocks."
      },
      explainEffect: (p, lang) =>
        lang === "uz"
          ? `Avval eksponensialga o‘xshab o‘sadi, so‘ng K = ${fmt(p.K)} chegaraga yaqinlashgani sari sekinlashib barqarorlashadi.`
          : `Starts nearly exponential, then slows smoothly as it approaches the carrying capacity K = ${fmt(p.K)}.`
    },
    cooling: {
      id: "cooling",
      name: { uz: "Nyuton sovish qonuni", en: "Newton's Law of Cooling" },
      symbolicLatex: "T(t) = T_{\\text{env}} + (T_0 - T_{\\text{env}}) e^{-k t}",
      params: [
        { key: "T0", label: "T₀", desc: { uz: "Boshlang‘ich harorat (°C)", en: "Initial temperature (°C)" }, min: 0, max: 120, step: 1, default: 90 },
        { key: "Tenv", label: "T_env", desc: { uz: "Atrof-muhit harorati (°C)", en: "Ambient temperature (°C)" }, min: -10, max: 50, step: 1, default: 22 },
        { key: "k", label: "k", desc: { uz: "Sovish koeffitsienti (1/daq)", en: "Cooling constant (1/min)" }, min: 0.01, max: 0.5, step: 0.01, default: 0.08 }
      ],
      domain: [0, 60],
      eval: (t, p) => p.Tenv + (p.T0 - p.Tenv) * Math.exp(-p.k * t),
      liveLatex: (p) => `T(t) = ${fmt(p.Tenv)} + (${fmt(p.T0)} - ${fmt(p.Tenv)}) e^{-${fmt(p.k)} t}`,
      limitation: {
        uz: "Xona harorati doimiy va bug‘lanish ta’siri kichik deb faraz qiladi.",
        en: "Assumes constant ambient temperature and negligible evaporation or phase change."
      },
      explainEffect: (p, lang) =>
        lang === "uz"
          ? `Harorat ${fmt(p.T0)}°C dan boshlanib, atrof-muhit harorati (${fmt(p.Tenv)}°C) ga eksponensial ravishda yaqinlashadi. k = ${fmt(p.k)} qanchalik katta bo‘lsa, sovish shuncha tez kechadi.`
          : `Temperature begins at ${fmt(p.T0)}°C and asymptotically approaches ambient ${fmt(p.Tenv)}°C. A larger k = ${fmt(p.k)} means faster cooling.`
    },
    logarithmic: {
      id: "logarithmic",
      name: { uz: "Logarifmik model", en: "Logarithmic Model" },
      symbolicLatex: "y = a + b \\ln(x + c)",
      params: [
        { key: "a", label: "a", desc: { uz: "Vertikal siljish", en: "Vertical shift" }, min: -30, max: 50, step: 0.5, default: 5 },
        { key: "b", label: "b", desc: { uz: "O‘sish masshtabi", en: "Scaling factor" }, min: -20, max: 30, step: 0.5, default: 8 },
        { key: "c", label: "c", desc: { uz: "Gorizontal siljish (x+c > 0)", en: "Horizontal shift (x+c > 0)" }, min: 0.1, max: 20, step: 0.1, default: 1 }
      ],
      domain: [0, 30],
      eval: (x, p) => (x + p.c > 0 ? p.a + p.b * Math.log(x + p.c) : null),
      liveLatex: (p) => `y = ${fmt(p.a)} ${p.b >= 0 ? "+" : "-"} ${fmt(Math.abs(p.b))} \\ln(x + ${fmt(p.c)})`,
      limitation: {
        uz: "Faqat x + c > 0 sohada aniqlangan; sekin-asta o‘sishda cheklovsiz davom etadi.",
        en: "Only defined where x + c > 0; grows slowly without a hard upper bound."
      },
      explainEffect: (p, lang) =>
        lang === "uz"
          ? `Dastlab tez o‘zgaradi, keyin esa o‘sish sur’ati sekinlashib boradi (pasayuvchi samara effekti).`
          : `Changes rapidly near the start, then flattens out with diminishing marginal change.`
    },
    trigonometric: {
      id: "trigonometric",
      name: { uz: "Trigonometrik (davriy) model", en: "Trigonometric (Periodic) Model" },
      symbolicLatex: "y = A \\sin(\\omega x + \\phi) + C",
      params: [
        { key: "A", label: "A", desc: { uz: "Amplituda (tebranish kuchi)", en: "Amplitude" }, min: 0, max: 50, step: 0.5, default: 14 },
        { key: "w", label: "ω", desc: { uz: "Burchak chastota (2π/T)", en: "Angular frequency (2π/T)" }, min: 0.1, max: 3, step: 0.05, default: 0.52 },
        { key: "phi", label: "φ", desc: { uz: "Faza siljishi (rad)", en: "Phase shift (rad)" }, min: -3.14, max: 3.14, step: 0.1, default: -1.57 },
        { key: "C", label: "C", desc: { uz: "O‘rtacha daraja", en: "Vertical midline" }, min: -30, max: 100, step: 1, default: 18 }
      ],
      domain: [0, 24],
      eval: (x, p) => p.A * Math.sin(p.w * x + p.phi) + p.C,
      liveLatex: (p) => `y = ${fmt(p.A)} \\sin(${fmt(p.w)}x ${p.phi >= 0 ? "+" : "-"} ${fmt(Math.abs(p.phi))}) ${p.C >= 0 ? "+" : "-"} ${fmt(Math.abs(p.C))}`,
      limitation: {
        uz: "Mukammal takrorlanuvchi davrlarni faraz qiladi; tasodifiy ob-havo yoki shovqinni qo‘shmaydi.",
        en: "Assumes perfectly repeating cycles; excludes random noise or long-term drift."
      },
      explainEffect: (p, lang) => {
        const period = Math.abs(p.w) > 1e-4 ? fmt((2 * Math.PI) / Math.abs(p.w)) : "∞";
        return lang === "uz"
          ? `Qiymat ${fmt(p.C - p.A)} dan ${fmt(p.C + p.A)} gacha tebranadi. Bitta to‘liq davr T ≈ ${period}.`
          : `Oscillates between ${fmt(p.C - p.A)} and ${fmt(p.C + p.A)} with period T ≈ ${period}.`;
      }
    },
    savings_compound: {
      id: "savings_compound",
      name: { uz: "Murakkab foizli jamg‘arma", en: "Compound Savings Model" },
      symbolicLatex: "S(t) = S_0(1+r)^t + d\\frac{(1+r)^t - 1}{r}",
      params: [
        { key: "S0", label: "S₀", desc: { uz: "Boshlang‘ich jamg‘arma", en: "Initial balance" }, min: 0, max: 10000, step: 100, default: 500 },
        { key: "d", label: "d", desc: { uz: "Oylik o‘rtacha badal", en: "Monthly contribution" }, min: 0, max: 2000, step: 25, default: 250 },
        { key: "r", label: "r", desc: { uz: "Oylik foiz stavkasi (0.01 = 1%)", en: "Monthly rate (0.01 = 1%)" }, min: 0, max: 0.08, step: 0.002, default: 0.01 }
      ],
      domain: [0, 12],
      eval: (t, p) => {
        if (Math.abs(p.r) < 1e-6) return p.S0 + p.d * t;
        return p.S0 * Math.pow(1 + p.r, t) + p.d * ((Math.pow(1 + p.r, t) - 1) / p.r);
      },
      liveLatex: (p) => `S(t) = ${fmt(p.S0)}(1+${fmt(p.r)})^t + ${fmt(p.d)}\\frac{(1+${fmt(p.r)})^t-1}{${fmt(p.r)}}`,
      limitation: {
        uz: "O‘zgarmas oylik stavka va doimiy oylik badalni faraz qiladi; inflatsiya va soliqlarni kiritmaydi.",
        en: "Assumes constant rate and equal monthly deposits; excludes inflation and taxes."
      },
      explainEffect: (p, lang) => {
        const y12 = p.r < 1e-6 ? p.S0 + p.d * 12 : p.S0 * (1 + p.r) ** 12 + p.d * (((1 + p.r) ** 12 - 1) / p.r);
        return lang === "uz"
          ? `12 oyda jami taxminan ${fmt(y12)} yig‘iladi. Foiz stavkasi (r = ${fmt(p.r * 100)}%/oy) oshsa, o‘sish egri chizig‘i tezroq yuqoriga buriladi.`
          : `Reaches approximately ${fmt(y12)} after 12 months. A higher monthly rate (${fmt(p.r * 100)}%) compounds faster over time.`;
      }
    }
  };

  /* --------------------------------------------------------------------------
     3. EXAMPLE PROBLEMS & STRUCTURED ANALYZER (Local Demo Engine)
     -------------------------------------------------------------------------- */
  const EXAMPLES = [
    {
      id: "cooling",
      label: { uz: "Issiq suv sovishi", en: "Hot water cooling" },
      text: {
        uz: "Issiq suv harorati vaqt o‘tishi bilan qanday o‘zgarishini tushunmoqchiman. Boshlang‘ich harorat 90°C, xona harorati 22°C.",
        en: "I want to understand how the temperature of hot water changes over time. Starting temperature is 90°C and room temperature is 22°C."
      }
    },
    {
      id: "savings",
      label: { uz: "1 yillik jamg‘arma", en: "1-year savings" },
      text: {
        uz: "Agar har oy har xil miqdorda pul jamg‘arsam, bir yil ichida qancha pul yig‘ishim mumkinligini hisoblamoqchiman.",
        en: "I want to calculate how much money I can save over one year if I save a different amount every month."
      }
    },
    {
      id: "population",
      label: { uz: "Aholi / populyatsiya o‘sishi", en: "Population growth" },
      text: {
        uz: "Aholi yoki bakteriyalar soni vaqt o‘tishi bilan qanday o‘zgarishini tushunmoqchiman.",
        en: "I want to understand how a population changes over time."
      }
    },
    {
      id: "projectile",
      label: { uz: "Otilgan jism balandligi", en: "Thrown ball height" },
      text: {
        uz: "Yuqoriga otilgan to‘pning balandligi vaqt o‘tishi bilan qanday o‘zgarishini modellashtirmoqchiman.",
        en: "I want to model how the height of a ball thrown upward changes over time."
      }
    },
    {
      id: "periodic",
      label: { uz: "Mavsumiy harorat / elektr", en: "Seasonal cycle" },
      text: {
        uz: "Yil davomida 12 oy ichida mavsumiy elektr iste’moli yoki havo harorati qanday tebranishini ko‘rmoqchiman.",
        en: "I want to model how seasonal electricity usage or temperature oscillates across 12 months."
      }
    }
  ];

  function extractNumbers(text) {
    const matches = text.match(/-?\d+(?:[.,]\d+)?/g) || [];
    return matches.map((m) => parseFloat(m.replace(",", "."))).filter((n) => Number.isFinite(n));
  }

  function classifyProblem(text) {
    const t = text.toLowerCase();
    if (/suv|harorat|sovish|issiq|temp|water|cool|heat|coffee|choy/.test(t)) return "cooling";
    if (/pul|jamg|oy|yil|save|saving|money|bank|foiz|invest|deposit|budjet/.test(t)) return "savings";
    if (/aholi|populyats|bakter|virus|o‘sish|osish|population|bacteria|spread|logistic/.test(t)) return "population";
    if (/to‘p|top|baland|otil|ball|throw|height|projectile|gravity|gravit|tush/.test(t)) return "projectile";
    if (/mavsum|tebran|davr|elektr|sinus|oyda|season|oscillat|periodic|wave|electric|cycle/.test(t)) return "periodic";
    return "general";
  }

  function buildLocalAnalysis(text, lang) {
    const domain = classifyProblem(text);
    const nums = extractNumbers(text);

    if (domain === "cooling") {
      const userT0 = nums.length >= 1 ? nums[0] : null;
      const userTenv = nums.length >= 2 ? nums[1] : null;
      return {
        domain,
        problemText: text,
        category: { uz: "Issiqlik uzatish / Differensial tenglamalar", en: "Thermodynamics / Differential Equations" },
        method: { uz: "Birinchi tartibli differensial tenglama (Nyuton sovish qonuni)", en: "First-order ODE (Newton's Law of Cooling)" },
        independent: { uz: "t — vaqt (daqiqa)", en: "t — time (minutes)" },
        dependent: { uz: "T(t) — suv harorati (°C)", en: "T(t) — water temperature (°C)" },
        constraints: { uz: "t ≥ 0; T(t) ≥ T_env (sovishda)", en: "t ≥ 0; T(t) ≥ T_env (during cooling)" },
        assumptions: {
          uz: [
            "Xona harorati tajriba davomida o‘zgarmaydi.",
            "Suv ichidagi harorat bir tekis taqsimlangan.",
            "Bug‘lanish va issiqlik nurlanishining murakkab ta’sirlari kichik deb olinadi."
          ],
          en: [
            "Ambient room temperature remains constant.",
            "Water temperature is uniform throughout the container.",
            "Complex evaporation and radiation losses are treated as negligible."
          ]
        },
        approaches: {
          uz: [
            "Differensial tenglama: dT/dt = −k(T − T_env)",
            "Soddalashtirilgan eksponensial yaqinlashuv",
            "Qisqa vaqt oralig‘i uchun chiziqli approksimatsiya"
          ],
          en: [
            "Differential equation: dT/dt = −k(T − T_env)",
            "Pure exponential decay approximation",
            "Short-interval linear approximation"
          ]
        },
        inputs: [
          { key: "T0", label: { uz: "Boshlang‘ich harorat T₀ (°C)", en: "Initial temperature T₀ (°C)" }, value: userT0, status: userT0 !== null ? "user" : "unknown", illustrative: 90 },
          { key: "Tenv", label: { uz: "Atrof-muhit harorati T_env (°C)", en: "Ambient temperature T_env (°C)" }, value: userTenv, status: userTenv !== null ? "user" : "unknown", illustrative: 22 },
          { key: "k", label: { uz: "Sovish koeffitsienti k (1/daq)", en: "Cooling constant k (1/min)" }, value: null, status: "unknown", illustrative: 0.08 }
        ],
        xLabel: { uz: "Vaqt t (daq)", en: "Time t (min)" },
        yLabel: { uz: "Harorat T (°C)", en: "Temperature T (°C)" },
        xDomain: [0, 60],
        buildModels: (v) => [
          {
            familyId: "cooling",
            title: { uz: "Model A: Nyuton sovish qonuni", en: "Model A: Newton's Law of Cooling" },
            params: { T0: v.T0, Tenv: v.Tenv, k: v.k },
            why: {
              uz: "Issiqlik almashinuv tezligi suv va xona harorati farqiga proporsional bo‘lgani uchun eng to‘g‘ri fizik model.",
              en: "Physically grounded because heat loss rate is proportional to the temperature difference."
            },
            advantages: {
              uz: "Haqiqiy sovish tajribalariga juda yaqin; asimptotik chegarasi (T_env) to‘g‘ri.",
              en: "Matches real cooling curves accurately and respects the ambient asymptote."
            }
          },
          {
            familyId: "linear",
            title: { uz: "Model B: Chiziqli yaqinlashuv (qisqa vaqt)", en: "Model B: Linear Approximation (Short Term)" },
            params: { a: v.T0, b: -v.k * (v.T0 - v.Tenv) },
            why: {
              uz: "Dastlabki bir necha daqiqada sovish tezligi deyarli o‘zgarmas bo‘lib ko‘rinadi.",
              en: "Useful only as a quick tangent estimate during the first few minutes."
            },
            advantages: {
              uz: "Hisoblash va tushuntirish juda oson.",
              en: "Very simple to compute and interpret mentally."
            }
          }
        ],
        understanding: (v) => ({
          lead: {
            uz: `Boshlang‘ich harorat ${fmt(v.T0)}°C va xona harorati ${fmt(v.Tenv)}°C bo‘lganda, harorat farqi ${fmt(v.T0 - v.Tenv)}°C ni tashkil qiladi.`,
            en: `Starting at ${fmt(v.T0)}°C in a ${fmt(v.Tenv)}°C room creates an initial gap of ${fmt(v.T0 - v.Tenv)}°C.`
          },
          steps: {
            uz: [
              { title: "1. Tezlik farqqa bog‘liq", text: "Suv qanchalik issiq bo‘lsa, boshida shuncha tez soviydi." },
              { title: "2. Eksponensial pasayish", text: `Har bir daqiqada qolgan farq e^(−${fmt(v.k)}t) omili bilan qisqaradi.` },
              { title: "3. Chegaraga intilish", text: `Vaqt o‘tishi bilan T(t) xona harorati (${fmt(v.Tenv)}°C) dan pastga tushmaydi.` }
            ],
            en: [
              { title: "1. Rate tracks the gap", text: "The hotter the water relative to the room, the faster it cools initially." },
              { title: "2. Exponential decay", text: `The temperature gap shrinks continuously by e^(−${fmt(v.k)}t).` },
              { title: "3. Physical asymptote", text: `T(t) approaches ambient temperature (${fmt(v.Tenv)}°C) instead of falling forever.` }
            ]
          }
        })
      };
    }

    if (domain === "savings") {
      return {
        domain,
        problemText: text,
        category: { uz: "Shaxsiy moliya / Diskret modellashtirish", en: "Personal Finance / Discrete Modeling" },
        method: { uz: "Algebraik yig‘indi va murakkab foiz modeli", en: "Algebraic Accumulation & Compound Interest" },
        independent: { uz: "t — oylar soni", en: "t — months" },
        dependent: { uz: "S(t) — jami jamg‘arma", en: "S(t) — total savings" },
        constraints: { uz: "0 ≤ t ≤ 12 (1 yil); S₀ ≥ 0; r ≥ 0", en: "0 ≤ t ≤ 12 (1 year); S₀ ≥ 0; r ≥ 0" },
        assumptions: {
          uz: [
            "Har oyning badali o‘zgaruvchan bo‘lsa, model o‘rtacha oylik badal (d) dan foydalanadi.",
            "Inflyatsiya va komissiya to‘lovlari kiritilmagan.",
            "Foiz stavkasi (r) butun yil davomida doimiy deb olinadi."
          ],
          en: [
            "When monthly deposits vary, the smooth model uses an average monthly deposit d.",
            "Inflation, taxes, and fees are excluded from the baseline equation.",
            "Monthly interest rate r is assumed constant over the year."
          ]
        },
        approaches: {
          uz: [
            "Chiziqli jamg‘arma (foizsiz oddiy yig‘indi)",
            "Murakkab foizli jamg‘arma modeli"
          ],
          en: [
            "Linear accumulation (no interest)",
            "Compound interest annuity model"
          ]
        },
        inputs: [
          { key: "S0", label: { uz: "Boshlang‘ich jamg‘arma S₀", en: "Initial balance S₀" }, value: nums.length >= 1 ? nums[0] : null, status: nums.length >= 1 ? "user" : "unknown", illustrative: 500 },
          { key: "d", label: { uz: "O‘rtacha oylik badal d", en: "Average monthly deposit d" }, value: null, status: "unknown", illustrative: 250 },
          { key: "r", label: { uz: "Oylik foiz stavkasi r (0.01 = 1%)", en: "Monthly rate r (0.01 = 1%)" }, value: null, status: "unknown", illustrative: 0.01 }
        ],
        xLabel: { uz: "Oy (t)", en: "Month (t)" },
        yLabel: { uz: "Jamg‘arma S(t)", en: "Savings S(t)" },
        xDomain: [0, 12],
        buildModels: (v) => [
          {
            familyId: "savings_compound",
            title: { uz: "Model A: Murakkab foizli jamg‘arma", en: "Model A: Compound Savings" },
            params: { S0: v.S0, d: v.d, r: v.r },
            why: {
              uz: "Pul foiz keltiradigan hisobda saqlansa, foiz ustiga foiz hisoblanishini aks ettiradi.",
              en: "Captures compounding when savings earn interest each month."
            },
            advantages: {
              uz: "Bank omonatlari va investitsiya stsenariylarini aniqroq ko‘rsatadi.",
              en: "Accurately models interest-bearing accounts over time."
            }
          },
          {
            familyId: "linear",
            title: { uz: "Model B: Foizsiz chiziqli jamg‘arma", en: "Model B: Linear (No Interest)" },
            params: { a: v.S0, b: v.d },
            why: {
              uz: "Agar pul naqd yoki foizsiz saqlansa, har oy bir xil qo‘shiladi.",
              en: "Exact baseline when savings earn 0% interest."
            },
            advantages: {
              uz: "Eng xavfsiz minimal prognoz; tushunish oson.",
              en: "Conservative, transparent baseline easy to verify by hand."
            }
          }
        ],
        understanding: (v) => ({
          lead: {
            uz: `Agar boshida ${fmt(v.S0)} bo‘lib, oyiga o‘rtacha ${fmt(v.d)} qo‘shib borilsa, foizsiz 12 oyda ${fmt(v.S0 + 12 * v.d)} yig‘iladi.`,
            en: `Starting with ${fmt(v.S0)} and adding ${fmt(v.d)}/month yields ${fmt(v.S0 + 12 * v.d)} after 12 months without interest.`
          },
          steps: {
            uz: [
              { title: "1. Chiziqli baza", text: "S(t) = S₀ + d·t formulasi faqat o‘zingiz kiritgan summani hisoblaydi." },
              { title: "2. Murakkab o‘sish", text: `r = ${fmt(v.r * 100)}%/oy bo‘lsa, har oy avvalgi jamg‘armaga ham foiz qo‘shiladi.` },
              { title: "3. O‘zgaruvchan badallar", text: "Agar oylik to‘lovlaringiz turlicha bo‘lsa, bu model o‘rtacha qiymat bilan ssenariy chizadi." }
            ],
            en: [
              { title: "1. Linear baseline", text: "S(t) = S₀ + d·t tracks purely your own contributions." },
              { title: "2. Compounding boost", text: `At r = ${fmt(v.r * 100)}%/month, prior interest also earns interest.` },
              { title: "3. Varying deposits", text: "Using the mean monthly deposit gives a smooth benchmark; actual balances depend on exact deposit timing." }
            ]
          }
        })
      };
    }

    if (domain === "population") {
      return {
        domain,
        problemText: text,
        category: { uz: "Populyatsiya dinamikasi / O‘sish modellari", en: "Population Dynamics / Growth Models" },
        method: { uz: "Eksponensial va logistik o‘sish tenglamalari", en: "Exponential & Logistic Growth Equations" },
        independent: { uz: "t — vaqt", en: "t — time" },
        dependent: { uz: "P(t) — populyatsiya soni", en: "P(t) — population size" },
        constraints: { uz: "t ≥ 0; P₀ > 0; K > P₀", en: "t ≥ 0; P₀ > 0; K > P₀" },
        assumptions: {
          uz: [
            "Logistik modelda muhit sig‘imi (K) o‘zgarmas deb qabul qilinadi.",
            "Eksponensial modelda resurslar cheksiz deb faraz qilinadi.",
            "Migratsiya yoki keskin epidemiologik zarbalar kiritilmagan."
          ],
          en: [
            "Logistic growth assumes a fixed carrying capacity K.",
            "Exponential growth assumes unlimited resources.",
            "Sudden migrations or external shocks are excluded."
          ]
        },
        approaches: {
          uz: [
            "Chiziqli o‘sish: doimiy son qo‘shilishi",
            "Eksponensial o‘sish: cheksiz foizli o‘sish",
            "Logistik o‘sish: resurslar bilan chegaralangan S-egri chiziq"
          ],
          en: [
            "Linear growth: constant absolute addition",
            "Exponential growth: unbounded proportional growth",
            "Logistic growth: resource-limited S-curve"
          ]
        },
        inputs: [
          { key: "P0", label: { uz: "Boshlang‘ich soni P₀", en: "Initial population P₀" }, value: nums.length >= 1 ? nums[0] : null, status: nums.length >= 1 ? "user" : "unknown", illustrative: 15 },
          { key: "r", label: { uz: "O‘sish tezligi r", en: "Growth rate r" }, value: null, status: "unknown", illustrative: 0.35 },
          { key: "K", label: { uz: "Muhit sig‘imi (limit) K", en: "Carrying capacity K" }, value: null, status: "unknown", illustrative: 200 }
        ],
        xLabel: { uz: "Vaqt (t)", en: "Time (t)" },
        yLabel: { uz: "Miqdor P(t)", en: "Population P(t)" },
        xDomain: [0, 22],
        buildModels: (v) => [
          {
            familyId: "logistic",
            title: { uz: "Model A: Logistik model", en: "Model A: Logistic Model" },
            params: { K: v.K, P0: v.P0, r: v.r },
            why: {
              uz: "Real dunyoda oziq-ovqat, joy va resurslar cheklanganligi sababli eng realistik model.",
              en: "Most realistic because real environments have finite space and resources."
            },
            advantages: {
              uz: "Tez boshlanib, K chegarasida barqarorlashishni aniq tasvirlaydi.",
              en: "Captures both early surge and natural saturation at K."
            }
          },
          {
            familyId: "exponential",
            title: { uz: "Model B: Eksponensial model", en: "Model B: Exponential Model" },
            params: { a: v.P0, b: v.r },
            why: {
              uz: "Resurslar yetarli bo‘lgan dastlabki bosqichni yaxshi tasvirlaydi.",
              en: "Good fit for early growth phases when resources appear abundant."
            },
            advantages: {
              uz: "Kam parametr talab qiladi va boshlang‘ich tezlikni ko‘rsatadi.",
              en: "Requires fewer parameters and highlights early compounding."
            }
          },
          {
            familyId: "linear",
            title: { uz: "Model C: Chiziqli model", en: "Model C: Linear Model" },
            params: { a: v.P0, b: v.P0 * v.r },
            why: {
              uz: "Agar har vaqt birligida foiz emas, doimiy miqdor qo‘shilsa mos keladi.",
              en: "Useful contrast showing constant absolute growth."
            },
            advantages: {
              uz: "Minimal taqqoslash chizig‘i sifatida tushunarli.",
              en: "Simple reference baseline to contrast against accelerating growth."
            }
          }
        ],
        understanding: (v) => ({
          lead: {
            uz: `Ushbu taqqoslash bir xil boshlang‘ich nuqta (P₀ = ${fmt(v.P0)}) dan chiziqli, eksponensial va logistik o‘sish qanchalik farqlanishini ko‘rsatadi.`,
            en: `Comparing all three from P₀ = ${fmt(v.P0)} reveals how quickly exponential growth diverges from resource-limited logistic growth.`
          },
          steps: {
            uz: [
              { title: "1. Boshlang‘ich bosqich", text: "Dastlab uchala model bir-biriga yaqin ko‘rinishi mumkin." },
              { title: "2. Tezlashish", text: "Eksponensial modelda o‘sish tezligi miqdorning o‘ziga proporsional oshadi." },
              { title: "3. To‘yinish", text: `Logistik model P(t) = ${fmt(v.K)}/2 da eng tez o‘sadi, so‘ng K = ${fmt(v.K)} ga yaqinlashib sekinlashadi.` }
            ],
            en: [
              { title: "1. Early stage", text: "Near t = 0 all three models start together and can look similar." },
              { title: "2. Divergence", text: "Exponential growth keeps accelerating because rate scales with current size." },
              { title: "3. Saturation", text: `The logistic curve grows fastest at K/2 = ${fmt(v.K / 2)}, then levels off toward K = ${fmt(v.K)}.` }
            ]
          }
        })
      };
    }

    if (domain === "projectile") {
      return {
        domain,
        problemText: text,
        category: { uz: "Kinematika / Kvadratik modellashtirish", en: "Kinematics / Quadratic Modeling" },
        method: { uz: "Kvadratik tenglama (og‘irlik kuchi maydoni)", en: "Quadratic Equation (Constant Gravity)" },
        independent: { uz: "t — vaqt (soniya)", en: "t — time (seconds)" },
        dependent: { uz: "h(t) — balandlik (metr)", en: "h(t) — height (meters)" },
        constraints: { uz: "t ≥ 0; h(t) ≥ 0 (yerga tushguncha)", en: "t ≥ 0; h(t) ≥ 0 (before landing)" },
        assumptions: {
          uz: [
            "Havo qarshiligi kichik deb faraz qilinadi.",
            "Erkin tushish tezlanishi g ≈ 9.81 m/s² doimiy."
          ],
          en: [
            "Air resistance is neglected.",
            "Gravitational acceleration g ≈ 9.81 m/s² is constant."
          ]
        },
        approaches: {
          uz: ["Kvadratik kinematik tenglama: h(t) = h₀ + v₀t − ½gt²"],
          en: ["Quadratic kinematic equation: h(t) = h₀ + v₀t − ½gt²"]
        },
        inputs: [
          { key: "h0", label: { uz: "Boshlang‘ich balandlik h₀ (m)", en: "Initial height h₀ (m)" }, value: nums.length >= 1 ? nums[0] : null, status: nums.length >= 1 ? "user" : "unknown", illustrative: 1.5 },
          { key: "v0", label: { uz: "Boshlang‘ich tezlik v₀ (m/s)", en: "Initial velocity v₀ (m/s)" }, value: nums.length >= 2 ? nums[1] : null, status: nums.length >= 2 ? "user" : "unknown", illustrative: 18 }
        ],
        xLabel: { uz: "Vaqt t (s)", en: "Time t (s)" },
        yLabel: { uz: "Balandlik h (m)", en: "Height h (m)" },
        xDomain: [0, 4.2],
        buildModels: (v) => [
          {
            familyId: "quadratic",
            title: { uz: "Model A: Kvadratik traektoriya", en: "Model A: Quadratic Trajectory" },
            params: { a: -4.905, b: v.v0, c: v.h0 },
            why: {
              uz: "Doimiy tortishish tezlanishi tufayli bu muammo uchun yagona klassik aniq model.",
              en: "The single exact classical model under constant vertical gravity."
            },
            advantages: {
              uz: "Maksimal balandlik va uchish vaqtini aniq hisoblash mumkin.",
              en: "Directly yields peak height and flight time analytically."
            }
          }
        ],
        understanding: (v) => {
          const tPeak = v.v0 / 9.81;
          const hMax = v.h0 + (v.v0 * v.v0) / (2 * 9.81);
          return {
            lead: {
              uz: `To‘p taxminan t ≈ ${fmt(tPeak)} soniyada maksimal ${fmt(hMax)} metr balandlikka ko‘tariladi.`,
              en: `The object reaches a peak height of approximately ${fmt(hMax)} m at t ≈ ${fmt(tPeak)} s.`
            },
            steps: {
              uz: [
                { title: "1. Ko‘tarilish", text: "v₀·t hadi jismni yuqoriga olib chiqadi." },
                { title: "2. Gravitatsiya", text: "−4.905·t² hadi tezlikni kamaytirib, jismni pastga qaytaradi." }
              ],
              en: [
                { title: "1. Upward launch", text: "The linear v₀·t term drives the initial rise." },
                { title: "2. Gravity pulls back", text: "The −4.905·t² term slows the ascent and curves the path downward." }
              ]
            }
          };
        }
      };
    }

    if (domain === "periodic") {
      return {
        domain,
        problemText: text,
        category: { uz: "Davriy jarayonlar / Trigonometrik modellashtirish", en: "Periodic Phenomena / Trigonometric Modeling" },
        method: { uz: "Sinusoidal to‘lqin modeli", en: "Sinusoidal Harmonic Model" },
        independent: { uz: "t — oy (1 dan 12 gacha)", en: "t — month (1 to 12)" },
        dependent: { uz: "y(t) — o‘lchanayotgan ko‘rsatkich", en: "y(t) — measured value" },
        constraints: { uz: "Davr T = 12 oy (ω = π/6 ≈ 0.5236)", en: "Period T = 12 months (ω = π/6 ≈ 0.5236)" },
        assumptions: {
          uz: [
            "Mavsumiy sikl har yili bir xil shaklda takrorlanadi.",
            "Tasodifiy og‘ishlar va uzoq muddatli trend kiritilmagan."
          ],
          en: [
            "The seasonal cycle repeats smoothly each year.",
            "Random weather anomalies and long-term trends are omitted."
          ]
        },
        approaches: {
          uz: ["Trigonometrik (sinusoidal) model", "O‘rtacha darajani ko‘rsatuvchi chiziqli trend"],
          en: ["Trigonometric (sinusoidal) model", "Flat/linear average baseline"]
        },
        inputs: [
          { key: "C", label: { uz: "O‘rtacha yillik qiymat C", en: "Annual average C" }, value: null, status: "unknown", illustrative: 18 },
          { key: "A", label: { uz: "Mavsumiy tebranish amplitudasi A", en: "Seasonal amplitude A" }, value: null, status: "unknown", illustrative: 14 },
          { key: "phi", label: { uz: "Faza siljishi φ (rad)", en: "Phase shift φ (rad)" }, value: null, status: "unknown", illustrative: -1.57 }
        ],
        xLabel: { uz: "Oy (t)", en: "Month (t)" },
        yLabel: { uz: "Qiymat y(t)", en: "Value y(t)" },
        xDomain: [0, 24],
        buildModels: (v) => [
          {
            familyId: "trigonometric",
            title: { uz: "Model A: Sinusoidal mavsumiy model", en: "Model A: Sinusoidal Seasonal Model" },
            params: { A: v.A, w: 0.5236, phi: v.phi, C: v.C },
            why: {
              uz: "Yillik takrorlanadigan ko‘tarilish va pasayishlarni tabiiy ravishda aks ettiradi.",
              en: "Naturally represents smooth annual rises and falls."
            },
            advantages: {
              uz: "Eng yuqori va eng past oylarni aniq ko‘rsatadi.",
              en: "Highlights seasonal peaks, troughs, and average baseline clearly."
            }
          },
          {
            familyId: "linear",
            title: { uz: "Model B: O‘rtacha doimiy chiziq", en: "Model B: Constant Annual Average" },
            params: { a: v.C, b: 0 },
            why: {
              uz: "Mavsumiyliksiz o‘rtacha daraja bilan solishtirish uchun.",
              en: "Baseline comparison showing what the year looks like without seasonality."
            },
            advantages: {
              uz: "Yillik umumiy baholash uchun oddiy.",
              en: "Useful for quick annual averaging."
            }
          }
        ],
        understanding: (v) => ({
          lead: {
            uz: `Qiymat o‘rtacha ${fmt(v.C)} atrofida ${fmt(v.C - v.A)} dan ${fmt(v.C + v.A)} gacha tebranadi.`,
            en: `Values oscillate symmetrically around ${fmt(v.C)}, ranging from ${fmt(v.C - v.A)} to ${fmt(v.C + v.A)}.`
          },
          steps: {
            uz: [
              { title: "1. Amplituda", text: `A = ${fmt(v.A)} eng issiq/yuqori va eng past oy orasidagi yarim farqdir.` },
              { title: "2. Davr", text: "ω = π/6 ≈ 0.5236 bo‘lgani uchun to‘liq sikl 12 oyga teng." }
            ],
            en: [
              { title: "1. Amplitude", text: `A = ${fmt(v.A)} is half the swing between peak and trough months.` },
              { title: "2. Period", text: "Setting ω = π/6 ≈ 0.5236 locks the cycle to exactly 12 months." }
            ]
          }
        })
      };
    }

    // General change-over-time structured fallback
    return {
      domain: "general",
      problemText: text,
      category: { uz: "Umumiy o‘zgarish / Funksional modellashtirish", en: "General Rate-of-Change Modeling" },
      method: { uz: "Chiziqli, eksponensial va logistik oilalarni taqqoslash", en: "Comparative Functional Modeling" },
      independent: { uz: "x — kirish / vaqt o‘zgaruvchisi", en: "x — input / time variable" },
      dependent: { uz: "y — o‘rganilayotgan miqdor", en: "y — target quantity" },
      constraints: { uz: "x ≥ 0 (ko‘pchilik real jarayonlarda)", en: "x ≥ 0 (for typical forward scenarios)" },
      assumptions: {
        uz: [
          "Tizim uzluksiz funksiya orqali yetarlicha yaxshi ifodalanadi.",
          "Aniq domen tafsilotlari kiritilmagani sababli uchta klassik o‘sish oilasi taklif etildi."
        ],
        en: [
          "The quantity can be approximated by a smooth continuous function.",
          "Because no narrow physical law was detected, three classic functional families are offered."
        ]
      },
      approaches: {
        uz: ["Chiziqli model", "Eksponensial model", "Logistik model"],
        en: ["Linear model", "Exponential model", "Logistic model"]
      },
      inputs: [
        { key: "y0", label: { uz: "Boshlang‘ich qiymat y₀", en: "Initial value y₀" }, value: nums.length >= 1 ? nums[0] : null, status: nums.length >= 1 ? "user" : "unknown", illustrative: 10 },
        { key: "rate", label: { uz: "O‘zgarish tezligi / koeffitsient", en: "Rate coefficient" }, value: null, status: "unknown", illustrative: 0.25 },
        { key: "K", label: { uz: "Maksimal chegara K (logistik uchun)", en: "Upper bound K (for logistic)" }, value: null, status: "unknown", illustrative: 100 }
      ],
      xLabel: { uz: "x (vaqt / omil)", en: "x (time / input)" },
      yLabel: { uz: "y (natija)", en: "y (output)" },
      xDomain: [0, 18],
      buildModels: (v) => [
        {
          familyId: "linear",
          title: { uz: "Model A: Chiziqli model", en: "Model A: Linear Model" },
          params: { a: v.y0, b: v.y0 * v.rate },
          why: { uz: "Doimiy tezlik bilan o‘zgarish holatini tekshirish uchun.", en: "Tests the hypothesis of a constant rate of change." },
          advantages: { uz: "Oddiy va aniq talqin qilinadi.", en: "Simple and directly interpretable." }
        },
        {
          familyId: "exponential",
          title: { uz: "Model B: Eksponensial model", en: "Model B: Exponential Model" },
          params: { a: v.y0, b: v.rate },
          why: { uz: "O‘zgarish joriy miqdorga proporsional bo‘lganda mos keladi.", en: "Fits when rate of change scales proportionally with current size." },
          advantages: { uz: "Tez o‘sish yoki so‘nishni aniq ko‘rsatadi.", en: "Captures compounding growth or proportional decay." }
        },
        {
          familyId: "logistic",
          title: { uz: "Model C: Logistik model", en: "Model C: Logistic Model" },
          params: { K: Math.max(v.K, v.y0 + 5), P0: v.y0, r: Math.abs(v.rate) || 0.25 },
          why: { uz: "O‘sish yuqori chegara (K) bilan to‘xtatilganda mos keladi.", en: "Fits when growth naturally saturates toward a ceiling K." },
          advantages: { uz: "Cheksiz o‘sish xatosining oldini oladi.", en: "Prevents unrealistic unbounded forecasts." }
        }
      ],
      understanding: (v) => ({
        lead: {
          uz: `Ushbu uchta model oilasi bir xil boshlang‘ich qiymat (${fmt(v.y0)}) bilan o‘sishning turli ssenariylarini solishtirishga yordam beradi.`,
          en: `These three model families let you compare constant, unbounded, and bounded behavior from the same initial value (${fmt(v.y0)}).`
        },
        steps: {
          uz: [
            { title: "1. Chiziqli", text: "Har qadamda bir xil miqdor qo‘shiladi." },
            { title: "2. Eksponensial", text: "Har qadamda foizli tezlikda o‘sadi." },
            { title: "3. Logistik", text: `Yuqori chegara K = ${fmt(v.K)} ga yaqinlashganda sekinlashadi.` }
          ],
          en: [
            { title: "1. Linear", text: "Adds the same fixed increment each step." },
            { title: "2. Exponential", text: "Multiplies by a constant growth factor." },
            { title: "3. Logistic", text: `Slows down toward the upper limit K = ${fmt(v.K)}.` }
          ]
        }
      })
    };
  }

  /* --------------------------------------------------------------------------
     4. OPTIONAL AI API INTEGRATION POINT (Transparent & Documented)
     --------------------------------------------------------------------------
     To enable live LLM analysis, open the "AI / API" modal in the header and
     enter an OpenAI-compatible Chat Completions endpoint, model name, and key.
     If no key is saved, Mathora strictly uses Local Demo Mode above.
     -------------------------------------------------------------------------- */
  async function analyzeWithConfiguredAPI(problemText, apiConfig, lang) {
    const sysPrompt = `You are Mathora's mathematical modeling engine. Analyze the user's real-world problem and respond strictly in JSON with keys: category, method, independent, dependent, constraints, assumptions (array), approaches (array), summaryNote. Language: ${lang === "uz" ? "Uzbek (Latin)" : "English"}. Never invent real-world data.`;
    const res = await fetch(apiConfig.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiConfig.apiKey}`
      },
      body: JSON.stringify({
        model: apiConfig.model || "gpt-4o-mini",
        temperature: 0.2,
        messages: [
          { role: "system", content: sysPrompt },
          { role: "user", content: problemText }
        ]
      })
    });
    if (!res.ok) {
      throw new Error(`API HTTP ${res.status}`);
    }
    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content || "";
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("API response did not contain valid JSON.");
    return JSON.parse(jsonMatch[0]);
  }

  /* --------------------------------------------------------------------------
     5. SAFE MATH EXPRESSION COMPILER (For Custom Explorer Tab)
     -------------------------------------------------------------------------- */
  function compileCustomExpression(rawExpr) {
    const cleaned = rawExpr.trim().toLowerCase().replace(/\^/g, "**");
    if (!cleaned) throw new Error("Empty expression");
    // Allow only safe characters: letters, digits, operators, parens, dot, comma, whitespace
    if (/[^0-9a-z+\-*/().,\s]/.test(cleaned)) {
      throw new Error("Disallowed characters");
    }
    const allowedTokens = new Set(["x", "t", "sin", "cos", "tan", "exp", "ln", "log", "sqrt", "abs", "pi", "e", "pow"]);
    const words = cleaned.match(/[a-z]+/g) || [];
    for (const w of words) {
      if (!allowedTokens.has(w)) throw new Error(`Unknown token: ${w}`);
    }
    const jsBody = cleaned
      .replace(/\bln\b/g, "Math.log")
      .replace(/\blog\b/g, "Math.log10")
      .replace(/\bsin\b/g, "Math.sin")
      .replace(/\bcos\b/g, "Math.cos")
      .replace(/\btan\b/g, "Math.tan")
      .replace(/\bexp\b/g, "Math.exp")
      .replace(/\bsqrt\b/g, "Math.sqrt")
      .replace(/\babs\b/g, "Math.abs")
      .replace(/\bpow\b/g, "Math.pow")
      .replace(/\bpi\b/g, "Math.PI")
      .replace(/\be\b/g, "Math.E")
      .replace(/\bt\b/g, "x");

    const fn = new Function("x", `"use strict"; return (${jsBody});`);
    // Smoke test
    fn(1);
    return fn;
  }

  /* --------------------------------------------------------------------------
     6. APPLICATION STATE
     -------------------------------------------------------------------------- */
  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.lang) || "uz",
    theme: localStorage.getItem(STORAGE_KEYS.theme) || "light",
    savedModels: safeJsonParse(localStorage.getItem(STORAGE_KEYS.savedModels), []),
    profile: safeJsonParse(localStorage.getItem(STORAGE_KEYS.profile), null),
    apiConfig: safeJsonParse(localStorage.getItem(STORAGE_KEYS.apiConfig), null),

    // Problem-to-Model state
    currentAnalysis: null,
    resolvedParams: {},
    generatedModels: [],
    activeProblemModelIdx: 0,
    visibleProblemModels: [true, true, true],

    // Explorer state
    explorerTab: "family",
    explorerFamilyId: "logistic",
    explorerParams: {},
    customFn: null,

    // Compare state
    compareScenarios: [
      { id: "s1", familyId: "linear", params: { a: 10, b: 3 }, title: "Linear" },
      { id: "s2", familyId: "exponential", params: { a: 10, b: 0.14 }, title: "Exponential" },
      { id: "s3", familyId: "logistic", params: { K: 160, P0: 10, r: 0.28 }, title: "Logistic" }
    ],

    charts: {
      problem: null,
      explorer: null,
      compare: null
    }
  };

  /* --------------------------------------------------------------------------
     7. UTILITIES
     -------------------------------------------------------------------------- */
  function safeJsonParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
  }

  function fmt(num) {
    if (typeof num !== "number" || !Number.isFinite(num)) return "—";
    const rounded = Math.round(num * 100) / 100;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/\.?0+$/, "");
  }

  function t(key, vars = {}) {
    const dict = I18N[state.lang] || I18N.uz;
    let str = dict[key] ?? I18N.en[key] ?? key;
    Object.entries(vars).forEach(([k, v]) => { str = str.replaceAll(`{${k}}`, v); });
    return str;
  }

  function renderMath(el, latex, displayMode = false) {
    if (!el) return;
    if (window.katex && typeof window.katex.render === "function") {
      try {
        window.katex.render(latex, el, { displayMode, throwOnError: false });
        return;
      } catch {
        // Fallback below
      }
    }
    el.textContent = latex.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1)/($2)").replace(/\\/g, "");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function getChartColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      grid: cs.getPropertyValue("--chart-grid").trim() || "rgba(22,101,52,0.08)",
      tick: cs.getPropertyValue("--chart-tick").trim() || "#4b6559"
    };
  }

  function samplePoints(evalFn, xMin, xMax, steps = 140) {
    const pts = [];
    const dx = (xMax - xMin) / steps;
    for (let i = 0; i <= steps; i++) {
      const x = xMin + i * dx;
      let y = null;
      try {
        const val = evalFn(x);
        if (typeof val === "number" && Number.isFinite(val) && Math.abs(val) < 1e7) {
          y = val;
        }
      } catch { y = null; }
      pts.push({ x: Number(x.toFixed(4)), y });
    }
    return pts;
  }

  function makeZoomOptions() {
    if (!window.ChartZoom && !Chart.registry.plugins.get("zoom")) return {};
    return {
      zoom: {
        zoom: { wheel: { enabled: true }, pinch: { enabled: true }, mode: "xy" },
        pan: { enabled: true, mode: "xy" }
      }
    };
  }

  function buildChartConfig(datasets, xLabel, yLabel) {
    const c = getChartColors();
    return {
      type: "line",
      data: { datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "nearest", axis: "x", intersect: false },
        parsing: false,
        plugins: {
          legend: {
            position: "top",
            labels: { color: c.tick, usePointStyle: true, font: { family: "Inter, sans-serif", size: 12, weight: "600" } }
          },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: (${fmt(ctx.parsed.x)}, ${fmt(ctx.parsed.y)})`
            }
          },
          ...makeZoomOptions()
        },
        scales: {
          x: {
            type: "linear",
            title: { display: true, text: xLabel, color: c.tick, font: { weight: "600" } },
            grid: { color: c.grid },
            ticks: { color: c.tick }
          },
          y: {
            type: "linear",
            title: { display: true, text: yLabel, color: c.tick, font: { weight: "600" } },
            grid: { color: c.grid },
            ticks: { color: c.tick }
          }
        }
      }
    };
  }

  /* --------------------------------------------------------------------------
     8. NAVIGATION, THEME, LANGUAGE & MODALS
     -------------------------------------------------------------------------- */
  function navigateTo(viewId) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById(`view-${viewId}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === viewId);
    });

    closeMobileSidebar();

    if (viewId === "explorer") renderExplorer();
    if (viewId === "compare") renderCompare();
    if (viewId === "saved") renderSavedModels();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.remove("show");
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    // Refresh visible charts to match grid/tick theme colors
    if (state.generatedModels.length) renderProblemChart();
    if (document.getElementById("view-explorer").classList.contains("active")) renderExplorerChart();
    if (document.getElementById("view-compare").classList.contains("active")) renderCompareChart();
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    localStorage.setItem(STORAGE_KEYS.lang, lang);

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (val.includes("<strong>")) el.innerHTML = val;
      else el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    updateModeUI();
    updateProfileUI();
    renderMethodsLists();
    renderExampleChips();
    populateExplorerSelect();

    if (state.currentAnalysis) {
      renderAnalysis();
      renderMissingInputs();
      if (state.generatedModels.length) {
        renderGeneratedModels();
        renderProblemChart();
      }
    }
    if (document.getElementById("view-explorer").classList.contains("active")) renderExplorer();
    if (document.getElementById("view-compare").classList.contains("active")) renderCompare();
    if (document.getElementById("view-saved").classList.contains("active")) renderSavedModels();
  }

  function updateModeUI() {
    const hasApi = !!(state.apiConfig && state.apiConfig.endpoint && state.apiConfig.apiKey);
    const modeText = document.getElementById("modeStatusText");
    const notice = document.getElementById("modeNoticeBanner");
    if (modeText) modeText.textContent = t(hasApi ? "mode.apiShort" : "mode.localShort");
    if (notice) {
      const textDiv = notice.querySelector(".notice-text");
      if (textDiv) textDiv.innerHTML = t(hasApi ? "problem.apiNotice" : "problem.localNotice");
    }
  }

  function updateProfileUI() {
    const nameEl = document.getElementById("profileNameDisplay");
    const fieldEl = document.getElementById("profileFieldDisplay");
    const avatarEl = document.getElementById("profileAvatar");
    if (state.profile && state.profile.name) {
      nameEl.textContent = state.profile.name;
      fieldEl.textContent = state.profile.field || t("profile.addHint");
      avatarEl.textContent = state.profile.name.trim()[0].toUpperCase();
    } else {
      nameEl.textContent = t("profile.guest");
      fieldEl.textContent = t("profile.addHint");
      avatarEl.textContent = "M";
    }
  }

  function updateSavedBadge() {
    const badge = document.getElementById("savedCountBadge");
    if (badge) badge.textContent = String(state.savedModels.length);
  }

  function renderMethodsLists() {
    const items = METHODS_LIST[state.lang] || METHODS_LIST.uz;
    const chips = document.getElementById("homeMethodsChips");
    if (chips) chips.innerHTML = items.map((m) => `<span class="method-chip">${m}</span>`).join("");
    const aboutList = document.getElementById("aboutMethodsList");
    if (aboutList) aboutList.innerHTML = items.map((m) => `<li>${m}</li>`).join("");
  }

  function renderExampleChips() {
    const wrap = document.getElementById("exampleChipsContainer");
    if (!wrap) return;
    wrap.innerHTML = "";
    EXAMPLES.forEach((ex) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "example-chip";
      btn.textContent = ex.label[state.lang];
      btn.addEventListener("click", () => {
        document.getElementById("problemInput").value = ex.text[state.lang];
        document.getElementById("problemError").hidden = true;
      });
      wrap.appendChild(btn);
    });
  }

  /* --------------------------------------------------------------------------
     9. PROBLEM TO MODEL WORKFLOW
     -------------------------------------------------------------------------- */
  async function handleAnalyzeProblem() {
    const text = document.getElementById("problemInput").value.trim();
    const errEl = document.getElementById("problemError");
    errEl.hidden = true;

    if (text.length < 12) {
      errEl.textContent = t("problem.errEmpty");
      errEl.hidden = false;
      return;
    }

    const analysis = buildLocalAnalysis(text, state.lang);

    // Optional live API enhancement if user configured an API key
    if (state.apiConfig && state.apiConfig.endpoint && state.apiConfig.apiKey) {
      const analyzeBtn = document.getElementById("analyzeBtn");
      analyzeBtn.disabled = true;
      try {
        const apiResult = await analyzeWithConfiguredAPI(text, state.apiConfig, state.lang);
        if (apiResult.category) analysis.category = { uz: apiResult.category, en: apiResult.category };
        if (apiResult.method) analysis.method = { uz: apiResult.method, en: apiResult.method };
        if (apiResult.independent) analysis.independent = { uz: apiResult.independent, en: apiResult.independent };
        if (apiResult.dependent) analysis.dependent = { uz: apiResult.dependent, en: apiResult.dependent };
        if (apiResult.constraints) analysis.constraints = { uz: apiResult.constraints, en: apiResult.constraints };
        if (Array.isArray(apiResult.assumptions) && apiResult.assumptions.length) {
          analysis.assumptions = { uz: apiResult.assumptions, en: apiResult.assumptions };
        }
        if (Array.isArray(apiResult.approaches) && apiResult.approaches.length) {
          analysis.approaches = { uz: apiResult.approaches, en: apiResult.approaches };
        }
      } catch (err) {
        errEl.textContent = `AI API error (${err.message}). Using local analysis engine instead.`;
        errEl.hidden = false;
      } finally {
        analyzeBtn.disabled = false;
      }
    }

    state.currentAnalysis = analysis;
    state.generatedModels = [];
    document.getElementById("modelsSection").hidden = true;
    document.getElementById("analysisSection").hidden = false;

    renderAnalysis();
    renderMissingInputs();
    document.getElementById("analysisSection").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderAnalysis() {
    const a = state.currentAnalysis;
    if (!a) return;

    document.getElementById("analysisCategoryBadge").textContent = a.category[state.lang];
    const known = a.inputs.filter((i) => i.status === "user").map((i) => `${i.label[state.lang]} = ${i.value}`);
    const unknown = a.inputs.filter((i) => i.status !== "user").map((i) => i.label[state.lang]);

    const grid = document.getElementById("analysisGrid");
    const items = [
      { label: t("analysis.method"), value: a.method[state.lang] },
      { label: t("analysis.indepVar"), value: a.independent[state.lang] },
      { label: t("analysis.depVar"), value: a.dependent[state.lang] },
      { label: t("analysis.knownParams"), value: known.length ? known.join("; ") : t("analysis.noneProvided") },
      { label: t("analysis.unknownParams"), value: unknown.length ? unknown.join("; ") : "—" },
      { label: t("analysis.constraints"), value: a.constraints[state.lang] }
    ];
    grid.innerHTML = items.map((it) => `
      <div class="analysis-item">
        <div class="analysis-item-label">${it.label}</div>
        <div class="analysis-item-value">${it.value}</div>
      </div>
    `).join("");

    document.getElementById("analysisAssumptionsList").innerHTML = a.assumptions[state.lang].map((x) => `<li>${x}</li>`).join("");
    document.getElementById("analysisApproachesList").innerHTML = a.approaches[state.lang].map((x) => `<li>${x}</li>`).join("");
  }

  function renderMissingInputs() {
    const a = state.currentAnalysis;
    if (!a) return;
    const container = document.getElementById("missingParamInputs");
    container.innerHTML = "";
    document.getElementById("missingError").hidden = true;

    a.inputs.forEach((inp) => {
      const badgeClass = inp.status === "user" ? "badge-user" : inp.status === "illustrative" ? "badge-illustrative" : "badge-unknown";
      const badgeText = inp.status === "user" ? t("badge.user") : inp.status === "illustrative" ? t("badge.illustrative") : t("badge.unknown");
      const valStr = inp.value !== null && inp.value !== undefined ? String(inp.value) : "";

      const card = document.createElement("div");
      card.className = "param-field-card";
      card.innerHTML = `
        <div class="param-field-top">
          <label for="inp_${inp.key}">${inp.label[state.lang]}</label>
          <span class="val-badge ${badgeClass}">${badgeText}</span>
        </div>
        <input type="number" step="any" class="num-input" id="inp_${inp.key}" data-key="${inp.key}" value="${valStr}" placeholder="${inp.illustrative}" />
      `;
      card.querySelector("input").addEventListener("input", (e) => {
        const raw = e.target.value.trim();
        if (raw === "") {
          inp.value = null;
          inp.status = "unknown";
        } else {
          inp.value = parseFloat(raw);
          inp.status = "user";
        }
        const badge = card.querySelector(".val-badge");
        badge.className = `val-badge ${inp.status === "user" ? "badge-user" : "badge-unknown"}`;
        badge.textContent = t(inp.status === "user" ? "badge.user" : "badge.unknown");
      });
      container.appendChild(card);
    });
  }

  function fillIllustrativeValues() {
    if (!state.currentAnalysis) return;
    state.currentAnalysis.inputs.forEach((inp) => {
      if (inp.value === null || !Number.isFinite(inp.value)) {
        inp.value = inp.illustrative;
        inp.status = "illustrative";
      }
    });
    renderMissingInputs();
    renderAnalysis();
  }

  function handleGenerateModels() {
    const a = state.currentAnalysis;
    if (!a) return;
    const errEl = document.getElementById("missingError");
    errEl.hidden = true;

    const values = {};
    for (const inp of a.inputs) {
      if (inp.value === null || inp.value === undefined) {
        errEl.textContent = t("missing.errIncomplete");
        errEl.hidden = false;
        return;
      }
      if (!Number.isFinite(Number(inp.value))) {
        errEl.textContent = t("missing.errInvalidNum");
        errEl.hidden = false;
        return;
      }
      values[inp.key] = Number(inp.value);
    }

    state.resolvedParams = values;
    state.generatedModels = a.buildModels(values).map((m, idx) => ({
      ...m,
      idx,
      params: { ...m.params }
    }));
    state.activeProblemModelIdx = 0;
    state.visibleProblemModels = state.generatedModels.map(() => true);

    renderAnalysis();
    renderGeneratedModels();
    renderProblemChart();
    renderProblemSliders();

    document.getElementById("modelsSection").hidden = false;
    document.getElementById("modelsSection").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderGeneratedModels() {
    const a = state.currentAnalysis;
    if (!a || !state.generatedModels.length) return;

    document.getElementById("modelsCountNote").textContent = t("models.countMsg", { n: state.generatedModels.length });
    const wrap = document.getElementById("modelsCardsContainer");
    wrap.innerHTML = "";

    state.generatedModels.forEach((m, idx) => {
      const fam = MODEL_FAMILIES[m.familyId];
      const color = SERIES_COLORS[idx % SERIES_COLORS.length];
      const card = document.createElement("article");
      card.className = `model-card ${idx === state.activeProblemModelIdx ? "active-model" : ""}`;

      const varsHtml = fam.params.map((p) => `<li><code>${p.label}</code>: ${p.desc[state.lang]} (= ${fmt(m.params[p.key])})</li>`).join("");

      card.innerHTML = `
        <div class="model-card-header">
          <div>
            <h3><span class="model-color-dot" style="background:${color.border}"></span>${m.title[state.lang]}</h3>
            <span class="muted" style="font-size:0.78rem">${fam.name[state.lang]}</span>
          </div>
        </div>
        <div class="formula-box">
          <div class="formula-render" id="mFormula_${idx}"></div>
        </div>
        <div class="model-meta-block"><strong>${t("models.when")}:</strong> ${m.why[state.lang]}</div>
        <div class="model-meta-block">
          <strong>${t("models.variables")}:</strong>
          <ul class="clean-list">${varsHtml}</ul>
        </div>
        <div class="pros-cons-grid">
          <div class="pc-box"><strong>${t("models.advantages")}</strong>${m.advantages[state.lang]}</div>
          <div class="pc-box"><strong>${t("models.limitations")}</strong>${fam.limitation[state.lang]}</div>
        </div>
        <div class="model-card-actions">
          <button class="btn btn-sm ${idx === state.activeProblemModelIdx ? "btn-primary" : "btn-soft"}" data-act="select">${t("models.selectGraph")}</button>
          <button class="btn btn-sm btn-outline" data-act="explore">${t("models.openExplorer")}</button>
          <button class="btn btn-sm btn-ghost" data-act="save">${t("actions.saveModel")}</button>
        </div>
      `;

      card.querySelector('[data-act="select"]').addEventListener("click", () => {
        state.activeProblemModelIdx = idx;
        renderGeneratedModels();
        renderProblemSliders();
      });
      card.querySelector('[data-act="explore"]').addEventListener("click", () => {
        state.explorerTab = "family";
        state.explorerFamilyId = m.familyId;
        state.explorerParams = { ...m.params };
        document.getElementById("expXMin").value = a.xDomain[0];
        document.getElementById("expXMax").value = a.xDomain[1];
        navigateTo("explorer");
      });
      card.querySelector('[data-act="save"]').addEventListener("click", () => {
        saveModelToStorage({
          title: m.title[state.lang],
          familyId: m.familyId,
          params: { ...m.params },
          xDomain: [...a.xDomain],
          problemText: a.problemText
        });
      });

      wrap.appendChild(card);
      renderMath(card.querySelector(`#mFormula_${idx}`), fam.liveLatex(m.params), true);
    });

    // Understanding the Model
    const u = a.understanding(state.resolvedParams);
    document.getElementById("understandingLead").textContent = u.lead[state.lang];
    document.getElementById("understandingSteps").innerHTML = u.steps[state.lang].map((s) => `
      <div class="u-step">
        <div class="u-step-num">${s.title}</div>
        <p>${s.text}</p>
      </div>
    `).join("");

    // Overlay Toggles
    const toggles = document.getElementById("problemOverlayToggles");
    toggles.innerHTML = "";
    state.generatedModels.forEach((m, idx) => {
      const color = SERIES_COLORS[idx % SERIES_COLORS.length];
      const lbl = document.createElement("label");
      lbl.className = "overlay-toggle";
      lbl.innerHTML = `<input type="checkbox" ${state.visibleProblemModels[idx] ? "checked" : ""} /><span class="model-color-dot" style="background:${color.border};margin:0"></span><span>${m.title[state.lang]}</span>`;
      lbl.querySelector("input").addEventListener("change", (e) => {
        state.visibleProblemModels[idx] = e.target.checked;
        renderProblemChart();
      });
      toggles.appendChild(lbl);
    });
  }

  function renderProblemChart() {
    const a = state.currentAnalysis;
    if (!a || !state.generatedModels.length) return;
    const canvas = document.getElementById("problemChart");
    const datasets = [];

    state.generatedModels.forEach((m, idx) => {
      if (!state.visibleProblemModels[idx]) return;
      const fam = MODEL_FAMILIES[m.familyId];
      const color = SERIES_COLORS[idx % SERIES_COLORS.length];
      datasets.push({
        label: m.title[state.lang],
        data: samplePoints((x) => fam.eval(x, m.params), a.xDomain[0], a.xDomain[1]),
        borderColor: color.border,
        backgroundColor: color.bg,
        borderWidth: 2.8,
        borderDash: color.dash,
        pointRadius: 0,
        tension: 0.15,
        spanGaps: true
      });
    });

    if (state.charts.problem) state.charts.problem.destroy();
    state.charts.problem = new Chart(canvas, buildChartConfig(datasets, a.xLabel[state.lang], a.yLabel[state.lang]));
  }

  function renderProblemSliders() {
    const m = state.generatedModels[state.activeProblemModelIdx];
    if (!m) return;
    const fam = MODEL_FAMILIES[m.familyId];
    document.getElementById("activeGraphModelTitle").textContent = `${t("graph.controlsTitle")}: ${m.title[state.lang]}`;
    const wrap = document.getElementById("problemSlidersGrid");
    wrap.innerHTML = "";

    fam.params.forEach((p) => {
      const val = m.params[p.key];
      const dynamicMin = Math.min(p.min, Math.floor(val - Math.abs(val) * 0.5 - 5));
      const dynamicMax = Math.max(p.max, Math.ceil(val + Math.abs(val) * 0.5 + 5));

      const ctrl = document.createElement("div");
      ctrl.className = "slider-control";
      ctrl.innerHTML = `
        <div class="slider-top">
          <span>${p.label} — ${p.desc[state.lang]}</span>
          <input type="number" step="${p.step}" value="${fmt(val)}" />
        </div>
        <input type="range" min="${dynamicMin}" max="${dynamicMax}" step="${p.step}" value="${val}" />
      `;
      const numInp = ctrl.querySelector('input[type="number"]');
      const rngInp = ctrl.querySelector('input[type="range"]');

      const updateVal = (next) => {
        if (!Number.isFinite(next)) return;
        m.params[p.key] = next;
        numInp.value = fmt(next);
        rngInp.value = next;
        const fEl = document.getElementById(`mFormula_${state.activeProblemModelIdx}`);
        if (fEl) renderMath(fEl, fam.liveLatex(m.params), true);
        renderProblemChart();
      };

      rngInp.addEventListener("input", () => updateVal(parseFloat(rngInp.value)));
      numInp.addEventListener("input", () => updateVal(parseFloat(numInp.value)));
      wrap.appendChild(ctrl);
    });
  }

  /* --------------------------------------------------------------------------
     10. MODEL EXPLORER
     -------------------------------------------------------------------------- */
  function populateExplorerSelect() {
    const sel = document.getElementById("explorerFamilySelect");
    if (!sel) return;
    sel.innerHTML = Object.values(MODEL_FAMILIES)
      .map((f) => `<option value="${f.id}" ${f.id === state.explorerFamilyId ? "selected" : ""}>${f.name[state.lang]}</option>`)
      .join("");
  }

  function ensureExplorerParams(familyId) {
    const fam = MODEL_FAMILIES[familyId];
    const next = {};
    fam.params.forEach((p) => {
      next[p.key] = state.explorerParams[p.key] !== undefined ? state.explorerParams[p.key] : p.default;
    });
    state.explorerParams = next;
  }

  function renderExplorer() {
    populateExplorerSelect();
    const isFamily = state.explorerTab === "family";
    document.getElementById("explorerFamilyPanel").hidden = !isFamily;
    document.getElementById("explorerCustomPanel").hidden = isFamily;
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.explorerTab === state.explorerTab);
    });

    if (isFamily) {
      const fam = MODEL_FAMILIES[state.explorerFamilyId];
      ensureExplorerParams(fam.id);
      renderMath(document.getElementById("explorerSymbolicFormula"), fam.symbolicLatex, true);
      renderMath(document.getElementById("explorerLiveFormula"), fam.liveLatex(state.explorerParams), true);
      document.getElementById("explorerChartTitle").textContent = fam.name[state.lang];
      document.getElementById("explorerEffectText").textContent = fam.explainEffect(state.explorerParams, state.lang);

      const sWrap = document.getElementById("explorerSlidersContainer");
      sWrap.innerHTML = "";
      fam.params.forEach((p) => {
        const val = state.explorerParams[p.key];
        const min = Math.min(p.min, val);
        const max = Math.max(p.max, val);
        const div = document.createElement("div");
        div.className = "slider-control";
        div.innerHTML = `
          <div class="slider-top">
            <span>${p.label} — ${p.desc[state.lang]}</span>
            <input type="number" step="${p.step}" value="${fmt(val)}" />
          </div>
          <input type="range" min="${min}" max="${max}" step="${p.step}" value="${val}" />
        `;
        const num = div.querySelector('input[type="number"]');
        const rng = div.querySelector('input[type="range"]');
        const apply = (next) => {
          if (!Number.isFinite(next)) return;
          state.explorerParams[p.key] = next;
          num.value = fmt(next);
          rng.value = next;
          renderMath(document.getElementById("explorerLiveFormula"), fam.liveLatex(state.explorerParams), true);
          document.getElementById("explorerEffectText").textContent = fam.explainEffect(state.explorerParams, state.lang);
          renderExplorerChart();
        };
        rng.addEventListener("input", () => apply(parseFloat(rng.value)));
        num.addEventListener("input", () => apply(parseFloat(num.value)));
        sWrap.appendChild(div);
      });
    } else {
      document.getElementById("explorerChartTitle").textContent = "f(x) = " + document.getElementById("customExprInput").value.trim();
    }

    renderExplorerChart();
  }

  function renderExplorerChart() {
    const canvas = document.getElementById("explorerChart");
    let datasets = [];
    if (state.explorerTab === "family") {
      const fam = MODEL_FAMILIES[state.explorerFamilyId];
      const xMin = parseFloat(document.getElementById("expXMin").value) || 0;
      const xMax = parseFloat(document.getElementById("expXMax").value) || 10;
      if (xMin >= xMax) return;
      datasets.push({
        label: fam.name[state.lang],
        data: samplePoints((x) => fam.eval(x, state.explorerParams), xMin, xMax),
        borderColor: SERIES_COLORS[0].border,
        backgroundColor: SERIES_COLORS[0].bg,
        borderWidth: 3,
        pointRadius: 0,
        tension: 0.15,
        spanGaps: true
      });
    } else {
      const errEl = document.getElementById("customExprError");
      errEl.hidden = true;
      const expr = document.getElementById("customExprInput").value;
      const xMin = parseFloat(document.getElementById("customXMin").value);
      const xMax = parseFloat(document.getElementById("customXMax").value);
      if (!Number.isFinite(xMin) || !Number.isFinite(xMax) || xMin >= xMax) {
        errEl.textContent = t("explorer.errDomain");
        errEl.hidden = false;
        return;
      }
      try {
        const fn = compileCustomExpression(expr);
        state.customFn = fn;
        document.getElementById("explorerChartTitle").textContent = `f(x) = ${expr.trim()}`;
        document.getElementById("explorerEffectText").textContent =
          state.lang === "uz"
            ? `Erkin tenglama x ∈ [${fmt(xMin)}, ${fmt(xMax)}] oraliqda muvaffaqiyatli chizildi.`
            : `Custom expression plotted over x ∈ [${fmt(xMin)}, ${fmt(xMax)}].`;
        datasets.push({
          label: `f(x) = ${expr.trim()}`,
          data: samplePoints(fn, xMin, xMax, 200),
          borderColor: SERIES_COLORS[1].border,
          backgroundColor: SERIES_COLORS[1].bg,
          borderWidth: 2.8,
          pointRadius: 0,
          tension: 0.12,
          spanGaps: false
        });
      } catch {
        errEl.textContent = t("explorer.errExpr");
        errEl.hidden = false;
        return;
      }
    }

    if (state.charts.explorer) state.charts.explorer.destroy();
    state.charts.explorer = new Chart(canvas, buildChartConfig(datasets, "x", "y"));
  }

  /* --------------------------------------------------------------------------
     11. COMPARE MODELS
     -------------------------------------------------------------------------- */
  function renderCompare() {
    const grid = document.getElementById("compareScenariosGrid");
    grid.innerHTML = "";

    state.compareScenarios.forEach((sc, idx) => {
      const fam = MODEL_FAMILIES[sc.familyId];
      const color = SERIES_COLORS[idx % SERIES_COLORS.length];
      const card = document.createElement("div");
      card.className = "scenario-card";
      card.style.borderTop = `4px solid ${color.border}`;

      const options = Object.values(MODEL_FAMILIES)
        .map((f) => `<option value="${f.id}" ${f.id === sc.familyId ? "selected" : ""}>${f.name[state.lang]}</option>`)
        .join("");

      const paramFields = fam.params.map((p) => `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;margin-top:0.35rem;">
          <label style="font-size:0.8rem;font-weight:600">${p.label}</label>
          <input type="number" step="${p.step}" class="num-input num-input-sm" data-pkey="${p.key}" value="${fmt(sc.params[p.key] ?? p.default)}" />
        </div>
      `).join("");

      card.innerHTML = `
        <div class="scenario-header">
          <span style="font-weight:700;font-size:0.9rem"><span class="model-color-dot" style="background:${color.border}"></span>S${idx + 1}</span>
          ${state.compareScenarios.length > 1 ? `<button class="btn btn-ghost btn-sm" data-remove="${idx}" type="button">✕</button>` : ""}
        </div>
        <select class="select-input" data-family="${idx}">${options}</select>
        <div>${paramFields}</div>
        <div class="formula-box" style="padding:0.55rem">
          <div class="formula-render" id="cmpFormula_${idx}" style="font-size:0.92rem"></div>
        </div>
      `;

      card.querySelector(`[data-family="${idx}"]`).addEventListener("change", (e) => {
        const nextFam = MODEL_FAMILIES[e.target.value];
        const nextParams = {};
        nextFam.params.forEach((p) => { nextParams[p.key] = p.default; });
        sc.familyId = nextFam.id;
        sc.params = nextParams;
        sc.title = nextFam.name[state.lang];
        renderCompare();
      });

      card.querySelectorAll("[data-pkey]").forEach((inp) => {
        inp.addEventListener("input", () => {
          const val = parseFloat(inp.value);
          if (!Number.isFinite(val)) return;
          sc.params[inp.dataset.pkey] = val;
          renderMath(card.querySelector(`#cmpFormula_${idx}`), MODEL_FAMILIES[sc.familyId].liveLatex(sc.params), false);
          renderCompareChart();
          renderCompareTable();
        });
      });

      const remBtn = card.querySelector("[data-remove]");
      if (remBtn) {
        remBtn.addEventListener("click", () => {
          state.compareScenarios.splice(idx, 1);
          renderCompare();
        });
      }

      grid.appendChild(card);
      renderMath(card.querySelector(`#cmpFormula_${idx}`), fam.liveLatex(sc.params), false);
    });

    renderCompareChart();
    renderCompareTable();
  }

  function renderCompareChart() {
    const xMax = Math.max(1, parseFloat(document.getElementById("compareXMax").value) || 20);
    const canvas = document.getElementById("compareChart");
    const datasets = state.compareScenarios.map((sc, idx) => {
      const fam = MODEL_FAMILIES[sc.familyId];
      const color = SERIES_COLORS[idx % SERIES_COLORS.length];
      return {
        label: `S${idx + 1}: ${fam.name[state.lang]}`,
        data: samplePoints((x) => fam.eval(x, sc.params), 0, xMax),
        borderColor: color.border,
        backgroundColor: color.bg,
        borderWidth: 2.8,
        borderDash: color.dash,
        pointRadius: 0,
        tension: 0.15,
        spanGaps: true
      };
    });

    if (state.charts.compare) state.charts.compare.destroy();
    state.charts.compare = new Chart(canvas, buildChartConfig(datasets, "x", "y"));
  }

  function renderCompareTable() {
    const probeX = parseFloat(document.getElementById("compareProbeX").value) || 0;
    const xMax = Math.max(1, parseFloat(document.getElementById("compareXMax").value) || 20);
    const table = document.getElementById("compareTable");

    const rows = state.compareScenarios.map((sc, idx) => {
      const fam = MODEL_FAMILIES[sc.familyId];
      const color = SERIES_COLORS[idx % SERIES_COLORS.length];
      const yProbe = fam.eval(probeX, sc.params);
      const yEnd = fam.eval(xMax, sc.params);
      return `
        <tr>
          <td><span class="model-color-dot" style="background:${color.border}"></span><strong>S${idx + 1}:</strong> ${fam.name[state.lang]}</td>
          <td class="mono" style="font-size:0.8rem" id="tblF_${idx}"></td>
          <td class="num">${fmt(yProbe)}</td>
          <td class="num">${fmt(yEnd)}</td>
          <td>${fam.limitation[state.lang]}</td>
        </tr>
      `;
    }).join("");

    table.innerHTML = `
      <thead>
        <tr>
          <th>${t("compare.colScenario")}</th>
          <th>${t("compare.colFormula")}</th>
          <th class="num">${t("compare.colProbe")} (x=${fmt(probeX)})</th>
          <th class="num">${t("compare.colProbe")} (x=${fmt(xMax)})</th>
          <th>${t("compare.colLimit")}</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    `;

    state.compareScenarios.forEach((sc, idx) => {
      const fam = MODEL_FAMILIES[sc.familyId];
      renderMath(table.querySelector(`#tblF_${idx}`), fam.liveLatex(sc.params), false);
    });
  }

  /* --------------------------------------------------------------------------
     12. MY MODELS (localStorage CRUD)
     -------------------------------------------------------------------------- */
  function saveModelToStorage(entry) {
    const record = {
      id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString().slice(0, 10),
      ...entry
    };
    state.savedModels.unshift(record);
    localStorage.setItem(STORAGE_KEYS.savedModels, JSON.stringify(state.savedModels));
    updateSavedBadge();
    showToast(t("saved.savedToast"));
  }

  function renderSavedModels() {
    const wrap = document.getElementById("savedModelsContainer");
    if (!state.savedModels.length) {
      wrap.innerHTML = `
        <div class="empty-state">
          <h3>${t("saved.emptyTitle")}</h3>
          <p class="muted">${t("saved.emptyDesc")}</p>
          <button class="btn btn-primary" type="button" id="emptyStartBtn">${t("home.startBtn")}</button>
        </div>
      `;
      document.getElementById("emptyStartBtn").addEventListener("click", () => navigateTo("problem"));
      return;
    }

    wrap.innerHTML = "";
    state.savedModels.forEach((rec) => {
      const fam = MODEL_FAMILIES[rec.familyId];
      if (!fam) return;
      const card = document.createElement("article");
      card.className = "card model-card";
      card.innerHTML = `
        <div class="model-card-header">
          <div>
            <h3>${rec.title}</h3>
            <span class="muted" style="font-size:0.78rem">${fam.name[state.lang]} · ${rec.createdAt}</span>
          </div>
        </div>
        <div class="formula-box">
          <div class="formula-render" id="svF_${rec.id}"></div>
        </div>
        ${rec.problemText ? `<p class="muted" style="font-size:0.82rem;margin:0">${rec.problemText}</p>` : ""}
        <div class="model-card-actions">
          <button class="btn btn-primary btn-sm" data-open="1">${t("actions.reopen")}</button>
          <button class="btn btn-outline btn-sm" data-cmp="1">${t("actions.addToCompare")}</button>
          <button class="btn btn-danger btn-sm" data-del="1">${t("actions.delete")}</button>
        </div>
      `;

      card.querySelector("[data-open]").addEventListener("click", () => {
        state.explorerTab = "family";
        state.explorerFamilyId = rec.familyId;
        state.explorerParams = { ...rec.params };
        if (rec.xDomain) {
          document.getElementById("expXMin").value = rec.xDomain[0];
          document.getElementById("expXMax").value = rec.xDomain[1];
        }
        navigateTo("explorer");
      });
      card.querySelector("[data-cmp]").addEventListener("click", () => {
        addScenarioToCompare(rec.familyId, rec.params);
      });
      card.querySelector("[data-del]").addEventListener("click", () => {
        state.savedModels = state.savedModels.filter((x) => x.id !== rec.id);
        localStorage.setItem(STORAGE_KEYS.savedModels, JSON.stringify(state.savedModels));
        updateSavedBadge();
        renderSavedModels();
        showToast(t("saved.deletedToast"));
      });

      wrap.appendChild(card);
      renderMath(card.querySelector(`#svF_${rec.id}`), fam.liveLatex(rec.params), true);
    });
  }

  function addScenarioToCompare(familyId, params) {
    if (state.compareScenarios.length >= 3) {
      showToast(t("compare.maxToast"));
      return;
    }
    state.compareScenarios.push({
      id: `s_${Date.now()}`,
      familyId,
      params: { ...params },
      title: MODEL_FAMILIES[familyId].name[state.lang]
    });
    showToast(t("compare.addedToast"));
  }

  /* --------------------------------------------------------------------------
     13. EVENT BINDINGS & INITIALIZATION
     -------------------------------------------------------------------------- */
  function bindEvents() {
    // Navigation buttons
    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        navigateTo(el.dataset.nav);
      });
    });

    // Mobile Sidebar
    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.add("open");
      document.getElementById("sidebarBackdrop").classList.add("show");
    });
    document.getElementById("mobileCloseBtn").addEventListener("click", closeMobileSidebar);
    document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

    // Language Switcher
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    // Theme Switcher
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    // Problem to Model Actions
    document.getElementById("analyzeBtn").addEventListener("click", handleAnalyzeProblem);
    document.getElementById("clearProblemBtn").addEventListener("click", () => {
      document.getElementById("problemInput").value = "";
      document.getElementById("problemError").hidden = true;
      document.getElementById("analysisSection").hidden = true;
      document.getElementById("modelsSection").hidden = true;
      state.currentAnalysis = null;
      state.generatedModels = [];
    });
    document.getElementById("fillIllustrativeBtn").addEventListener("click", fillIllustrativeValues);
    document.getElementById("generateModelsBtn").addEventListener("click", handleGenerateModels);
    document.getElementById("resetProblemZoomBtn").addEventListener("click", () => {
      if (state.charts.problem && state.charts.problem.resetZoom) state.charts.problem.resetZoom();
    });
    document.getElementById("sendToCompareBtn").addEventListener("click", () => {
      if (!state.generatedModels.length) return;
      state.compareScenarios = state.generatedModels.slice(0, 3).map((m, i) => ({
        id: `cmp_${i}_${Date.now()}`,
        familyId: m.familyId,
        params: { ...m.params },
        title: m.title[state.lang]
      }));
      if (state.currentAnalysis) {
        document.getElementById("compareXMax").value = state.currentAnalysis.xDomain[1];
        document.getElementById("compareProbeX").value = Math.round(state.currentAnalysis.xDomain[1] / 2);
      }
      navigateTo("compare");
    });
    document.getElementById("saveActiveModelBtn").addEventListener("click", () => {
      const m = state.generatedModels[state.activeProblemModelIdx];
      if (!m || !state.currentAnalysis) return;
      saveModelToStorage({
        title: m.title[state.lang],
        familyId: m.familyId,
        params: { ...m.params },
        xDomain: [...state.currentAnalysis.xDomain],
        problemText: state.currentAnalysis.problemText
      });
    });

    // Explorer Events
    document.querySelectorAll("[data-explorer-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.explorerTab = btn.dataset.explorerTab;
        renderExplorer();
      });
    });
    document.getElementById("explorerFamilySelect").addEventListener("change", (e) => {
      state.explorerFamilyId = e.target.value;
      const fam = MODEL_FAMILIES[e.target.value];
      state.explorerParams = {};
      fam.params.forEach((p) => { state.explorerParams[p.key] = p.default; });
      document.getElementById("expXMin").value = fam.domain[0];
      document.getElementById("expXMax").value = fam.domain[1];
      renderExplorer();
    });
    document.getElementById("expXMin").addEventListener("input", renderExplorerChart);
    document.getElementById("expXMax").addEventListener("input", renderExplorerChart);
    document.getElementById("plotCustomBtn").addEventListener("click", renderExplorerChart);
    document.getElementById("resetExplorerZoomBtn").addEventListener("click", () => {
      if (state.charts.explorer && state.charts.explorer.resetZoom) state.charts.explorer.resetZoom();
    });
    document.getElementById("saveExplorerModelBtn").addEventListener("click", () => {
      const fam = MODEL_FAMILIES[state.explorerFamilyId];
      saveModelToStorage({
        title: fam.name[state.lang],
        familyId: fam.id,
        params: { ...state.explorerParams },
        xDomain: [parseFloat(document.getElementById("expXMin").value) || 0, parseFloat(document.getElementById("expXMax").value) || 10],
        problemText: ""
      });
    });
    document.getElementById("addExplorerToCompareBtn").addEventListener("click", () => {
      addScenarioToCompare(state.explorerFamilyId, state.explorerParams);
    });

    // Compare Events
    document.getElementById("addScenarioBtn").addEventListener("click", () => {
      if (state.compareScenarios.length >= 3) {
        showToast(t("compare.maxToast"));
        return;
      }
      state.compareScenarios.push({
        id: `s_${Date.now()}`,
        familyId: "quadratic",
        params: { a: -0.2, b: 6, c: 10 },
        title: MODEL_FAMILIES.quadratic.name[state.lang]
      });
      renderCompare();
    });
    document.getElementById("compareXMax").addEventListener("input", () => {
      renderCompareChart();
      renderCompareTable();
    });
    document.getElementById("compareProbeX").addEventListener("input", renderCompareTable);
    document.getElementById("resetCompareZoomBtn").addEventListener("click", () => {
      if (state.charts.compare && state.charts.compare.resetZoom) state.charts.compare.resetZoom();
    });

    // Profile Modal
    const profileModal = document.getElementById("profileModal");
    const openProfile = () => {
      document.getElementById("profileNameInput").value = state.profile?.name || "";
      document.getElementById("profileFieldInput").value = state.profile?.field || "";
      profileModal.hidden = false;
    };
    const closeProfile = () => {
      profileModal.hidden = true;
      localStorage.setItem(STORAGE_KEYS.profileDismissed, "1");
    };
    document.getElementById("openProfileBtn").addEventListener("click", openProfile);
    document.getElementById("closeProfileModalBtn").addEventListener("click", closeProfile);
    document.getElementById("skipProfileBtn").addEventListener("click", closeProfile);
    document.getElementById("saveProfileBtn").addEventListener("click", () => {
      const name = document.getElementById("profileNameInput").value.trim();
      const field = document.getElementById("profileFieldInput").value.trim();
      state.profile = { name, field };
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(state.profile));
      updateProfileUI();
      closeProfile();
      showToast(t("profile.savedToast"));
    });

    // API Modal
    const apiModal = document.getElementById("apiModal");
    document.getElementById("openApiSettingsBtn").addEventListener("click", () => {
      document.getElementById("apiEndpointInput").value = state.apiConfig?.endpoint || "https://api.openai.com/v1/chat/completions";
      document.getElementById("apiModelInput").value = state.apiConfig?.model || "gpt-4o-mini";
      document.getElementById("apiKeyInput").value = state.apiConfig?.apiKey || "";
      apiModal.hidden = false;
    });
    document.getElementById("closeApiModalBtn").addEventListener("click", () => { apiModal.hidden = true; });
    document.getElementById("saveApiBtn").addEventListener("click", () => {
      const endpoint = document.getElementById("apiEndpointInput").value.trim();
      const model = document.getElementById("apiModelInput").value.trim();
      const apiKey = document.getElementById("apiKeyInput").value.trim();
      if (endpoint && apiKey) {
        state.apiConfig = { endpoint, model, apiKey };
        localStorage.setItem(STORAGE_KEYS.apiConfig, JSON.stringify(state.apiConfig));
      } else {
        state.apiConfig = null;
        localStorage.removeItem(STORAGE_KEYS.apiConfig);
      }
      updateModeUI();
      apiModal.hidden = true;
      showToast(t("api.savedToast"));
    });
    document.getElementById("clearApiBtn").addEventListener("click", () => {
      state.apiConfig = null;
      localStorage.removeItem(STORAGE_KEYS.apiConfig);
      updateModeUI();
      apiModal.hidden = true;
      showToast(t("api.clearedToast"));
    });

    // Close modals on backdrop click
    [profileModal, apiModal].forEach((m) => {
      m.addEventListener("click", (e) => { if (e.target === m) m.hidden = true; });
    });
  }

  function init() {
    applyTheme(state.theme);
    bindEvents();
    applyLanguage(state.lang);
    updateSavedBadge();
    ensureExplorerParams(state.explorerFamilyId);

    // Optional first-visit profile prompt
    if (!state.profile && !localStorage.getItem(STORAGE_KEYS.profileDismissed)) {
      setTimeout(() => {
        document.getElementById("profileModal").hidden = false;
      }, 450);
    }
  }

  window.addEventListener("DOMContentLoaded", init);
})();
