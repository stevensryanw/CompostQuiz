const quizQuestions = [
  {
    question: "Which item is good to add to a home compost bin?",
    options: ["Plastic wrap", "Glass jars", "Banana peels", "Aluminum foil"],
    correctIndex: 2
  },
  {
    question: "What gas is produced when organic waste breaks down in a landfill without oxygen?",
    options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Methane"],
    correctIndex: 3
  },
  {
    question: "In composting, what does the term 'feedstock' mean?",
    options: ["Materials added to the compost pile", "Only liquid fertilizer", "A compost thermometer", "The compost bin itself"],
    correctIndex: 0
  },
  {
    question: "How can you help event guests sort waste correctly?",
    options: ["Put one mixed bin in each area", "Use clear bin labels with specific examples", "Leave bins unlabeled so people decide", "Only explain the system after the event"],
    correctIndex: 1
  },
  {
    question: "Food-soiled paper like pizza boxes is best sent to:",
    options: ["Commercial Composting Facility", "Landfill", "Hazardous Waste Facility", "Recycling Facility"],
    correctIndex: 0
  },
  {
    question: "Which organization's stamp shows a product is certified compostable in commercial systems?",
    options: ["EPA", "USDA", "FEMA", "BPI"],
    correctIndex: 3
  },
  {
    question: "What does BPI certification focus on?",
    options: ["How waterproof a product is", "Breakdown performance and timeline in commercial composting", "Cost of an environmentally friendly product", "How strong packaging is"],
    correctIndex: 1
  },
  {
    question: "PLA (polylactic acid) is best described as:",
    options: ["A paper coating only", "A cleaning chemical", "A compostable plastic alternative", "A metal substitute"],
    correctIndex: 2
  },
  {
    question: "Which of these is a potential composting benefit?",
    options: ["All of the above", "Soil health improvement", "Greenhouse gas reduction", "Waste reduction"],
    correctIndex: 0
  },
  {
    question: "About __% of soils worldwide are moderately or highly degraded! Applying compost can help restore soil health.",
    options: ["67%", "33%", "3%", "12%"],
    correctIndex: 1
  },
  {
    question: "How can composting help with greenhouse gas reduction?",
    options: ["By creating carbon dioxide in landfills", "By requiring more single-use plastics", "By replacing all recycling", "By keeping organics out of landfills"],
    correctIndex: 3
  },
  {
    question: "Which of the following should you avoid adding to a backyard compost pile?",
    options: ["Meat", "Produce Stickers", "All of the above", "Dairy Products"],
    correctIndex: 2
  },
  {
    question: "Which of the following is not a type of composting?",
    options: ["Anaerobic Composting", "Municipal Composting", "Backyard Composting", "Commercial Composting"],
    correctIndex: 0
  },
  {
    question: "Why does contamination matter in compost collection?",
    options: ["It does not affect processing", "It can reduce compost quality and create processing issues", "It automatically turns into compost", "It always makes compost richer"],
    correctIndex: 1
  },
  {
    question: "__ is a model of composting that sources organic materials locally, engages the community in the composting process, and uses the compost produced in local soils",
    options: ["Anaerobic Digestion", "Recycling", "Community Composting", "Commercial Composting"],
    correctIndex: 2
  }
];

const levelProfiles = [
  {
    min: 0,
    max: 0,
    label: "Future Compostor",
    image: "assets/levelBuddys/futureComposter.png",
    resourcesTone: "resources-tone-future",
    resourcesMessage: "Your compost journey is just getting started! Explore the WasteNaut blog to learn more and get inspired."
  },
  {
    min: 1,
    max: 5,
    label: "Compost Curious",
    image: "assets/levelBuddys/compostCurious.png",
    resourcesTone: "resources-tone-curious",
    resourcesMessage: "Curiosity is the perfect compost ingredient! Keep your momentum going with the WasteNaut blog."
  },
  {
    min: 6,
    max: 10,
    label: "Pile Builder",
    image: "assets/levelBuddys/pileBuilder.png",
    resourcesTone: "resources-tone-builder",
    resourcesMessage: "Nice, you are building solid compost habits! A little more learning will take you to the next level."
  },
  {
    min: 11,
    max: 14,
    label: "Soil Scientist",
    image: "assets/levelBuddys/soilScientist.png",
    resourcesTone: "resources-tone-scientist",
    resourcesMessage: "You are running near expert mode! Check WasteNaut resources to learn more about why your efforts matter."
  },
  {
    min: 15,
    max: 15,
    label: "Master Composter",
    image: "assets/levelBuddys/masterComposter.png",
    resourcesTone: "resources-tone-master",
    resourcesMessage: "You know compost! Dive into our WasteNaut resources to learn more about why your effort matters."
  }
];

const shareArtwork = {
  earthBackground: "assets/earth-bg.jpg",
  wasteNautLogo: "assets/wastenaut.png"
};
const shareQuizUrl = "https://tinyurl.com/compost-quiz";

const state = {
  currentIndex: 0,
  answers: Array(quizQuestions.length).fill(null),
  latestResult: null,
  latestShareBlob: null,
  latestShareBlobPromise: null
};

const progressPill = document.getElementById("progress-pill");
const answeredPill = document.getElementById("answered-pill");
const questionText = document.getElementById("question-text");
const optionsGrid = document.getElementById("options-grid");
const navWarning = document.getElementById("nav-warning");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const quizStage = document.getElementById("quiz-stage");
const resultSection = document.getElementById("result");
const scoreLine = document.getElementById("score-line");
const levelLine = document.getElementById("level-line");
const reviewList = document.getElementById("review-list");
const buddyImage = document.getElementById("buddy-image");
const buddyName = document.getElementById("buddy-name");
const downloadPngBtn = document.getElementById("download-png-btn");
const sharePngBtn = document.getElementById("share-png-btn");
const copyLinkBtn = document.getElementById("copy-link-btn");
const shareStatus = document.getElementById("share-status");
const resourcesBox = document.getElementById("resources-box");
const resourcesMessage = document.getElementById("resources-message");
const resourceToneClasses = [
  "resources-tone-future",
  "resources-tone-curious",
  "resources-tone-builder",
  "resources-tone-scientist",
  "resources-tone-master"
];

function getLevelProfile(score) {
  return levelProfiles.find((profile) => score >= profile.min && score <= profile.max) || levelProfiles[0];
}

function getComposterLevel(score) {
  return getLevelProfile(score).label;
}

function getQuizUrl() {
  return shareQuizUrl;
}

function countAnswered() {
  return state.answers.filter((answer) => answer !== null).length;
}

function clearWarning() {
  navWarning.classList.add("hidden");
  navWarning.textContent = "";
}

function setWarning(message) {
  navWarning.classList.remove("hidden");
  navWarning.textContent = message;
}

function setShareStatus(message) {
  if (!message) {
    shareStatus.classList.add("hidden");
    shareStatus.textContent = "";
    return;
  }
  shareStatus.classList.remove("hidden");
  shareStatus.textContent = message;
}

function applyResourcesForLevel(levelProfile) {
  if (!resourcesBox || !resourcesMessage) return;
  resourcesMessage.textContent = levelProfile.resourcesMessage;
  resourcesBox.classList.remove(...resourceToneClasses);
  resourcesBox.classList.add(levelProfile.resourcesTone);
}

function selectAnswer(optionIndex) {
  state.answers[state.currentIndex] = optionIndex;
  clearWarning();
  renderQuestion();
}

function renderQuestion() {
  const question = quizQuestions[state.currentIndex];
  const selected = state.answers[state.currentIndex];

  progressPill.textContent = `Question ${state.currentIndex + 1} of ${quizQuestions.length}`;
  answeredPill.textContent = `Answered ${countAnswered()}/${quizQuestions.length}`;
  questionText.textContent = question.question;

  optionsGrid.innerHTML = question.options
    .map((option, optionIndex) => {
      const isSelected = selected === optionIndex;
      const selectedClass = isSelected ? "selected" : "";
      const ariaChecked = isSelected ? "true" : "false";

      return `
        <button
          type="button"
          class="option-btn ${selectedClass}"
          role="radio"
          aria-checked="${ariaChecked}"
          data-option-index="${optionIndex}"
        >
          ${option}
        </button>
      `;
    })
    .join("");

  prevBtn.disabled = state.currentIndex === 0;

  const isLastQuestion = state.currentIndex === quizQuestions.length - 1;
  nextBtn.classList.toggle("hidden", isLastQuestion);
  submitBtn.classList.toggle("hidden", !isLastQuestion);
}

function goToPreviousQuestion() {
  if (state.currentIndex === 0) return;
  clearWarning();
  state.currentIndex -= 1;
  renderQuestion();
}

function goToNextQuestion() {
  if (state.currentIndex >= quizQuestions.length - 1) return;
  clearWarning();
  state.currentIndex += 1;
  renderQuestion();
}

function calculateScore() {
  return quizQuestions.reduce((score, question, index) => {
    return state.answers[index] === question.correctIndex ? score + 1 : score;
  }, 0);
}

function formatSlug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function buildReviewCard(question, index) {
  const userAnswer = state.answers[index];
  const isCorrect = userAnswer === question.correctIndex;

  const optionMarkup = question.options
    .map((option, optionIndex) => {
      const isUserChoice = userAnswer === optionIndex;
      const isCorrectOption = optionIndex === question.correctIndex;

      let className = "review-option";
      let label = "";

      if (isCorrect && isUserChoice) {
        className += " user-correct";
        label = " - your answer";
      }

      if (!isCorrect && isUserChoice) {
        className += " user-wrong";
        label = " - your answer";
      }

      if (!isCorrect && isCorrectOption) {
        className += " correct-answer";
        label = " - correct answer";
      }

      return `<li class="${className}">${option}${label}</li>`;
    })
    .join("");

  return `
    <article class="review-card ${isCorrect ? "correct" : "incorrect"}">
      <p class="review-question">${index + 1}. ${question.question}</p>
      <p class="review-status">${isCorrect ? "Correct" : "Incorrect"}</p>
      <ul class="review-options">${optionMarkup}</ul>
    </article>
  `;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    if (window.location.protocol.startsWith("http")) {
      image.crossOrigin = "anonymous";
    }
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load image: ${src}`));
    image.src = new URL(src, window.location.href).href;
  });
}

function drawImageCover(ctx, image, x, y, width, height, zoom = 1) {
  const baseScale = Math.max(width / image.width, height / image.height);
  const scale = baseScale * zoom;
  const drawWidth = image.width * scale;
  const drawHeight = image.height * scale;
  const drawX = x + (width - drawWidth) / 2;
  const drawY = y + (height - drawHeight) / 2;
  ctx.drawImage(image, drawX, drawY, drawWidth, drawHeight);
}

function clipRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawWrappedLines(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let lineY = y;

  words.forEach((word) => {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, lineY);
      line = word;
      lineY += lineHeight;
      return;
    }
    line = testLine;
  });

  if (line) {
    ctx.fillText(line, x, lineY);
  }

  return lineY;
}

async function createResultPngBlob(resultData, options = {}) {
  const allowBuddyDraw = options.allowBuddyDraw !== false;
  const allowDecorDraw = options.allowDecorDraw !== false;

  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is unavailable.");

  let earthImage = null;
  let logoImage = null;
  if (allowDecorDraw) {
    try {
      earthImage = await loadImage(shareArtwork.earthBackground);
    } catch (error) {
      earthImage = null;
    }
    try {
      logoImage = await loadImage(shareArtwork.wasteNautLogo);
    } catch (error) {
      logoImage = null;
    }
  }

  if (earthImage) {
    drawImageCover(ctx, earthImage, 0, 0, 1080, 1920, 1.52);
    ctx.fillStyle = "rgba(10, 22, 70, 0.36)";
    ctx.fillRect(0, 0, 1080, 1920);
  } else {
    const gradient = ctx.createLinearGradient(0, 0, 1080, 1920);
    gradient.addColorStop(0, "#17278e");
    gradient.addColorStop(1, "#0b5f3e");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1080, 1920);
  }

  const headerTopY = 150;
  const logoSize = 340;
  const logoX = (1080 - logoSize) / 2;
  const logoY = headerTopY;
  const titleY = 560;
  const subtitleY = 624;
  const buddySize = 760;
  const buddyX = (1080 - buddySize) / 2;
  const buddyY = 660;
  const levelY = 1510;
  const scoreY = 1592;
  const sharePanelY = 1650;
  const sharePanelHeight = 200;
  const shareTitleY = 1710;
  const shareLinkY = 1786;

  if (logoImage) {
    ctx.save();
    ctx.drawImage(logoImage, logoX, logoY, logoSize, logoSize);
    ctx.restore();
  }

  ctx.shadowColor = "rgba(0, 0, 0, 0.25)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 4;

  ctx.fillStyle = "#fffaf2";
  ctx.font = "700 82px 'Source Serif 4', serif";
  ctx.textAlign = "center";
  ctx.fillText("Compost IQ", 540, titleY);
  ctx.fillStyle = "#dce4ff";
  ctx.font = "700 54px 'Source Serif 4', serif";
  ctx.fillText("What's your level?", 540, subtitleY);
  ctx.shadowColor = "transparent";

  let buddy = null;
  if (allowBuddyDraw) {
    if (buddyImage && buddyImage.complete && buddyImage.naturalWidth > 0) {
      buddy = buddyImage;
    } else {
      try {
        buddy = await loadImage(resultData.buddyImage);
      } catch (error) {
        buddy = null;
      }
    }
  }

  if (buddy && allowBuddyDraw) {
    ctx.drawImage(buddy, buddyX, buddyY, buddySize, buddySize);
  } else {
    ctx.fillStyle = "#e8ecff";
    ctx.fillRect(170, buddyY + 40, 740, 740);
    ctx.fillStyle = "#2d438f";
    ctx.font = "700 46px 'Source Serif 4', serif";
    ctx.textAlign = "center";
    ctx.fillText("Buddy image unavailable", 540, buddyY + 440);
  }

  ctx.fillStyle = "#fffaf2";
  ctx.font = "700 88px 'Source Serif 4', serif";
  ctx.textAlign = "center";
  ctx.shadowColor = "rgba(0, 0, 0, 0.34)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 4;
  ctx.fillText(resultData.level, 540, levelY);

  ctx.fillStyle = "#dce4ff";
  ctx.font = "700 62px 'Source Serif 4', serif";
  ctx.fillText(`Score: ${resultData.score} / ${quizQuestions.length}`, 540, scoreY);
  ctx.shadowColor = "transparent";

  ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
  clipRoundedRect(ctx, 90, sharePanelY, 900, sharePanelHeight, 26);
  ctx.fill();

  ctx.fillStyle = "#fffaf2";
  ctx.font = "700 44px 'Source Serif 4', serif";
  ctx.fillText("Take the quiz:", 540, shareTitleY);

  ctx.fillStyle = "#dce4ff";
  ctx.textAlign = "center";
  ctx.font = "700 48px 'Source Serif 4', serif";
  if (ctx.measureText(resultData.quizUrl).width > 860) {
    ctx.font = "700 40px 'Source Serif 4', serif";
  }
  ctx.fillText(resultData.quizUrl, 540, shareLinkY);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        try {
          const dataUrl = canvas.toDataURL("image/png");
          const base64 = dataUrl.split(",")[1];
          const binary = atob(base64);
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < binary.length; i += 1) {
            bytes[i] = binary.charCodeAt(i);
          }
          resolve(new Blob([bytes], { type: "image/png" }));
          return;
        } catch (error) {
          reject(new Error("Could not generate PNG."));
          return;
        }
      }
      resolve(blob);
    }, "image/png");
  });
}

function triggerBlobDownload(blob, filename) {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    link.remove();
    URL.revokeObjectURL(objectUrl);
  }, 1800);
}

async function ensureResultPngBlob() {
  if (state.latestShareBlob) {
    return state.latestShareBlob;
  }

  if (!state.latestShareBlobPromise) {
    state.latestShareBlobPromise = createResultPngBlob(state.latestResult, { allowBuddyDraw: true, allowDecorDraw: true })
      .catch(() => createResultPngBlob(state.latestResult, { allowBuddyDraw: false, allowDecorDraw: true }))
      .catch(() => createResultPngBlob(state.latestResult, { allowBuddyDraw: false, allowDecorDraw: false }))
      .then((blob) => {
        state.latestShareBlob = blob;
        return blob;
      })
      .finally(() => {
        state.latestShareBlobPromise = null;
      });
  }

  return state.latestShareBlobPromise;
}

async function downloadResultPng() {
  if (!state.latestResult) return;
  setShareStatus("");

  try {
    const blob = await ensureResultPngBlob();
    triggerBlobDownload(blob, `${formatSlug(state.latestResult.level)}-compost-iq-reel-1080x1920.png`);
    setShareStatus("PNG downloaded (1080x1920).");
  } catch (error) {
    setShareStatus(`Could not create PNG: ${error.message}`);
  }
}

async function shareResultPng() {
  if (!state.latestResult) return;
  setShareStatus("");

  try {
    const blob = await ensureResultPngBlob();
    const filename = `${formatSlug(state.latestResult.level)}-compost-iq-reel-1080x1920.png`;
    const file = new File([blob], filename, { type: "image/png" });
    const shareText = `I got ${state.latestResult.level} (${state.latestResult.score}/${quizQuestions.length}) on Compost IQ. Try it: ${state.latestResult.quizUrl}`;

    if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
      await navigator.share({
        title: "My Compost IQ Result",
        text: shareText,
        files: [file]
      });
      setShareStatus("Shared. On mobile, choose Instagram from the share sheet.");
      return;
    }

    triggerBlobDownload(blob, filename);
    setShareStatus("Direct file share is not supported here. PNG downloaded so you can upload to Instagram.");
  } catch (error) {
    if (error && error.name === "AbortError") {
      setShareStatus("Share canceled.");
      return;
    }
    setShareStatus(`Could not share PNG: ${error.message}`);
  }
}

async function copyQuizLink() {
  const url = getQuizUrl();
  setShareStatus("");

  try {
    await navigator.clipboard.writeText(url);
    setShareStatus("Quiz link copied.");
  } catch (error) {
    setShareStatus("Could not copy link. Please copy from your browser address bar.");
  }
}

function submitQuiz() {
  const unanswered = state.answers
    .map((answer, index) => ({ answer, index }))
    .filter((item) => item.answer === null);

  if (unanswered.length > 0) {
    const firstUnansweredIndex = unanswered[0].index;
    state.currentIndex = firstUnansweredIndex;
    renderQuestion();
    setWarning(`Please answer all questions before submitting. ${unanswered.length} remaining.`);
    return;
  }

  const score = calculateScore();
  const levelProfile = getLevelProfile(score);
  const level = levelProfile.label;
  const quizUrl = getQuizUrl();
  state.latestResult = {
    score,
    level,
    buddyImage: levelProfile.image,
    quizUrl
  };
  state.latestShareBlob = null;
  state.latestShareBlobPromise = null;

  scoreLine.textContent = `Score: ${score} / ${quizQuestions.length}`;
  levelLine.textContent = `Level: ${level}`;
  buddyImage.src = levelProfile.image;
  buddyImage.alt = `${level} level buddy`;
  buddyName.textContent = level;
  setShareStatus("");
  applyResourcesForLevel(levelProfile);

  reviewList.innerHTML = quizQuestions
    .map((question, index) => buildReviewCard(question, index))
    .join("");

  // Generate the share image as soon as results load for faster, more reliable button behavior.
  ensureResultPngBlob().catch(() => {});

  quizStage.classList.add("hidden");
  resultSection.classList.remove("hidden");
  resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

optionsGrid.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const optionButton = target.closest("button[data-option-index]");
  if (!(optionButton instanceof HTMLButtonElement)) return;

  const optionIndex = Number(optionButton.getAttribute("data-option-index"));
  selectAnswer(optionIndex);
});

prevBtn.addEventListener("click", goToPreviousQuestion);
nextBtn.addEventListener("click", goToNextQuestion);
submitBtn.addEventListener("click", submitQuiz);
downloadPngBtn.addEventListener("click", downloadResultPng);
sharePngBtn.addEventListener("click", shareResultPng);
copyLinkBtn.addEventListener("click", copyQuizLink);

renderQuestion();
