const PHOTOS = new Set(["a", "b", "v", "g", "d", "e", "yo", "zh", "ze", "i", "j", "ka", "l", "m", "n", "o", "p", "r", "s", "t", "u", "f", "h", "ts", "ch", "sh", "sch", "hard", "y", "soft", "eh", "yu", "ya"]);
const VIDEOS = new Set();

const LETTERS = [
  { id: "a", letter: "А", word: "Арбуз", say: "Арбуз. Буква А." },
  { id: "b", letter: "Б", word: "Банан", say: "Банан. Буква Бэ." },
  { id: "v", letter: "В", word: "Вишня", say: "Вишня. Буква Вэ." },
  { id: "g", letter: "Г", word: "Гриб", say: "Гриб. Буква Гэ." },
  { id: "d", letter: "Д", word: "Дом", say: "Дом. Буква Дэ." },
  { id: "e", letter: "Е", word: "Ель", say: "Ель. Буква Е." },
  { id: "yo", letter: "Ё", word: "Ёжик", say: "Ёжик. Буква Ё." },
  { id: "zh", letter: "Ж", word: "Жираф", say: "Жираф. Буква Жэ." },
  { id: "ze", letter: "З", word: "Заяц", say: "Заяц. Буква Зэ." },
  { id: "i", letter: "И", word: "Игла", say: "Игла. Буква И." },
  { id: "j", letter: "Й", word: "Йогурт", say: "Йогурт. Буква И краткое." },
  { id: "ka", letter: "К", word: "Кукуруза", say: "Кукуруза. Буква Ка." },
  { id: "l", letter: "Л", word: "Лимон", say: "Лимон. Буква Эль." },
  { id: "m", letter: "М", word: "Мандарин", say: "Мандарин. Буква Эм." },
  { id: "n", letter: "Н", word: "Ножницы", say: "Ножницы. Буква Эн." },
  { id: "o", letter: "О", word: "Осьминог", say: "Осьминог. Буква О." },
  { id: "p", letter: "П", word: "Пингвин", say: "Пингвин. Буква Пэ." },
  { id: "r", letter: "Р", word: "Рыба", say: "Рыба. Буква Эр." },
  { id: "s", letter: "С", word: "Сыр", say: "Сыр. Буква Эс." },
  { id: "t", letter: "Т", word: "Тигр", say: "Тигр. Буква Тэ." },
  { id: "u", letter: "У", word: "Утка", say: "Утка. Буква У." },
  { id: "f", letter: "Ф", word: "Фламинго", say: "Фламинго. Буква Эф." },
  { id: "h", letter: "Х", word: "Хлеб", say: "Хлеб. Буква Ха." },
  { id: "ts", letter: "Ц", word: "Цыплёнок", say: "Цыплёнок. Буква Цэ." },
  { id: "ch", letter: "Ч", word: "Черепаха", say: "Черепаха. Буква Че." },
  { id: "sh", letter: "Ш", word: "Шоколад", say: "Шоколад. Буква Ша." },
  { id: "sch", letter: "Щ", word: "Щенок", say: "Щенок. Буква Ща." },
  { id: "hard", letter: "Ъ", word: "Твёрдый знак", say: "Твёрдый знак. Он есть в слове подъезд." },
  { id: "y", letter: "Ы", word: "Мышка", say: "Буква Ы. Как в слове мышка." },
  { id: "soft", letter: "Ь", word: "Мягкий знак", say: "Мягкий знак. Он есть в слове письмо." },
  { id: "eh", letter: "Э", word: "Эскимо", say: "Эскимо. Буква Э." },
  { id: "yu", letter: "Ю", word: "Юла", say: "Юла. Буква Ю." },
  { id: "ya", letter: "Я", word: "Яблоко", say: "Яблоко. Буква Я." }
];

const home = document.getElementById("home");
const letterScreen = document.getElementById("letter");
const grid = document.getElementById("grid");
const photo = document.getElementById("photo");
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

function speak(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ru-RU";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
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

document.getElementById("stage").addEventListener("touchstart", (event) => {
  touchX = event.changedTouches[0].clientX;
}, { passive: true });

document.getElementById("stage").addEventListener("touchend", (event) => {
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
