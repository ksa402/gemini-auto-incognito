/**
 * Gemini Auto Incognito: toolbar popup logic.
 */

const WORDS = {
  ar: {
    title: 'الوضع الخفي لـ Gemini',
    purpose: 'يبدأ محادثة مؤقتة تلقائياً',
    auto: 'التفعيل التلقائي',
    autoHint: 'عند فتح Gemini',
    stateIncognito: 'الوضع الخفي مفعّل',
    stateNormal: 'الوضع العادي',
    stateAway: 'افتح Gemini للتحكم بالوضع',
    stateChecking: 'جارٍ التحقق…',
    toNormal: 'الرجوع للوضع العادي',
    toIncognito: 'تفعيل الوضع الخفي',
    open: 'فتح Gemini',
    failed: 'تعذّر التبديل. افتح محادثة جديدة ثم حاول',
  },
  en: {
    title: 'Gemini Auto Incognito',
    purpose: 'Starts a temporary chat automatically',
    auto: 'Turn on automatically',
    autoHint: 'When Gemini opens',
    stateIncognito: 'Incognito mode is on',
    stateNormal: 'Normal mode',
    stateAway: 'Open Gemini to control the mode',
    stateChecking: 'Checking…',
    toNormal: 'Back to normal mode',
    toIncognito: 'Turn on incognito mode',
    open: 'Open Gemini',
    failed: 'Could not switch. Start a new chat and try again',
  },
  es: {
    title: 'Gemini Auto Incógnito',
    purpose: 'Inicia un chat temporal automáticamente',
    auto: 'Activar automáticamente',
    autoHint: 'Al abrir Gemini',
    stateIncognito: 'Modo incógnito activado',
    stateNormal: 'Modo normal',
    stateAway: 'Abre Gemini para controlar el modo',
    stateChecking: 'Comprobando…',
    toNormal: 'Volver al modo normal',
    toIncognito: 'Activar el modo incógnito',
    open: 'Abrir Gemini',
    failed: 'No se pudo cambiar. Inicia un chat nuevo e inténtalo de nuevo',
  },
  pt: {
    title: 'Gemini Anônimo Automático',
    purpose: 'Inicia um chat temporário automaticamente',
    auto: 'Ativar automaticamente',
    autoHint: 'Ao abrir o Gemini',
    stateIncognito: 'Modo anônimo ativado',
    stateNormal: 'Modo normal',
    stateAway: 'Abra o Gemini para controlar o modo',
    stateChecking: 'Verificando…',
    toNormal: 'Voltar ao modo normal',
    toIncognito: 'Ativar o modo anônimo',
    open: 'Abrir o Gemini',
    failed: 'Não foi possível trocar. Comece um novo chat e tente de novo',
  },
  fr: {
    title: 'Gemini Privé Automatique',
    purpose: 'Lance automatiquement un chat temporaire',
    auto: 'Activer automatiquement',
    autoHint: 'À l\'ouverture de Gemini',
    stateIncognito: 'Mode navigation privée activé',
    stateNormal: 'Mode normal',
    stateAway: 'Ouvrez Gemini pour contrôler le mode',
    stateChecking: 'Vérification…',
    toNormal: 'Revenir au mode normal',
    toIncognito: 'Activer le mode privé',
    open: 'Ouvrir Gemini',
    failed: 'Changement impossible. Lancez un nouveau chat et réessayez',
  },
  de: {
    title: 'Gemini Auto-Inkognito',
    purpose: 'Startet automatisch einen temporären Chat',
    auto: 'Automatisch einschalten',
    autoHint: 'Beim Öffnen von Gemini',
    stateIncognito: 'Inkognitomodus ist an',
    stateNormal: 'Normaler Modus',
    stateAway: 'Öffne Gemini, um den Modus zu steuern',
    stateChecking: 'Wird geprüft…',
    toNormal: 'Zurück zum normalen Modus',
    toIncognito: 'Inkognitomodus einschalten',
    open: 'Gemini öffnen',
    failed: 'Wechsel nicht möglich. Starte einen neuen Chat und versuche es erneut',
  },
  it: {
    title: 'Gemini Incognito Automatico',
    purpose: 'Avvia automaticamente una chat temporanea',
    auto: 'Attiva automaticamente',
    autoHint: 'All\'apertura di Gemini',
    stateIncognito: 'Modalità in incognito attiva',
    stateNormal: 'Modalità normale',
    stateAway: 'Apri Gemini per controllare la modalità',
    stateChecking: 'Verifica…',
    toNormal: 'Torna alla modalità normale',
    toIncognito: 'Attiva la modalità in incognito',
    open: 'Apri Gemini',
    failed: 'Impossibile cambiare. Avvia una nuova chat e riprova',
  },
  tr: {
    title: 'Gemini Otomatik Gizli Mod',
    purpose: 'Otomatik olarak geçici bir sohbet başlatır',
    auto: 'Otomatik aç',
    autoHint: 'Gemini açıldığında',
    stateIncognito: 'Gizli mod açık',
    stateNormal: 'Normal mod',
    stateAway: 'Modu yönetmek için Gemini’yi açın',
    stateChecking: 'Kontrol ediliyor…',
    toNormal: 'Normal moda dön',
    toIncognito: 'Gizli modu aç',
    open: 'Gemini’yi aç',
    failed: 'Geçiş yapılamadı. Yeni bir sohbet başlatıp tekrar deneyin',
  },
  id: {
    title: 'Gemini Penyamaran Otomatis',
    purpose: 'Memulai obrolan sementara secara otomatis',
    auto: 'Aktifkan otomatis',
    autoHint: 'Saat Gemini dibuka',
    stateIncognito: 'Mode penyamaran aktif',
    stateNormal: 'Mode normal',
    stateAway: 'Buka Gemini untuk mengatur mode',
    stateChecking: 'Memeriksa…',
    toNormal: 'Kembali ke mode normal',
    toIncognito: 'Aktifkan mode penyamaran',
    open: 'Buka Gemini',
    failed: 'Gagal beralih. Mulai obrolan baru lalu coba lagi',
  },
  fil: {
    title: 'Gemini Auto Incognito',
    purpose: 'Awtomatikong nagsisimula ng pansamantalang chat',
    auto: 'Awtomatikong i-on',
    autoHint: 'Kapag nagbukas ang Gemini',
    stateIncognito: 'Naka-on ang incognito mode',
    stateNormal: 'Normal na mode',
    stateAway: 'Buksan ang Gemini para kontrolin ang mode',
    stateChecking: 'Sinusuri…',
    toNormal: 'Bumalik sa normal na mode',
    toIncognito: 'I-on ang incognito mode',
    open: 'Buksan ang Gemini',
    failed: 'Hindi nakalipat. Magsimula ng bagong chat at subukan ulit',
  },
  ru: {
    title: 'Gemini: авто-инкогнито',
    purpose: 'Автоматически начинает временный чат',
    auto: 'Включать автоматически',
    autoHint: 'При открытии Gemini',
    stateIncognito: 'Режим инкогнито включён',
    stateNormal: 'Обычный режим',
    stateAway: 'Откройте Gemini, чтобы управлять режимом',
    stateChecking: 'Проверка…',
    toNormal: 'Вернуться в обычный режим',
    toIncognito: 'Включить режим инкогнито',
    open: 'Открыть Gemini',
    failed: 'Не удалось переключить. Начните новый чат и попробуйте снова',
  },
  zh: {
    title: 'Gemini 自动无痕',
    purpose: '自动开始临时对话',
    auto: '自动开启',
    autoHint: '打开 Gemini 时',
    stateIncognito: '无痕模式已开启',
    stateNormal: '普通模式',
    stateAway: '打开 Gemini 以控制模式',
    stateChecking: '正在检查…',
    toNormal: '返回普通模式',
    toIncognito: '开启无痕模式',
    open: '打开 Gemini',
    failed: '无法切换。请新建对话后重试',
  },
  ja: {
    title: 'Gemini 自動シークレット',
    purpose: '一時チャットを自動で開始します',
    auto: '自動でオンにする',
    autoHint: 'Gemini を開いたとき',
    stateIncognito: 'シークレットモードがオンです',
    stateNormal: '通常モード',
    stateAway: 'モードを切り替えるには Gemini を開いてください',
    stateChecking: '確認中…',
    toNormal: '通常モードに戻る',
    toIncognito: 'シークレットモードをオンにする',
    open: 'Gemini を開く',
    failed: '切り替えられませんでした。新しいチャットを始めてからもう一度お試しください',
  },
  ko: {
    title: 'Gemini 자동 시크릿',
    purpose: '임시 채팅을 자동으로 시작합니다',
    auto: '자동으로 켜기',
    autoHint: 'Gemini를 열 때',
    stateIncognito: '시크릿 모드 켜짐',
    stateNormal: '일반 모드',
    stateAway: '모드를 제어하려면 Gemini를 여세요',
    stateChecking: '확인 중…',
    toNormal: '일반 모드로 돌아가기',
    toIncognito: '시크릿 모드 켜기',
    open: 'Gemini 열기',
    failed: '전환하지 못했습니다. 새 채팅을 시작한 뒤 다시 시도하세요',
  },
  fa: {
    title: 'ناشناس خودکار Gemini',
    purpose: 'به‌طور خودکار یک گفتگوی موقت شروع می‌کند',
    auto: 'روشن شدن خودکار',
    autoHint: 'هنگام باز شدن Gemini',
    stateIncognito: 'حالت ناشناس روشن است',
    stateNormal: 'حالت عادی',
    stateAway: 'برای کنترل حالت، Gemini را باز کنید',
    stateChecking: 'در حال بررسی…',
    toNormal: 'بازگشت به حالت عادی',
    toIncognito: 'روشن کردن حالت ناشناس',
    open: 'باز کردن Gemini',
    failed: 'تغییر ممکن نشد. یک گفتگوی جدید شروع کنید و دوباره امتحان کنید',
  },
  hi: {
    title: 'Gemini ऑटो गुप्त मोड',
    purpose: 'अपने आप अस्थायी चैट शुरू करता है',
    auto: 'अपने आप चालू करें',
    autoHint: 'Gemini खुलने पर',
    stateIncognito: 'गुप्त मोड चालू है',
    stateNormal: 'सामान्य मोड',
    stateAway: 'मोड बदलने के लिए Gemini खोलें',
    stateChecking: 'जाँच हो रही है…',
    toNormal: 'सामान्य मोड पर लौटें',
    toIncognito: 'गुप्त मोड चालू करें',
    open: 'Gemini खोलें',
    failed: 'बदला नहीं जा सका। नई चैट शुरू करके फिर कोशिश करें',
  },
  bn: {
    title: 'Gemini অটো ছদ্মবেশী',
    purpose: 'স্বয়ংক্রিয়ভাবে অস্থায়ী চ্যাট শুরু করে',
    auto: 'স্বয়ংক্রিয়ভাবে চালু করুন',
    autoHint: 'Gemini খুললে',
    stateIncognito: 'ছদ্মবেশী মোড চালু',
    stateNormal: 'সাধারণ মোড',
    stateAway: 'মোড নিয়ন্ত্রণ করতে Gemini খুলুন',
    stateChecking: 'যাচাই হচ্ছে…',
    toNormal: 'সাধারণ মোডে ফিরুন',
    toIncognito: 'ছদ্মবেশী মোড চালু করুন',
    open: 'Gemini খুলুন',
    failed: 'বদলানো যায়নি। নতুন চ্যাট শুরু করে আবার চেষ্টা করুন',
  },
  ur: {
    title: 'Gemini خودکار پوشیدہ موڈ',
    purpose: 'خود بخود عارضی چیٹ شروع کرتا ہے',
    auto: 'خود بخود چالو کریں',
    autoHint: 'Gemini کھلنے پر',
    stateIncognito: 'پوشیدہ موڈ چالو ہے',
    stateNormal: 'عام موڈ',
    stateAway: 'موڈ کنٹرول کرنے کے لیے Gemini کھولیں',
    stateChecking: 'جانچ ہو رہی ہے…',
    toNormal: 'عام موڈ پر واپس جائیں',
    toIncognito: 'پوشیدہ موڈ چالو کریں',
    open: 'Gemini کھولیں',
    failed: 'تبدیل نہیں ہو سکا۔ نئی چیٹ شروع کر کے دوبارہ کوشش کریں',
  },
};

const GEMINI = 'https://gemini.google.com/';

document.addEventListener('DOMContentLoaded', async () => {
  const $ = (id) => document.getElementById(id);
  let tab = null;
  let stateKey = 'stateChecking';
  let failed = false;

  const ACTIONS = { stateIncognito: 'toNormal', stateNormal: 'toIncognito', stateAway: 'open' };

  function render() {
    $('state-text').textContent = UI.t(stateKey);
    $('state').dataset.state =
      stateKey === 'stateIncognito' ? 'on' : stateKey === 'stateNormal' ? 'warn' : 'idle';
    const action = ACTIONS[stateKey];
    $('action').hidden = !action;
    $('action').textContent = action ? UI.t(action) : '';
    $('message').textContent = failed ? UI.t('failed') : '';
    $('message').dataset.kind = failed ? 'error' : '';
  }

  function show(response) {
    stateKey = !response ? 'stateAway' : response.isIncognito ? 'stateIncognito' : 'stateNormal';
    render();
  }

  const ask = (message) => chrome.tabs.sendMessage(tab.id, message).catch(() => null);

  $('auto').addEventListener('change', (e) => chrome.storage.local.set({ autoIncognito: e.target.checked }));

  $('action').addEventListener('click', async () => {
    if (stateKey === 'stateAway') {
      chrome.tabs.create({ url: `${GEMINI}app` });
      window.close();
      return;
    }
    const wanted = stateKey === 'stateNormal';
    $('action').disabled = true;
    const response = await ask({ type: 'SET_MODE', incognito: wanted });
    $('action').disabled = false;
    failed = !response || response.isIncognito !== wanted;
    show(response);
  });

  const stored = await chrome.storage.local.get({ autoIncognito: true });
  $('auto').checked = stored.autoIncognito;
  UI.start(WORDS, render);

  [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  show(tab?.url?.startsWith(GEMINI) ? await ask({ type: 'GET_STATE' }) : null);
});
