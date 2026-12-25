const PHOTOS = new Set(["a", "b", "v", "g", "d", "e", "yo", "zh", "ze", "i", "j", "ka", "l", "m", "n", "o", "p", "r", "s", "t", "u", "f", "h", "ts", "ch", "sh", "sch", "hard", "y", "soft", "eh", "yu", "ya"]);
const VIDEOS = new Set();

const LETTERS = [
  { id: "a", letter: "А", word: "Арбуз", say: "Это арбуз. Буква А." },
  { id: "b", letter: "Б", word: "Банан", say: "Это банан. Буква Бэ." },
  { id: "v", letter: "В", word: "Вишня", say: "Это вишня. Буква Вэ." },
  { id: "g", letter: "Г", word: "Гриб", say: "Это гриб. Буква Гэ." },
  { id: "d", letter: "Д", word: "Дом", say: "Это дом. Буква Дэ." },
  { id: "e", letter: "Е", word: "Ель", say: "Это ель. Буква Е." },
  { id: "yo", letter: "Ё", word: "Ёжик", say: "Это ёжик. Буква Ё." },
  { id: "zh", letter: "Ж", word: "Жираф", say: "Это жираф. Буква Жэ." },
  { id: "ze", letter: "З", word: "Заяц", say: "Это заяц. Буква Зэ." },
  { id: "i", letter: "И", word: "Игла", say: "Это игла. Буква И." },
  { id: "j", letter: "Й", word: "Йогурт", say: "Это йогурт. Буква И краткое." },
  { id: "ka", letter: "К", word: "Кукуруза", say: "Это кукуруза. Буква Ка." },
  { id: "l", letter: "Л", word: "Лимон", say: "Это лимон. Буква Эль." },
  { id: "m", letter: "М", word: "Мандарин", say: "Это мандарин. Буква Эм." },
  { id: "n", letter: "Н", word: "Ножницы", say: "Это ножницы. Буква Эн." },
  { id: "o", letter: "О", word: "Осьминог", say: "Это осьминог. Буква О." },
  { id: "p", letter: "П", word: "Пингвин", say: "Это пингвин. Буква Пэ." },
  { id: "r", letter: "Р", word: "Рыба", say: "Это рыба. Буква Эр." },
  { id: "s", letter: "С", word: "Сыр", say: "Это сыр. Буква Эс." },
  { id: "t", letter: "Т", word: "Тигр", say: "Это тигр. Буква Тэ." },
  { id: "u", letter: "У", word: "Утка", say: "Это утка. Буква У." },
  { id: "f", letter: "Ф", word: "Фламинго", say: "Это фламинго. Буква Эф." },
  { id: "h", letter: "Х", word: "Хлеб", say: "Это хлеб. Буква Ха." },
  { id: "ts", letter: "Ц", word: "Цыплёнок", say: "Это цыплёнок. Буква Цэ." },
  { id: "ch", letter: "Ч", word: "Черепаха", say: "Это черепаха. Буква Че." },
  { id: "sh", letter: "Ш", word: "Шоколад", say: "Это шоколад. Буква Ша." },
  { id: "sch", letter: "Щ", word: "Щенок", say: "Это щенок. Буква Ща." },
  { id: "hard", letter: "Ъ", word: "Твёрдый знак", say: "Это твёрдый знак. Он есть в слове подъезд." },
  { id: "y", letter: "Ы", word: "Мышка", say: "Это буква Ы. Как в слове мышка." },
  { id: "soft", letter: "Ь", word: "Мягкий знак", say: "Это мягкий знак. Он есть в слове письмо." },
  { id: "eh", letter: "Э", word: "Эскимо", say: "Это эскимо. Буква Э." },
  { id: "yu", letter: "Ю", word: "Юла", say: "Это юла. Буква Ю." },
  { id: "ya", letter: "Я", word: "Яблоко", say: "Это яблоко. Буква Я." }
];

const home = document.getElementById("home");
const letterScreen = document.getElementById("letter");
const grid = document.getElementById("grid");
const photo = document.getElementById("photo");
const stage = document.getElementById("stage");
const video = document.getElementById("video");
const fallback = document.getElementById("fallback");
const fallbackLetter = document.getElementById("fallback-letter");
const bigLetter = document.getElementById("big-letter");
const wordEl = document.getElementById("word");
const hint = document.getElementById("hint");
const progress = document.getElementById("progress");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const readyNote = document.getElementById("ready-note");

let index = 0;
let touchX = null;
let homeScroll = 0;

function mediaUrl(id, ext) {
  return "media/" + id + "." + ext;
}

let russianVoice = null;
let speakTimer = 0;

function voiceScore(voice) {
  const name = (voice.name || "").toLowerCase();
  const lang = (voice.lang || "").toLowerCase();
  if (!lang.startsWith("ru")) return -1;
  let score = 10;
  if (name.includes("milena") || name.includes("милена")) score += 50;
  else if (name.includes("katya") || name.includes("катя")) score += 46;
  else if (name.includes("irina") || name.includes("ирина")) score += 42;
  else if (name.includes("alena") || name.includes("алёна") || name.includes("алена")) score += 40;
  else if (name.includes("yuri") || name.includes("юрий")) score += 28;
  if (name.includes("premium") || name.includes("enhanced") || name.includes("neural") || name.includes("natural")) score += 18;
  if (name.includes("compact") || name.includes("espeak") || name.includes("robot")) score -= 16;
  if (voice.localService) score += 4;
  return score;
}

function refreshVoice() {
  if (!window.speechSynthesis) return;
  const voices = window.speechSynthesis.getVoices().filter((voice) => voiceScore(voice) >= 0);
  voices.sort((a, b) => voiceScore(b) - voiceScore(a));
  russianVoice = voices[0] || null;
}

function speak(text) {
  if (!window.speechSynthesis) return;
  window.clearTimeout(speakTimer);
  window.speechSynthesis.cancel();
  refreshVoice();
  const utter = new SpeechSynthesisUtterance(text);
  if (russianVoice) {
    utter.voice = russianVoice;
    utter.lang = russianVoice.lang || "ru-RU";
  } else {
    utter.lang = "ru-RU";
  }
  utter.rate = 0.82;
  utter.pitch = 1.06;
  utter.volume = 0.94;
  speakTimer = window.setTimeout(() => {
    window.speechSynthesis.speak(utter);
  }, 40);
}

function showHome() {
  stopMedia();
  letterScreen.hidden = true;
  home.hidden = false;
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  window.scrollTo(0, homeScroll);
}

function stopMedia() {
  video.pause();
  video.removeAttribute("src");
  video.load();
  window.clearTimeout(speakTimer);
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

function openLetter(nextIndex, historyMode) {
  const leavingHome = !home.hidden;
  if (leavingHome) homeScroll = window.scrollY;
  index = Math.max(0, Math.min(LETTERS.length - 1, nextIndex));
  const item = LETTERS[index];
  home.hidden = true;
  letterScreen.hidden = false;
  if (leavingHome) window.scrollTo(0, 0);
  progress.textContent = (index + 1) + " из " + LETTERS.length;
  bigLetter.textContent = item.letter;
  wordEl.textContent = item.word;
  hint.textContent = "";
  fallbackLetter.textContent = item.letter;
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === LETTERS.length - 1;

  stopMedia();
  photo.hidden = true;
  photo.removeAttribute("src");
  photo.alt = "";
  video.hidden = true;
  video.removeAttribute("poster");
  fallback.hidden = false;

  const hasPhoto = PHOTOS.has(item.id);
  const hasVideo = VIDEOS.has(item.id);

  if (hasPhoto) {
    photo.src = mediaUrl(item.id, "jpg");
    photo.alt = item.letter + ", " + item.word;
    photo.hidden = false;
    fallback.hidden = true;
  } else {
    hint.textContent = "Картинка для этой буквы ещё не добавлена";
  }

  if (hasVideo) {
    video.src = mediaUrl(item.id, "mp4");
    video.hidden = false;
    if (hasPhoto) video.poster = mediaUrl(item.id, "jpg");
  }

  const url = "#" + item.id;
  if (historyMode === "push") history.pushState({ letter: item.id }, "", url);
  if (historyMode === "replace") history.replaceState({ letter: item.id }, "", url);
}

function renderGrid() {
  grid.replaceChildren();
  LETTERS.forEach((item, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "card";
    btn.setAttribute("role", "listitem");
    btn.setAttribute("aria-label", "Буква " + item.letter + ", " + item.word);
    const glyph = document.createElement("span");
    glyph.className = "glyph";
    glyph.textContent = item.letter;
    btn.append(glyph);
    btn.addEventListener("click", () => openLetter(i, "push"));
    grid.append(btn);

    if (!PHOTOS.has(item.id)) return;
    const img = new Image();
    img.onload = () => {
      btn.replaceChildren();
      img.alt = "";
      if (img.naturalWidth > img.naturalHeight) img.classList.add("wide");
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = item.letter;
      btn.append(img, badge);
    };
    img.src = mediaUrl(item.id, "jpg");
  });
}

document.getElementById("back").addEventListener("click", () => {
  showHome();
});

document.getElementById("listen").addEventListener("click", () => {
  speak(LETTERS[index].say);
});

prevBtn.addEventListener("click", () => openLetter(index - 1, "replace"));
nextBtn.addEventListener("click", () => openLetter(index + 1, "replace"));

window.addEventListener("popstate", () => {
  const id = location.hash.replace("#", "");
  const found = LETTERS.findIndex((item) => item.id === id);
  if (found >= 0) openLetter(found, "none");
  else showHome();
});

stage.addEventListener("touchstart", (event) => {
  touchX = event.changedTouches[0].clientX;
}, { passive: true });

stage.addEventListener("touchend", (event) => {
  if (touchX == null) return;
  const dx = event.changedTouches[0].clientX - touchX;
  touchX = null;
  if (Math.abs(dx) < 50) return;
  if (dx < 0 && index < LETTERS.length - 1) openLetter(index + 1, "replace");
  if (dx > 0 && index > 0) openLetter(index - 1, "replace");
}, { passive: true });

document.addEventListener("keydown", (event) => {
  if (letterScreen.hidden) return;
  if (event.key === "ArrowRight" && index < LETTERS.length - 1) openLetter(index + 1, "replace");
  if (event.key === "ArrowLeft" && index > 0) openLetter(index - 1, "replace");
  if (event.key === "Escape") showHome();
});

if (window.speechSynthesis) {
  refreshVoice();
  window.speechSynthesis.addEventListener("voiceschanged", refreshVoice);
}

renderGrid();

const startId = location.hash.replace("#", "");
const startIndex = LETTERS.findIndex((item) => item.id === startId);
if (startIndex >= 0) openLetter(startIndex, "none");

const ready = LETTERS.filter((item) => PHOTOS.has(item.id)).map((item) => item.letter);
readyNote.textContent = ready.length === LETTERS.length
  ? "Картинки есть у всех букв."
  : ready.length
    ? "Сейчас в азбуке есть картинки: " + ready.join(", ") + ". Остальные буквы уже можно открыть."
    : "Картинки букв ещё не добавлены.";

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
