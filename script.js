// Все тексты сайта. TODO: узбекский текст проверить у носителя языка.
const translations = {
  ru: {
    navServices: "Цены",
    navProcess: "Как работаем",
    navWorks: "Работы",
    navAbout: "О студии",
    navContact: "Контакты",
    book: "Записаться",
    heroTitle: "Детейлинг в Ташкенте: полируем, чистим, защищаем",
    heroText: "Керамика, полировка, химчистка салона, защитная плёнка. Сначала осматриваем машину, потом говорим, что нужно и сколько это стоит.",
    heroTag: "Сначала осмотр",
    priceLink: "Смотреть цены",
    servicesTitle: "Что делаем и сколько стоит",
    jobHead: "Прайс",
    jobNote: "Демо-цены. Точную сумму называем после осмотра.",
    service1: "Керамическое покрытие",
    service2: "Полировка кузова",
    service3: "Химчистка салона",
    service4: "Защитная плёнка",
    serviceDesc1: "Тонкий защитный слой на краске. Цвет глубже, мыть проще.",
    serviceDesc2: "Убираем мелкие царапины и потускнения, возвращаем блеск.",
    serviceDesc3: "Чистим сиденья, потолок, ковры и пластик.",
    serviceDesc4: "Клеим на капот, бампер и другие места, куда летят камни.",
    from: "от",
    currency: "сум",
    cta: "Записаться на осмотр",
    processTitle: "Как проходит работа",
    step1: "Осмотр",
    step1d: "Смотрим машину, обсуждаем, что нужно сделать.",
    step2: "Подготовка",
    step2d: "Моем, обезжириваем, закрываем всё, что нельзя задеть.",
    step3: "Работа",
    step3d: "Мастер делает выбранную услугу.",
    step4: "Проверка",
    step4d: "Смотрим результат при разном свете, потом отдаём машину.",
    worksTitle: "Работы",
    worksNote: "Здесь будут фото до и после. Пока это заглушки из интернета.",
    cap: "Заглушка: фото из интернета",
    aboutTitle: "О студии",
    aboutText: "XXXX — демонстрационный концепт. Настоящие фото, цены и контакты появятся, когда сайт будет делаться для реальной студии.",
    contactTitle: "Записаться на осмотр",
    contactText: "Оставьте имя и телефон. Мы подготовим сообщение для студии.",
    location: "Ташкент · адрес-пример",
    hours: "Время работы уточняется",
    name: "Ваше имя",
    phone: "Номер телефона",
    serviceSelect: "Выберите услугу",
    send: "Подготовить заявку",
    formNote: "Демо-форма: после нажатия появится готовое сообщение. Данные никуда не отправляются.",
    success: "Текст заявки готов. Скопируйте его и отправьте студии, когда подключим контакты.",
    copy: "Скопировать заявку",
    copied: "Скопировано!",
    placeholder: "Ваше имя",
    phonePlaceholder: "+998 90 123 45 67",
    demo: "Демонстрационный проект. Цены и фото — примеры.",
    mobileMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    themeToLight: "Включить светлую тему",
    themeToDark: "Включить тёмную тему",
    needName: "Введите имя и телефон для подготовки заявки."
  },
  uz: {
    navServices: "Narxlar",
    navProcess: "Qanday ishlaymiz",
    navWorks: "Ishlar",
    navAbout: "Studiya haqida",
    navContact: "Aloqa",
    book: "Yozilish",
    heroTitle: "Toshkentda deteyling: sayqallaymiz, tozalaymiz, himoya qilamiz",
    heroText: "Keramika, kuzovni sayqallash, salonni kimyoviy tozalash, himoya plyonkasi. Avval mashinani ko‘rib chiqamiz, keyin nima kerakligini va narxini aytamiz.",
    heroTag: "Avval ko‘rik",
    priceLink: "Narxlarni ko‘rish",
    servicesTitle: "Nima qilamiz va qancha turadi",
    jobHead: "Narxlar",
    jobNote: "Demo narxlar. Aniq summani ko‘rikdan keyin aytamiz.",
    service1: "Keramik qoplama",
    service2: "Kuzovni sayqallash",
    service3: "Salon kimyoviy tozalash",
    service4: "Himoya plyonkasi",
    serviceDesc1: "Bo‘yoqda yupqa himoya qatlami. Rang chuqurroq, yuvish osonroq.",
    serviceDesc2: "Mayda chiziqlar va xiralikni yo‘qotib, yaltiroqlikni qaytaramiz.",
    serviceDesc3: "O‘rindiqlar, shift, gilamlar va plastikni tozalaymiz.",
    serviceDesc4: "Kapot, bamper va toshlar uchadigan boshqa joylarga yopishtiramiz.",
    from: "",
    currency: "so‘mdan",
    cta: "Ko‘rikka yozilish",
    processTitle: "Ish qanday o‘tadi",
    step1: "Ko‘rik",
    step1d: "Mashinani ko‘ramiz, nima qilish kerakligini muhokama qilamiz.",
    step2: "Tayyorgarlik",
    step2d: "Yuvamiz, yog‘sizlantiramiz, tegmaslik kerak joylarni yopamiz.",
    step3: "Ish",
    step3d: "Usta tanlangan xizmatni bajaradi.",
    step4: "Tekshiruv",
    step4d: "Natijani turli yorug‘likda ko‘ramiz, keyin mashinani topshiramiz.",
    worksTitle: "Ishlar",
    worksNote: "Bu yerda ishdan oldingi va keyingi suratlar bo‘ladi. Hozircha internetdan olingan vaqtinchalik rasmlar.",
    cap: "Vaqtinchalik rasm",
    aboutTitle: "Studiya haqida",
    aboutText: "XXXX — namoyish konsepti. Haqiqiy suratlar, narxlar va kontaktlar sayt haqiqiy studiya uchun qilinganda paydo bo‘ladi.",
    contactTitle: "Ko‘rikka yozilish",
    contactText: "Ism va telefon qoldiring. Studiya uchun xabar tayyorlaymiz.",
    location: "Toshkent · namunaviy manzil",
    hours: "Ish vaqti aniqlanadi",
    name: "Ismingiz",
    phone: "Telefon raqamingiz",
    serviceSelect: "Xizmatni tanlang",
    send: "Ariza tayyorlash",
    formNote: "Demo shakl: tugmani bosgach, tayyor xabar chiqadi. Ma’lumotlar hech qayerga yuborilmaydi.",
    success: "Ariza matni tayyor. Uni nusxalab, aloqa ulangach studiyaga yuboring.",
    copy: "Arizani nusxalash",
    copied: "Nusxalandi!",
    placeholder: "Ismingiz",
    phonePlaceholder: "+998 90 123 45 67",
    demo: "Namoyish loyihasi. Narxlar va suratlar — misol.",
    mobileMenu: "Menyuni ochish",
    closeMenu: "Menyuni yopish",
    themeToLight: "Yorug‘ mavzuga o‘tish",
    themeToDark: "Qorong‘i mavzuga o‘tish",
    needName: "Ariza tayyorlash uchun ism va telefon kiriting."
  }
};

const STORAGE_KEY = "xxxx-lang";
const langButtons = document.querySelectorAll("[data-lang]");
const menu = document.querySelector("#navigation");
const menuBtn = document.querySelector("#menuBtn");
const form = document.querySelector("#contactForm");
const result = document.querySelector("#formResult");
let language = "ru";

// Тема: тёмная по умолчанию, выбор запоминается
const themeBtn = document.querySelector("#themeBtn");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function updateThemeLabel() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeBtn.setAttribute("aria-label", translations[language][dark ? "themeToLight" : "themeToDark"]);
  if (themeMeta) themeMeta.setAttribute("content", dark ? "#151617" : "#ebe8e1");
}

themeBtn.addEventListener("click", function () {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("xxxx-theme", next); } catch (e) { /* не запомнится */ }
  updateThemeLabel();
});

function applyLanguage(lang) {
  language = lang;
  const t = translations[lang];
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    el.textContent = t[el.dataset.i18n] !== undefined ? t[el.dataset.i18n] : "";
  });
  document.querySelectorAll("[data-placeholder]").forEach(function (el) {
    el.placeholder = t[el.dataset.placeholder];
  });
  langButtons.forEach(function (btn) {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  menuBtn.setAttribute("aria-label", t.mobileMenu);
  updateThemeLabel();
  result.hidden = true;

  try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* язык просто не запомнится */ }
}

langButtons.forEach(function (btn) {
  btn.addEventListener("click", function () { applyLanguage(btn.dataset.lang); });
});

menuBtn.addEventListener("click", function () {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", translations[language][open ? "closeMenu" : "mobileMenu"]);
});
menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (!form.reportValidity()) return;
  const t = translations[language];
  const name = form.elements.name.value.trim();
  const phone = form.elements.phone.value.trim();
  const sel = form.elements.service.value;
  if (!name || !phone || !sel) { alert(t.needName); return; }

  document.querySelector("#messagePreview").value =
    t.name + ": " + name + "\n" + t.phone + ": " + phone + "\n" + t.serviceSelect + ": " + t["service" + sel];
  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

document.querySelector("#copyBtn").addEventListener("click", async function () {
  const txt = document.querySelector("#messagePreview");
  try { await navigator.clipboard.writeText(txt.value); }
  catch (e) { txt.select(); document.execCommand("copy"); }
  document.querySelector("#copyBtn").textContent = translations[language].copied;
});

document.querySelector("#year").textContent = new Date().getFullYear();

let saved = "ru";
try { saved = localStorage.getItem(STORAGE_KEY) || "ru"; } catch (e) { /* без запоминания */ }
applyLanguage(translations[saved] ? saved : "ru");
