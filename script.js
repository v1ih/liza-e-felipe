const CONFIG = {
  coupleName: "Liza e Felipe",
  known: new Date("2025-07-11T12:00:00-03:00"),
  firstKiss: new Date("2025-07-11T12:00:00-03:00"),
  dating: new Date("2025-07-15T12:00:00-03:00"),
  valentines: new Date("2026-06-12T12:00:00-03:00"),
  photos: [
    "./assets/foto-01.jpeg",
    "./assets/foto-03.jpeg",
    "./assets/foto-04.jpeg",
    "./assets/foto-08.jpeg",
    "./assets/foto-09.jpeg"
  ]
};

const STORY_SLIDES = [
  {
    theme: "green",
    image: CONFIG.photos[0],
    label: "Love Wrapped",
    title: "O nosso ano em forma de história",
    description: "Um presente com replay infinito, feito só para nós.",
    footer: "feito com código, carinho e replay infinito"
  },
  {
    theme: "pink",
    image: CONFIG.photos[1],
    label: "Primeiro beijo",
    title: "11 de dezembro de 2025",
    description: "O capítulo que mudou o ritmo de tudo.",
    footer: "feito com código, carinho e replay infinito"
  },
  {
    theme: "blue",
    image: CONFIG.photos[2],
    label: "Conquista desbloqueada",
    title: "Escolher esse amor todos os dias",
    description: "Pequenos gestos, promessa grande.",
    footer: "feito com código, carinho e replay infinito"
  },
  {
    theme: "purple",
    image: null,
    label: "Para você",
    title: "Caminhos",
    description: "A vida me levou por muitos caminhos, mas nenhum tão bonito quanto aquele que me trouxe até você. Se eu tivesse que escolher tudo de novo, faria exatamente igual — só pra te encontrar outra vez.",
    footer: "feito com código, carinho e replay infinito"
  },
  {
    theme: "gold",
    image: CONFIG.photos[4],
    label: "Primeira foto",
    title: "A primeira foto nossa",
    description: "O primeiro clique do começo de tudo.",
    footer: "feito com código, carinho e replay infinito"
  },
  {
    theme: "dark",
    image: null,
    label: "Final",
    title: "Desde 15 de julho de 2025",
    description: () => `${daysSince(CONFIG.dating)} dias juntinhos, e ainda parece começo.`,
    footer: "feito com código, carinho e replay infinito"
  }
];

const WORD_PUZZLES = [
  {
    answer: "SORRISO",
    hint: "O detalhe que ilumina o seu dia",
    phrase: "Seu sorriso ilumina até o dia mais cinza."
  },
  {
    answer: "ABRACOS",
    hint: "O abraço que deixa tudo mais seguro",
    phrase: "Seus abraços são meu lugar preferido."
  },
  {
    answer: "CARINHO",
    hint: "O jeito doce que você cuida de nós",
    phrase: "O carinho que você me dá vira calor no coração."
  },
  {
    answer: "CUIDADO",
    hint: "O cuidado que faz nosso amor crescer",
    phrase: "Seu cuidado faz cada dia ser um presente."
  }
];

const ROULETTE_OPTIONS = [
  { label: "Café temático", detail: "Um café especial com nossa playlist favorita." },
  { label: "Cinema", detail: "Pipoca, filme e aquele abraço de sempre." },
  { label: "Sushi", detail: "Uma noite leve e cheia de risadas." },
  { label: "Hambúrguer", detail: "Com direito a muita conversa e carinho." },
  { label: "Filme em casa", detail: "Cobertor, velas e nosso cinema particular." },
  { label: "Parque", detail: "Um passeio tranquilo só para nós dois." }
];

const KEYBOARD_LETTERS = "QWERTYUIOPASDFGHJKLZXCVBNM".split("");
const oneDay = 1000 * 60 * 60 * 24;

function daysSince(date) {
  const today = new Date();
  return Math.max(0, Math.floor((today - date) / oneDay));
}

function setDateCounters() {
  document.querySelector("#knownDays").textContent = daysSince(CONFIG.known);
  document.querySelector("#kissDays").textContent = daysSince(CONFIG.firstKiss);
  document.querySelector("#datingDays").textContent = daysSince(CONFIG.dating);
  const storyDatingDays = document.querySelector("#storyDatingDays");
  if (storyDatingDays) storyDatingDays.textContent = daysSince(CONFIG.dating);
}

function revealOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.14 });

  document.querySelectorAll("section:not(.hero), .album-card, .panel, .share-card").forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

async function loadMemoriesFromBackend() {
  try {
    const response = await fetch("/.netlify/functions/memories");
    if (!response.ok) return;
    const data = await response.json();
    const title = document.querySelector(".hero-copy h2");
    if (data.headline && title) title.textContent = data.headline;
  } catch {
    // The static preview works without Netlify Functions; the deployed site will use this endpoint.
  }
}

function setupPhoneSlider() {
  const slides = document.querySelectorAll(".phone-screen .slide");
  const bars = document.querySelectorAll(".story-bars i");
  const prev = document.querySelector(".phone-controls .prev");
  const next = document.querySelector(".phone-controls .next");
  let currentSlide = 0;

  if (!slides.length || !bars.length || !prev || !next) return;

  function setSlide(index) {
    slides[currentSlide].classList.remove("active");
    bars[currentSlide].classList.remove("active");
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
    bars[currentSlide].classList.add("active");
  }

  prev.addEventListener("click", () => setSlide(currentSlide - 1));
  next.addEventListener("click", () => setSlide(currentSlide + 1));

  setInterval(() => setSlide(currentSlide + 1), 7000);
}

function setupRoulette() {
  const options = ROULETTE_OPTIONS;
  const wheel = document.querySelector("#wheel");
  const button = document.querySelector("#spin");
  const result = document.querySelector("#dateResult");
  let angle = 0;

  wheel.innerHTML = "";
  options.forEach((option) => {
    const span = document.createElement("span");
    span.textContent = option.label;
    wheel.appendChild(span);
  });

  button.addEventListener("click", () => {
    const index = Math.floor(Math.random() * options.length);
    angle += 1080 + (360 - index * 60);
    wheel.style.transform = `rotate(${angle}deg)`;
    result.textContent = "Girando...";
    setTimeout(() => {
      result.textContent = `Próximo momento: ${options[index].label}. ${options[index].detail}`;
    }, 2900);
  });
}

function renderWordPuzzle(puzzle) {
  const board = document.querySelector(".word-board");
  board.innerHTML = "";

  for (let row = 0; row < 5; row += 1) {
    const rowElement = document.createElement("div");
    rowElement.className = "word-row";

    for (let i = 0; i < puzzle.answer.length; i += 1) {
      const cell = document.createElement("span");
      cell.className = "word-cell";
      rowElement.appendChild(cell);
    }

    board.appendChild(rowElement);
  }

  const guessInput = document.querySelector("#wordGuess");
  guessInput.value = "";
  guessInput.placeholder = `Palavra com ${puzzle.answer.length} letras`;
  document.querySelector("#wordMessage").textContent = `Dica: ${puzzle.hint} • Você tem 5 tentativas.`;
  document.querySelector("#wordMessage").className = "word-message";
}

function setWordMessage(text, status = "") {
  const message = document.querySelector("#wordMessage");
  message.textContent = text;
  message.className = status ? `word-message ${status}` : "word-message";
}

function scoreGuess(guess, answer) {
  const result = Array.from({ length: answer.length }, () => "absent");
  const remaining = {};

  answer.split("").forEach((char, index) => {
    if (guess[index] === char) {
      result[index] = "correct";
    } else {
      remaining[char] = (remaining[char] || 0) + 1;
    }
  });

  guess.split("").forEach((char, index) => {
    if (result[index] === "correct") return;
    if (remaining[char]) {
      result[index] = "present";
      remaining[char] -= 1;
    }
  });

  return result;
}

function normalizeGuess(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Z]/gi, "")
    .toUpperCase()
    .slice(0, 7);
}

function updateKeyboard(letter, status) {
  const key = document.querySelector(`[data-key="${letter}"]`);
  if (!key) return;

  if (key.classList.contains("correct")) return;
  if (key.classList.contains("present") && status === "absent") return;

  key.classList.remove("correct", "present", "absent");
  key.classList.add(status);
}

function fillGuessRow(guess, puzzle, attemptIndex) {
  const row = document.querySelectorAll(".word-row")[attemptIndex];
  const answer = puzzle.answer;
  const score = scoreGuess(guess, answer);

  guess.split("").forEach((char, index) => {
    const cell = row.children[index];
    cell.textContent = char;
    cell.classList.add("revealed");
    cell.style.animationDelay = `${index * 80}ms`;

    setTimeout(() => {
      cell.classList.add(score[index]);
      updateKeyboard(char, score[index]);
    }, index * 80 + 230);
  });
}

function setupWordGame() {
  let currentPuzzle = WORD_PUZZLES[Math.floor(Math.random() * WORD_PUZZLES.length)];
  let attemptIndex = 0;

  renderWordPuzzle(currentPuzzle);

  const guessInput = document.querySelector("#wordGuess");
  const submitButton = document.querySelector("#submitGuess");
  const restartButton = document.querySelector("#restartWord");
  const keyboard = document.querySelector(".keyboard");

  keyboard.innerHTML = "";
  KEYBOARD_LETTERS.forEach((letter) => {
    const key = document.createElement("button");
    key.type = "button";
    key.className = "key";
    key.dataset.key = letter;
    key.textContent = letter;
    key.addEventListener("click", () => {
      guessInput.value = normalizeGuess(`${guessInput.value}${letter}`);
      updateCurrentRow();
    });
    keyboard.appendChild(key);
  });

  function updateCurrentRow() {
    const row = document.querySelectorAll(".word-row")[attemptIndex];
    if (!row) return;
    const letters = normalizeGuess(guessInput.value).split("");

    Array.from(row.children).forEach((cell, index) => {
      if (cell.classList.contains("revealed")) return;
      cell.textContent = letters[index] || "";
      cell.classList.toggle("filled", Boolean(letters[index]));
    });
  }

  guessInput.addEventListener("input", () => {
    guessInput.value = normalizeGuess(guessInput.value);
    updateCurrentRow();
  });

  guessInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") submitButton.click();
  });

  restartButton.addEventListener("click", () => {
    const previousAnswer = currentPuzzle.answer;
    const available = WORD_PUZZLES.filter((puzzle) => puzzle.answer !== previousAnswer);
    currentPuzzle = available[Math.floor(Math.random() * available.length)] || WORD_PUZZLES[0];
    attemptIndex = 0;
    submitButton.disabled = false;
    guessInput.disabled = false;
    document.querySelectorAll(".key").forEach((key) => {
      key.classList.remove("correct", "present", "absent");
    });
    renderWordPuzzle(currentPuzzle);
    guessInput.focus();
  });

  submitButton.addEventListener("click", () => {
    const guess = normalizeGuess(guessInput.value);

    if (!guess || guess.length !== currentPuzzle.answer.length) {
      setWordMessage(`Digite uma palavra com ${currentPuzzle.answer.length} letras.`, "error");
      return;
    }

    if (attemptIndex >= 5) {
      return;
    }

    fillGuessRow(guess, currentPuzzle, attemptIndex);

    if (guess === currentPuzzle.answer) {
      setWordMessage(`Acertou! ${currentPuzzle.phrase}`, "success");
      submitButton.disabled = true;
      guessInput.disabled = true;
      return;
    }

    attemptIndex += 1;

    if (attemptIndex >= 5) {
      setWordMessage(`Acabou! A palavra era ${currentPuzzle.answer}.`, "error");
      submitButton.disabled = true;
      guessInput.disabled = true;
      return;
    }

    setWordMessage(`Ainda não. Restam ${5 - attemptIndex} tentativas.`, "error");
    guessInput.value = "";
    updateCurrentRow();
  });
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = word;
      y += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, y);
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function coverImage(ctx, image, x, y, width, height) {
  const imageRatio = image.width / image.height;
  const targetRatio = width / height;
  let sx = 0;
  let sy = 0;
  let sw = image.width;
  let sh = image.height;

  if (imageRatio > targetRatio) {
    sw = image.height * targetRatio;
    sx = (image.width - sw) / 2;
  } else {
    sh = image.width / targetRatio;
    sy = (image.height - sh) / 2;
  }

  ctx.drawImage(image, sx, sy, sw, sh, x, y, width, height);
}

async function drawStory(kind) {
  const canvas = document.querySelector("#storyCanvas");
  const ctx = canvas.getContext("2d");
  const photo = await loadImage(kind === "beijo" ? CONFIG.photos[1] : CONFIG.photos[3]);
  const gradient = ctx.createLinearGradient(0, 0, 1080, 1920);
  gradient.addColorStop(0, "#08070d");
  gradient.addColorStop(.5, "#271232");
  gradient.addColorStop(1, "#701d39");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1080, 1920);
  ctx.fillStyle = "rgba(255,255,255,.08)";
  for (let i = 0; i < 44; i += 1) {
    ctx.beginPath();
    ctx.arc(Math.random() * 1080, Math.random() * 1920, Math.random() * 4 + 1, 0, Math.PI * 2);
    ctx.fill();
  }

  coverImage(ctx, photo, 120, 270, 840, 900);
  ctx.fillStyle = "rgba(0,0,0,.46)";
  ctx.fillRect(120, 960, 840, 210);

  ctx.fillStyle = "#ffd36a";
  ctx.font = "700 38px Inter, sans-serif";
  ctx.fillText("LOVE WRAPPED", 120, 180);

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 92px Inter, sans-serif";
  const titles = {
    tempo: `${daysSince(CONFIG.dating)} dias juntinhos`,
    beijo: "Nosso primeiro beijo",
    wrapped: "A faixa mais tocada"
  };
  wrapText(ctx, titles[kind] || titles.tempo, 120, 1320, 850, 96);

  ctx.fillStyle = "#e9dfff";
  ctx.font = "600 42px Inter, sans-serif";
  const subtitles = {
    tempo: "Desde 15 de julho de 2025.",
    beijo: "11 de dezembro de 2025.",
    wrapped: "A gente rindo em qualquer lugar."
  };
  wrapText(ctx, subtitles[kind] || subtitles.tempo, 120, 1510, 850, 54);

  ctx.fillStyle = "#49d17d";
  ctx.font = "800 34px Inter, sans-serif";
  ctx.fillText("feito com código, carinho e replay infinito", 120, 1740);

  const link = document.createElement("a");
  link.download = `story-${kind}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function downloadDataURL(dataUrl, filename) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getThemeGradient(ctx, theme) {
  const gradients = {
    green: ["#1ed760", "#050507"],
    pink: ["#f14bbf", "#090914"],
    blue: ["#6ee5ff", "#17134a"],
    purple: ["#7d4cff", "#07060c"],
    gold: ["#ffd36a", "#261a05"],
    dark: ["#151515", "#061109"]
  };
  const [start, end] = gradients[theme] || gradients.dark;
  const gradient = ctx.createLinearGradient(0, 0, 1080, 1920);
  gradient.addColorStop(0, start);
  gradient.addColorStop(1, end);
  return gradient;
}

async function renderStorySlide(canvas, slide) {
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = getThemeGradient(ctx, slide.theme);
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(255,255,255,.06)";
  for (let i = 0; i < 32; i += 1) {
    ctx.beginPath();
    ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 5 + 1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#ffd36a";
  ctx.font = "700 38px Inter, sans-serif";
  ctx.fillText(slide.label, 120, 140);

  if (slide.image) {
    const image = await loadImage(slide.image);
    coverImage(ctx, image, 120, 220, 840, 900);
    ctx.fillStyle = "rgba(0,0,0,.4)";
    ctx.fillRect(120, 1140, 840, 420);

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 72px Inter, sans-serif";
    wrapText(ctx, slide.title, 120, 1200, 840, 96);

    ctx.fillStyle = "#e9dfff";
    ctx.font = "600 42px Inter, sans-serif";
    wrapText(ctx, slide.description, 120, 1400, 840, 56);
  } else {
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 72px Inter, sans-serif";
    wrapText(ctx, slide.title, 120, 260, 840, 96);

    ctx.fillStyle = "#e9dfff";
    ctx.font = "600 42px Inter, sans-serif";
    const description = typeof slide.description === "function" ? slide.description() : slide.description;
    wrapText(ctx, description, 120, 420, 840, 54);
  }

  ctx.fillStyle = "#49d17d";
  ctx.font = "800 34px Inter, sans-serif";
  ctx.fillText(slide.footer, 120, 1860);
}

async function downloadAllStorySlidesAsImages() {
  const canvas = document.querySelector("#storyCanvas");
  if (!canvas) return;

  for (let index = 0; index < STORY_SLIDES.length; index += 1) {
    await renderStorySlide(canvas, STORY_SLIDES[index]);
    downloadDataURL(canvas.toDataURL("image/png"), `slide-${index + 1}.png`);
    await wait(250);
  }
}

async function downloadStorySlidesAsVideo() {
  const canvas = document.querySelector("#storyCanvas");
  if (!canvas) return;
  if (!window.MediaRecorder) {
    alert("Seu navegador não suporta download de vídeo. Use a opção de fotos.");
    return;
  }

  const stream = canvas.captureStream(30);
  const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
    ? "video/webm;codecs=vp9"
    : MediaRecorder.isTypeSupported("video/webm")
    ? "video/webm"
    : "";

  if (!mimeType) {
    alert("Não foi possível gerar o vídeo neste navegador. Use a opção de fotos.");
    return;
  }

  const recorder = new MediaRecorder(stream, { mimeType });
  const chunks = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size) chunks.push(event.data);
  };

  const stopped = new Promise((resolve) => {
    recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
  });

  recorder.start();

  for (const slide of STORY_SLIDES) {
    await renderStorySlide(canvas, slide);
    await wait(2200);
  }

  recorder.stop();
  const blob = await stopped;
  const url = URL.createObjectURL(blob);
  downloadDataURL(url, "story-slides.webm");
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

function setupStoryDownloads() {
  document.querySelectorAll("[data-download]").forEach((button) => {
    button.addEventListener("click", async () => {
      const kind = button.dataset.download;
      if (kind === "all") {
        await downloadAllStorySlidesAsImages();
      } else if (kind === "video") {
        await downloadStorySlidesAsVideo();
      } else {
        await drawStory(kind);
      }
    });
  });
}

function setupViewModes() {
  const modeButtons = document.querySelectorAll("[data-view-mode]");
  const modeOptions = document.querySelectorAll(".mode-option");
  const storyMode = document.querySelector(".story-mode");
  const closeStory = document.querySelector(".close-story");
  const slides = document.querySelectorAll(".story-slide");
  const progress = document.querySelectorAll(".story-progress i");
  const prev = document.querySelector(".story-prev");
  const next = document.querySelector(".story-next");
  let current = 0;
  let timer;

  if (!storyMode || !slides.length || !prev || !next || !progress.length) return;

  function syncModeButtons(mode) {
    if (!modeOptions.length) return;
    modeOptions.forEach((button) => {
      button.classList.toggle("active", button.dataset.viewMode === mode);
    });
  }

  function setSlide(index) {
    slides[current].classList.remove("active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");

    progress.forEach((bar, barIndex) => {
      bar.classList.toggle("active", barIndex === current);
      bar.classList.toggle("seen", barIndex < current);
    });

    clearInterval(timer);
    timer = setInterval(() => setSlide(current + 1), 7000);
  }

  function openSlides() {
    document.body.classList.add("slides-open");
    storyMode.setAttribute("aria-hidden", "false");
    syncModeButtons("slides");
    setSlide(current);
  }

  function closeSlides() {
    document.body.classList.remove("slides-open");
    storyMode.setAttribute("aria-hidden", "true");
    syncModeButtons("page");
    clearInterval(timer);
  }

  if (modeButtons.length) {
    modeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        if (button.dataset.viewMode === "slides") {
          openSlides();
        } else {
          closeSlides();
        }
      });
    });
  }

  if (closeStory) {
    closeStory.addEventListener("click", closeSlides);
  }

  prev.addEventListener("click", () => setSlide(current - 1));
  next.addEventListener("click", () => setSlide(current + 1));

  document.addEventListener("keydown", (event) => {
    if (!document.body.classList.contains("slides-open")) return;
    if (event.key === "Escape" && closeStory) closeSlides();
    if (event.key === "ArrowLeft") setSlide(current - 1);
    if (event.key === "ArrowRight") setSlide(current + 1);
  });

  setSlide(current);
}

setDateCounters();
revealOnScroll();
loadMemoriesFromBackend();
setupPhoneSlider();
setupStoryDownloads();
setupViewModes();
