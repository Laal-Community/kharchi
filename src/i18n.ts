import { useSyncExternalStore } from "react";

// زبان اصلی فارسی است و زبان دوم پشتو. متن پشتو باید توسط یک پشتوزبان بازبینی شود.
export type Lang = "fa" | "ps";

const fa = {
  appName: "خرچی",
  tagline: "حساب خرچ و بودجهٔ شخصی",
  langName: "فارسی",
  langAria: "زبان",
  homeAria: "رفتن به صفحهٔ اصلی",

  introTitle: "پولت را",
  introAccent: "خودت مدیریت کن",
  introBody: "با خرچی بودجه بساز، خرچ‌هایت را بنویس و ببین پولت کجا می‌رود. همه‌چیز فقط روی همین دستگاه می‌ماند.",
  namePlaceholder: "نام شما چیست؟",
  nameLabel: "نام شما",
  start: "شروع کنید",
  privacyNote: "ثبت‌نام و سرور ندارد؛ اطلاعات فقط در مرورگر همین دستگاه ذخیره می‌شود.",

  welcome: "خوش آمدی،",
  emptyBudgets1: "بودجه‌بندی ساده‌ترین راه برای کنترل خرچ است.",
  emptyBudgets2: "برای شروع، اولین بودجه‌ات را بساز.",
  existingBudgets: "بودجه‌ها",
  recentExpenses: "خرچ‌های اخیر",
  viewAllExpenses: "دیدن همهٔ خرچ‌ها",
  allExpenses: "همهٔ خرچ‌ها",
  noExpenses: "هنوز خرچی ثبت نشده است.",

  createBudget: "ساختن بودجه",
  budgetName: "نام بودجه",
  budgetNamePh: "مثلاً سودا",
  amount: "مبلغ",
  budgetAmountPh: "مثلاً ۵۰۰۰",
  submitting: "در حال ثبت…",

  addExpenseA: "افزودن خرچ",
  addExpenseB: "",
  expenseName: "نام خرچ",
  expenseNamePh: "مثلاً نان",
  expenseAmountPh: "مثلاً ۵۰",
  budgetCategory: "بودجه",
  addExpense: "افزودن خرچ",

  budgeted: "بودجه",
  spent: "خرچ شده",
  remaining: "باقی‌مانده",
  over: "بیشتر از بودجه",
  viewDetails: "جزئیات",
  deleteBudget: "حذف بودجه",
  confirmDeleteBudget: "این بودجه و همهٔ خرچ‌هایش برای همیشه حذف شود؟",
  overview: "نمای کلی",
  expensesOf: "خرچ‌های",

  colName: "نام",
  colAmount: "مبلغ",
  colDate: "تاریخ",
  colBudget: "بودجه",
  deleteExpenseAria: "حذف خرچ",

  deleteUser: "حذف همهٔ اطلاعات",
  confirmDeleteUser: "نام شما، همهٔ بودجه‌ها و همهٔ خرچ‌ها از این دستگاه حذف شود؟",

  toastWelcome: "خوش آمدی، {name}",
  toastBudgetCreated: "بودجه ساخته شد",
  toastExpenseCreated: "خرچ «{name}» ثبت شد",
  toastExpenseDeleted: "خرچ حذف شد",
  toastBudgetDeleted: "بودجه حذف شد",
  toastUserDeleted: "همهٔ اطلاعات حذف شد",

  errDuplicateBudget: "بودجه‌ای با همین نام وجود دارد. نام دیگری بنویسید.",
  errName: "نام را بنویسید (حداکثر {max} حرف).",
  errAmount: "مبلغ باید یک عدد بزرگ‌تر از صفر باشد.",
  errBudgetMissing: "این بودجه پیدا نشد.",
  errStorage: "ذخیره ممکن نشد. شاید حافظهٔ مرورگر پر است یا در حالت خصوصی هستید.",
  errGeneric: "مشکلی پیش آمد.",

  errorTitle: "اوه! مشکلی پیش آمد.",
  notFound: "این صفحه پیدا نشد.",
  goBack: "برگشت",
  goHome: "صفحهٔ اصلی",

  footer: "ساختهٔ لعل کمیونیتی",

  totalBudget: "کل بودجه",
  totalSpent: "خرچ شده",
  totalLeft: "باقی‌مانده",
  spentShare: "از بودجه خرچ شده",
  budgetsCount: "بودجه",
  expensesCount: "خرچ",
  thisMonthHint: "خلاصهٔ همهٔ بودجه‌ها",
  featPrivacyT: "فقط روی دستگاه شما",
  featPrivacyB: "سرور و ثبت‌نام ندارد؛ هیچ عددی جایی فرستاده نمی‌شود.",
  featAfnT: "به افغانی",
  featAfnB: "مبلغ‌ها به افغانی و تاریخ‌ها به هجری شمسی.",
  featLangT: "فارسی و پشتو",
  featLangB: "با یک دکمه زبان را عوض کنید.",
  featDigitsT: "ارقام فارسی",
  featDigitsB: "مبلغ را با ارقام فارسی یا انگلیسی بنویسید.",
  backToDashboard: "برگشت به داشبورد",
  afn: "افغانی",
  confirm: "تأیید",
  themeDark: "حالت تاریک",
  themeLight: "حالت روشن",
  cancel: "انصراف",
  delete: "حذف",
  save: "ذخیره",
  navSettings: "تنظیمات",
  settingsTitle: "تنظیمات",
  settingsName: "نام شما",
  settingsNameHint: "نامی که در داشبورد نشان داده می‌شود.",
  toastRenamed: "نام ذخیره شد",
  settingsLang: "زبان",
  settingsBudgets: "مدیریت بودجه‌ها",
  settingsBudgetsHint: "با حذف بودجه، خرچ‌های آن هم حذف می‌شود.",
  settingsData: "اطلاعات",
  exportData: "دانلود نسخهٔ پشتیبان",
  exportHint: "یک فایل JSON از نام، بودجه‌ها و خرچ‌ها.",
  deleteExpenses: "حذف همهٔ خرچ‌ها",
  confirmDeleteExpenses: "همهٔ خرچ‌ها حذف شود؟ بودجه‌ها می‌مانند.",
  toastExpensesDeleted: "همهٔ خرچ‌ها حذف شد",
  dangerZone: "حذف همه‌چیز",
  dangerHint: "نام، بودجه‌ها و خرچ‌ها از این دستگاه پاک می‌شود و برنامه از اول شروع می‌شود.",
  cannotUndo: "این کار برگشت ندارد.",
  confirmDeleteExpense: "این خرچ حذف شود؟",
  navDashboard: "داشبورد",
  navBudgets: "بودجه‌ها",
  navExpenses: "خرچ‌ها",
  navStats: "آمار",
  statsTitle: "آمار",
  statsHint: "تصویر کلی خرچ‌های شما",
  byBudget: "خرچ هر بودجه",
  byMonth: "خرچ شش ماه اخیر",
  avgExpense: "میانگین هر خرچ",
  largestExpense: "بزرگ‌ترین خرچ",
  thisMonth: "خرچ این ماه",
  vsLastMonth: "نسبت به ماه قبل",
  noStats: "هنوز آماری نیست. اول یک بودجه بسازید و چند خرچ ثبت کنید.",
  newExpense: "خرچ تازه",
  newBudget: "بودجهٔ تازه",
  seeAll: "همه",
  allBudgets: "همهٔ بودجه‌ها",
  filterAll: "همه",
  filterLabel: "نمایش خرچ‌های",
  noBudgetsYet: "هنوز بودجه‌ای نساخته‌اید.",
  goBudgets: "ساختن بودجه",
};

type Dict = typeof fa;

const ps: Dict = {
  appName: "خرچی",
  tagline: "د شخصي لګښت او بودیجې حساب",
  langName: "پښتو",
  langAria: "ژبه",
  homeAria: "لومړۍ پاڼې ته تګ",

  introTitle: "خپلې پیسې",
  introAccent: "پخپله اداره کړئ",
  introBody: "په خرچي سره بودیجه جوړه کړئ، خپل لګښتونه ولیکئ او وګورئ چې پیسې مو چېرته ځي. ټول معلومات یوازې په همدې وسیله کې پاتې کېږي.",
  namePlaceholder: "ستاسو نوم څه دی؟",
  nameLabel: "ستاسو نوم",
  start: "پیل کړئ",
  privacyNote: "ثبت‌نام او سرور نه لري؛ معلومات یوازې د همدې وسیلې په براوزر کې ساتل کېږي.",

  welcome: "ښه راغلئ،",
  emptyBudgets1: "بودیجه جوړول د لګښت د کنټرول تر ټولو اسانه لار ده.",
  emptyBudgets2: "د پیل لپاره، خپله لومړۍ بودیجه جوړه کړئ.",
  existingBudgets: "بودیجې",
  recentExpenses: "وروستي لګښتونه",
  viewAllExpenses: "ټول لګښتونه وګورئ",
  allExpenses: "ټول لګښتونه",
  noExpenses: "تر اوسه کوم لګښت نه دی ثبت شوی.",

  createBudget: "بودیجه جوړول",
  budgetName: "د بودیجې نوم",
  budgetNamePh: "د بېلګې په توګه سودا",
  amount: "اندازه",
  budgetAmountPh: "د بېلګې په توګه ۵۰۰۰",
  submitting: "ثبتېږي…",

  addExpenseA: "لګښت زیاتول",
  addExpenseB: "",
  expenseName: "د لګښت نوم",
  expenseNamePh: "د بېلګې په توګه ډوډۍ",
  expenseAmountPh: "د بېلګې په توګه ۵۰",
  budgetCategory: "بودیجه",
  addExpense: "لګښت زیات کړئ",

  budgeted: "بودیجه",
  spent: "لګول شوي",
  remaining: "پاتې",
  over: "له بودیجې زیات",
  viewDetails: "جزییات",
  deleteBudget: "بودیجه ړنګول",
  confirmDeleteBudget: "دا بودیجه او ټول لګښتونه یې د تل لپاره ړنګ شي؟",
  overview: "عمومي کتنه",
  expensesOf: "لګښتونه:",

  colName: "نوم",
  colAmount: "اندازه",
  colDate: "نېټه",
  colBudget: "بودیجه",
  deleteExpenseAria: "لګښت ړنګول",

  deleteUser: "ټول معلومات ړنګول",
  confirmDeleteUser: "ستاسو نوم، ټولې بودیجې او ټول لګښتونه له دې وسیلې ړنګ شي؟",

  toastWelcome: "ښه راغلئ، {name}",
  toastBudgetCreated: "بودیجه جوړه شوه",
  toastExpenseCreated: "لګښت «{name}» ثبت شو",
  toastExpenseDeleted: "لګښت ړنګ شو",
  toastBudgetDeleted: "بودیجه ړنګه شوه",
  toastUserDeleted: "ټول معلومات ړنګ شول",

  errDuplicateBudget: "په همدې نوم بودیجه شته. بل نوم ولیکئ.",
  errName: "نوم ولیکئ (تر {max} تورو پورې).",
  errAmount: "اندازه باید له صفر څخه لویه شمېره وي.",
  errBudgetMissing: "دا بودیجه ونه موندل شوه.",
  errStorage: "ساتل ممکن نه شول. ښایي د براوزر حافظه ډکه وي یا په خصوصي حالت کې یاست.",
  errGeneric: "یوه ستونزه پېښه شوه.",

  errorTitle: "اوه! یوه ستونزه پېښه شوه.",
  notFound: "دا پاڼه ونه موندل شوه.",
  goBack: "شاته",
  goHome: "لومړۍ پاڼه",

  footer: "د لعل کمیونټي جوړونه",

  totalBudget: "ټوله بودیجه",
  totalSpent: "لګول شوي",
  totalLeft: "پاتې",
  spentShare: "له بودیجې لګول شوي",
  budgetsCount: "بودیجې",
  expensesCount: "لګښتونه",
  thisMonthHint: "د ټولو بودیجو لنډیز",
  featPrivacyT: "یوازې ستاسو په وسیله کې",
  featPrivacyB: "سرور او ثبت‌نام نه لري؛ هېڅ شمېره چېرته نه لېږل کېږي.",
  featAfnT: "په افغانۍ",
  featAfnB: "اندازې په افغانۍ او نېټې په لمریز هجري.",
  featLangT: "فارسي او پښتو",
  featLangB: "په یوه تڼۍ ژبه بدله کړئ.",
  featDigitsT: "فارسي عددونه",
  featDigitsB: "اندازه په فارسي یا انګلیسي عددونو ولیکئ.",
  backToDashboard: "ډشبورډ ته بېرته",
  afn: "افغانۍ",
  confirm: "تایید",
  themeDark: "تیاره بڼه",
  themeLight: "روښانه بڼه",
  cancel: "لغوه",
  delete: "ړنګول",
  save: "ساتل",
  navSettings: "تنظیمات",
  settingsTitle: "تنظیمات",
  settingsName: "ستاسو نوم",
  settingsNameHint: "هغه نوم چې په ډشبورډ کې ښودل کېږي.",
  toastRenamed: "نوم وساتل شو",
  settingsLang: "ژبه",
  settingsBudgets: "د بودیجو اداره",
  settingsBudgetsHint: "د بودیجې په ړنګولو سره، لګښتونه یې هم ړنګېږي.",
  settingsData: "معلومات",
  exportData: "د ساتنې نسخه ښکته کول",
  exportHint: "د نوم، بودیجو او لګښتونو یو JSON فایل.",
  deleteExpenses: "ټول لګښتونه ړنګول",
  confirmDeleteExpenses: "ټول لګښتونه ړنګ شي؟ بودیجې پاتې کېږي.",
  toastExpensesDeleted: "ټول لګښتونه ړنګ شول",
  dangerZone: "هر څه ړنګول",
  dangerHint: "نوم، بودیجې او لګښتونه له دې وسیلې پاکېږي او پروګرام له سره پیلېږي.",
  cannotUndo: "دا کار بېرته نه راګرځي.",
  confirmDeleteExpense: "دا لګښت ړنګ شي؟",
  navDashboard: "ډشبورډ",
  navBudgets: "بودیجې",
  navExpenses: "لګښتونه",
  navStats: "شمېرې",
  statsTitle: "شمېرې",
  statsHint: "ستاسو د لګښتونو عمومي انځور",
  byBudget: "د هرې بودیجې لګښت",
  byMonth: "د وروستیو شپږو میاشتو لګښت",
  avgExpense: "د هر لګښت منځنۍ اندازه",
  largestExpense: "تر ټولو لوی لګښت",
  thisMonth: "د دې میاشتې لګښت",
  vsLastMonth: "د تېرې میاشتې په پرتله",
  noStats: "تر اوسه شمېرې نشته. لومړی یوه بودیجه جوړه کړئ او څو لګښتونه ثبت کړئ.",
  newExpense: "نوی لګښت",
  newBudget: "نوې بودیجه",
  seeAll: "ټول",
  allBudgets: "ټولې بودیجې",
  filterAll: "ټول",
  filterLabel: "د دې لګښتونه:",
  noBudgetsYet: "تر اوسه مو بودیجه نه ده جوړه کړې.",
  goBudgets: "بودیجه جوړول",
};

export type MsgKey = keyof Dict;
const DICTS: Record<Lang, Dict> = { fa, ps };
const LANG_KEY = "kharchi:lang";

function readLang(): Lang {
  try {
    const v = localStorage.getItem(LANG_KEY);
    if (v === "fa" || v === "ps") return v;
  } catch {
    /* storage unavailable */
  }
  return "fa";
}

let current: Lang = readLang();
const listeners = new Set<() => void>();

function applyDocument(lang: Lang) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = lang === "ps" ? "ps-AF" : "fa-AF";
  document.documentElement.dir = "rtl";
  document.title = `${DICTS[lang].appName} | ${DICTS[lang].tagline}`;
}
applyDocument(current);

export function getLang(): Lang {
  return current;
}

export function setLang(lang: Lang) {
  current = lang;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* storage unavailable */
  }
  applyDocument(lang);
  listeners.forEach((l) => l());
}

/** Text for the current language, with {placeholders} filled in. Usable outside React (loaders, actions). */
export function t(key: MsgKey, vars?: Record<string, string | number>): string {
  let s = DICTS[current][key] ?? DICTS.fa[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/** Re-renders the component when the language changes. */
export function useLang(): Lang {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current
  );
}

export const locale = () => (current === "ps" ? "ps-AF" : "fa-AF");
