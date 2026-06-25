const translations = {
  ar: {
    logo: "معرض علاء للسيارات",
    title: "أفضل السيارات بأفضل الأسعار",
    desc: "سيارات جديدة ومستعملة بأسعار منافسة وجودة عالية.",
    whatsapp: "واتساب",
    call: "اتصال",
    work: "أوقات الدوام",
    workTime: "السبت - الخميس\n9:00 صباحاً - 8:00 مساءً",
    holiday: "العطل",
    holidayTime: "الجمعة والعطل الرسمية",
    cars: "السيارات المتوفرة"
  },

  ku: {
    logo: "پێشانگای عەلا بۆ ئۆتۆمبێل",
    title: "باشترین ئۆتۆمبێلەکان بە باشترین نرخ",
    desc: "ئۆتۆمبێلی نوێ و بەکارهاتوو بە کوالێتی بەرز و نرخێکی گونجاو.",
    whatsapp: "واتسئەپ",
    call: "پەیوەندی",
    work: "کاتی کار",
    workTime: "شەممە تا پێنجشەممە\n9:00 بەیانی - 8:00 ئێوارە",
    holiday: "پشووی فەرمی",
    holidayTime: "هەینی و پشووی فەرمی",
    cars: "ئۆتۆمبێلە بەردەستەکان"
  },

  en: {
    logo: "Alaa Car Showroom",
    title: "Best Cars at Best Prices",
    desc: "New and used cars with high quality and competitive prices.",
    whatsapp: "WhatsApp",
    call: "Call",
    work: "Working Hours",
    workTime: "Saturday - Thursday\n9:00 AM - 8:00 PM",
    holiday: "Holidays",
    holidayTime: "Friday and Official Holidays",
    cars: "Available Cars"
  }
};

function changeLang(lang) {

  document.querySelectorAll("[data-key]").forEach(element => {

    const key = element.getAttribute("data-key");

    if (translations[lang][key]) {
      element.innerText = translations[lang][key];
    }

  });

  if (lang === "ar" || lang === "ku") {
    document.documentElement.lang = lang;
    document.documentElement.dir = "rtl";
    document.body.style.fontFamily = "'Cairo', sans-serif";
  } else {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
    document.body.style.fontFamily = "'Montserrat', sans-serif";
  }
}

/* حفظ اللغة المختارة */
const savedLang = localStorage.getItem("lang");

if (savedLang) {
  changeLang(savedLang);
}

function changeLang(lang) {

  localStorage.setItem("lang", lang);

  document.querySelectorAll("[data-key]").forEach(element => {

    const key = element.getAttribute("data-key");

    if (translations[lang][key]) {
      element.innerText = translations[lang][key];
    }

  });

  if (lang === "ar" || lang === "ku") {
    document.documentElement.dir = "rtl";
    document.body.style.fontFamily = "'Cairo', sans-serif";
  } else {
    document.documentElement.dir = "ltr";
    document.body.style.fontFamily = "'Montserrat', sans-serif";
  }
}
