const paths = [
  {
    name: "Piano",
    code: "PN",
    modules: ["Hand position", "Finger independence", "Chords", "Scales"],
    progress: { Beginner: 72, Intermediate: 44, Advanced: 18 },
  },
  {
    name: "Guitar",
    code: "GT",
    modules: ["Acoustic basics", "Electric tone", "Bass groove", "Chord changes"],
    progress: { Beginner: 58, Intermediate: 39, Advanced: 16 },
  },
  {
    name: "Voice",
    code: "VC",
    modules: ["Warmups", "Breathing", "Pitch", "Harmony"],
    progress: { Beginner: 81, Intermediate: 52, Advanced: 24 },
  },
  {
    name: "Drums",
    code: "DR",
    modules: ["Timing", "Rudiments", "Grooves", "Fills"],
    progress: { Beginner: 46, Intermediate: 28, Advanced: 12 },
  },
  {
    name: "Violin",
    code: "VN",
    modules: ["Bow hold", "Intonation", "Scales", "Simple songs"],
    progress: { Beginner: 33, Intermediate: 21, Advanced: 9 },
  },
  {
    name: "Theory",
    code: "TH",
    modules: ["Notes", "Intervals", "Harmony", "Circle of Fifths"],
    progress: { Beginner: 67, Intermediate: 48, Advanced: 27 },
  },
  {
    name: "Ear Training",
    code: "ER",
    modules: ["Intervals", "Chord quality", "Rhythm recall", "Melody memory"],
    progress: { Beginner: 52, Intermediate: 31, Advanced: 15 },
  },
  {
    name: "Production",
    code: "PR",
    modules: ["FL Studio", "Ableton", "Logic Pro", "Arrangement"],
    progress: { Beginner: 49, Intermediate: 34, Advanced: 14 },
  },
];

const notes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const keyboardNotes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B", "C", "D"];

const traineeRatings = [
  { label: "Vocal", value: 8.5 },
  { label: "Dance", value: 7.8 },
  { label: "Rap", value: 6.2 },
  { label: "Visual", value: 8.9 },
  { label: "Presence", value: 8.1 },
];

const companyStyles = {
  HYBE: "HYBE lens: self-expression plus precision. Today's focus is artistry, clean technique, and personal color.",
  JYP: "JYP lens: vocal foundation first. Today's focus is breath support, pitch stability, and clean musicality.",
  SM: "SM lens: complete performer balance. Today's focus is synchronization, vocal control, visuals, and technical polish.",
  YG: "YG lens: charisma and attitude. Today's focus is stage presence, confidence, delivery, and unique color.",
};

const kpopModules = {
  vocal: {
    title: "Vocal Training Drill",
    output:
      "Sing one chorus at 72 BPM. Score pitch, breath, vibrato, Korean pronunciation, emotion, and tone. Coach note: relax the jaw on higher notes and keep consonants crisp.",
    skill: "Voice",
    question: "Give me a K-pop vocal drill for pitch, breath control, vibrato, Korean pronunciation, and emotional delivery.",
  },
  dance: {
    title: "Choreography Score",
    output:
      "Dance drill loaded: 8-count chorus phrase. Metrics: timing 8.6, formation 8.2, body line 8.4, expression 7.9, energy 8.8, group sync 8.5.",
  },
  rap: {
    title: "Rap Training Drill",
    output:
      "Rap drill: write four bars at 96 BPM. Keep flow unbroken, land keywords on beats 2 and 4, practice Korean diction, then repeat with stronger stage command.",
  },
  aegyo: {
    title: "Aegyo Coaching",
    output:
      "Aegyo prompt: playful but confident. Score expression, tone, gestures, authenticity, and audience appeal. Coach note: make the expression smaller and more natural.",
  },
  group: {
    title: "Group Sync Plan",
    output:
      "Group plan: 4 members in diamond formation. Roles: leader vocal, main dancer, rapper, visual. Goal: 9/10 timing precision before adding camera movement.",
  },
  production: {
    title: "K-pop Production Plan",
    output:
      "Comeback track plan: intro chant, verse rap, pre-chorus lift, explosive hook, dance break, final chorus ad-libs. Use neon synth bass and wide vocal stacks.",
  },
  audition: {
    title: "Mock Audition Result",
    output:
      "Mock audition score: 8.7/10. Vocal 9.1, dance 8.6, rap 7.8, visuals 8.4, stage presence 8.8. Result: callback invited. Next step: sharpen dance precision.",
  },
  comeback: {
    title: "Comeback Timeline",
    output:
      "Comeback plan: Week 1 concept and hook, Week 2 choreography, Week 3 vocal recording, Week 4 performance polish, Week 5 mock showcase.",
  },
};

const selectors = {
  body: document.body,
  pathGrid: document.querySelector("[data-path-grid]"),
  response: document.querySelector("[data-ai-response]"),
  form: document.querySelector("[data-ai-form]"),
  question: document.querySelector("#ai-question"),
  skill: document.querySelector("#skill-select"),
  search: document.querySelector("#global-search"),
  keyboard: document.querySelector("[data-keyboard]"),
  note: document.querySelector("[data-note]"),
  cents: document.querySelector("[data-cents]"),
  pitchBar: document.querySelector("[data-pitch-bar]"),
  corrections: document.querySelector("[data-corrections]"),
  ratingBars: document.querySelector("[data-rating-bars]"),
  kpopOutput: document.querySelector("[data-kpop-output]"),
  traineeOverall: document.querySelector("[data-trainee-overall]"),
  trainingHours: document.querySelector("[data-training-hours]"),
  auditionsPassed: document.querySelector("[data-auditions-passed]"),
  authModal: document.querySelector("[data-auth-modal]"),
  authForm: document.querySelector("[data-auth-form]"),
  authEmail: document.querySelector("[data-auth-email]"),
  authPassword: document.querySelector("[data-auth-password]"),
  userChip: document.querySelector("[data-user-chip]"),
  toast: document.querySelector("[data-toast]"),
};

const testAccount = {
  name: "Demo Learner",
  email: "demo@bytevie.ai",
  password: "ByteVie123",
};

const defaultAppState = {
  signedIn: false,
  user: null,
  plan: "Free",
  lessonsUsed: 0,
  certificates: 8,
  downloads: [],
  teacherActions: [],
  payments: [],
};

let appState = loadState();

const featurePrompts = {
  teacher: {
    target: "#coach",
    skill: "Piano",
    question: "Teach me C Major on piano with a simple beginner exercise.",
  },
  voice: {
    target: "#coach",
    skill: "Voice",
    question: "Coach my singing pitch, breath support, tone, vibrato, timing, and pronunciation.",
  },
  theory: {
    target: "#coach",
    skill: "Music Theory",
    question: "Explain intervals, chords, and the Circle of Fifths like I am new to music theory.",
  },
};

let activeLevel = "Beginner";
let audioContext;
let analyser;
let microphone;
let listening = false;

function loadState() {
  try {
    return { ...defaultAppState, ...JSON.parse(localStorage.getItem("bytevie-state") || "{}") };
  } catch (error) {
    return { ...defaultAppState };
  }
}

function saveState() {
  localStorage.setItem("bytevie-state", JSON.stringify(appState));
}

function notify(message) {
  selectors.toast.textContent = message;
  selectors.toast.hidden = false;
  window.clearTimeout(notify.timeout);
  notify.timeout = window.setTimeout(() => {
    selectors.toast.hidden = true;
  }, 3600);
}

function updateAccountUI() {
  if (!selectors.userChip) return;
  selectors.userChip.textContent = appState.signedIn ? `${appState.user.name} · ${appState.plan}` : "Sign In";
  document.querySelectorAll("[data-plan-action]").forEach((button) => {
    const selected = button.dataset.planAction === appState.plan;
    button.textContent = selected ? `${button.dataset.planAction} Active` : planButtonText(button.dataset.planAction);
    button.classList.toggle("is-active-plan", selected);
  });
}

function planButtonText(plan) {
  if (plan === "Free") return "Start Free ->";
  if (plan === "Pro") return "Start Pro Trial ->";
  return "Go Master ->";
}

function openAuthModal() {
  selectors.authEmail.value = testAccount.email;
  selectors.authPassword.value = testAccount.password;
  selectors.authModal.hidden = false;
  selectors.authEmail.focus();
}

function closeAuthModal() {
  selectors.authModal.hidden = true;
}

function signIn(email, password) {
  if (email.trim().toLowerCase() !== testAccount.email || password !== testAccount.password) {
    notify("Use the test account: demo@bytevie.ai / ByteVie123");
    return false;
  }

  appState = {
    ...appState,
    signedIn: true,
    user: { name: testAccount.name, email: testAccount.email },
  };
  saveState();
  updateAccountUI();
  closeAuthModal();
  notify("Signed in with the ByteVie test account.");
  return true;
}

function requireAccount(actionName = "this service") {
  if (appState.signedIn) return true;
  openAuthModal();
  notify(`Sign in with the test account to use ${actionName}.`);
  return false;
}

function renderPaths() {
  selectors.pathGrid.innerHTML = paths
    .map((path) => {
      const progress = path.progress[activeLevel];
      return `
        <article class="path-card">
          <div class="path-top">
            <span class="path-icon">${path.code}</span>
            <div>
              <h3>${path.name}</h3>
              <small>${activeLevel} path</small>
            </div>
          </div>
          <div class="progress-track" aria-label="${path.name} progress ${progress}%">
            <span style="width:${progress}%"></span>
          </div>
          <ul class="module-list">
            ${path.modules.map((module) => `<li>${module}</li>`).join("")}
          </ul>
          <button class="chip-button" type="button" data-start-lesson="${path.name}">Start ${path.name}</button>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll("[data-start-lesson]").forEach((button) => {
    button.addEventListener("click", () => startLesson(button.dataset.startLesson));
  });
}

function renderKeyboard(activeNote = "") {
  selectors.keyboard.innerHTML = keyboardNotes
    .map((note) => {
      const isBlack = note.includes("#");
      const clean = note.replace("#", " sharp");
      const hit = activeNote && note.replace("#", "") === activeNote.replace("#", "");
      return `<button class="key ${isBlack ? "black" : ""} ${hit ? "is-hit" : ""}" type="button" aria-label="${clean}"><span>${note}</span></button>`;
    })
    .join("");
}

function renderTraineeRatings(activeLabel = "") {
  if (!selectors.ratingBars) return;
  selectors.ratingBars.innerHTML = traineeRatings
    .map((rating) => {
      const active = rating.label === activeLabel ? " aria-current=\"true\"" : "";
      return `
        <div class="rating-row"${active}>
          <span>${rating.label}</span>
          <div class="rating-track"><span style="width:${rating.value * 10}%"></span></div>
          <strong>${rating.value.toFixed(1)}</strong>
        </div>
      `;
    })
    .join("");
}

function coachAnswer(question, skill) {
  const trimmed = question.trim();
  const topic = (trimmed || `Teach me ${skill.toLowerCase()}`).replace(/[.!?]+$/, "");
  return `
    <strong>${skill} coach plan</strong>
    <p>Start simple: ${topic}. First, listen once and name the target sound. Then practice slowly for 5 minutes before adding speed or expression.</p>
    <p><strong>Exercise:</strong> play or sing four steady counts, pause, then repeat with a metronome at 72 BPM. Track accuracy, timing, and comfort.</p>
    <p><strong>Goal:</strong> finish today with one clean repetition three times in a row.</p>
  `;
}

function analyzeSong(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const difficulty = words > 80 ? "Intermediate" : words > 30 ? "Beginner+" : "Beginner";
  return `
    <strong>Song breakdown</strong>
    <p>Estimated key: C major or A minor. Feel: steady 4/4. Difficulty: ${difficulty}.</p>
    <p>Try chords: C - G - Am - F. Practice rhythm with down, down-up, up-down-up. Add melody after the chord changes feel automatic.</p>
  `;
}

function generateSong(style, mood) {
  const progressions = {
    Gospel: "C - F - G - C with a passing Am",
    Afrobeat: "Dm7 - G - Cmaj7 over a syncopated groove",
    Pop: "C - G - Am - F",
    Jazz: "Dm7 - G7 - Cmaj7 - A7",
    Classical: "I - V - vi - IV with simple counter melody",
    "R&B": "Am9 - Dm9 - G13 - Cmaj9",
    Country: "G - D - Em - C",
    "Hip Hop": "Fm - Db - Ab - Eb",
  };
  return `
    <strong>${mood} ${style} idea</strong>
    <p>Chords: ${progressions[style]}. Melody: start on scale degree 3, step down, then leap back to 5 for the hook.</p>
    <p>Lyric hook: "I keep the rhythm, I keep the light." Backing track: 92 BPM, warm keys, tight bass, and a clean clap on beats 2 and 4.</p>
  `;
}

function scrollToSection(selector) {
  document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function startLesson(instrument) {
  if (!requireAccount(`${instrument} lessons`)) return;
  const planLimit = appState.plan === "Free" ? 5 : Infinity;
  if (appState.lessonsUsed >= planLimit) {
    scrollToSection("#pricing");
    notify("Free plan lesson limit reached. Choose Pro or Master to continue.");
    return;
  }

  appState.lessonsUsed += 1;
  saveState();
  selectors.skill.value = instrument === "Theory" ? "Music Theory" : instrument;
  selectors.question.value = `Start my ${activeLevel.toLowerCase()} ${instrument} lesson for today.`;
  selectors.response.innerHTML = coachAnswer(selectors.question.value, selectors.skill.value);
  scrollToSection("#coach");
  notify(`${instrument} lesson started. Lesson ${appState.lessonsUsed}${appState.plan === "Free" ? "/5" : ""} saved.`);
}

function activatePlan(plan, provider = "Test checkout") {
  if (!requireAccount(`${plan} plan`)) return;
  appState.plan = plan;
  appState.payments.push({
    plan,
    provider,
    date: new Date().toISOString(),
    status: plan === "Free" ? "active" : "trial-active",
  });
  if (plan !== "Free" && !appState.downloads.includes("offline-starter-pack")) {
    appState.downloads.push("offline-starter-pack");
  }
  saveState();
  updateAccountUI();
  notify(plan === "Free" ? "Free plan is active." : `${plan} trial activated through ${provider}.`);
}

function runPaymentService(provider) {
  if (!requireAccount(provider)) return;
  const targetPlan = appState.plan === "Free" ? "Pro" : appState.plan;
  activatePlan(targetPlan, provider);
  selectors.response.innerHTML = `
    <strong>${provider} checkout ready</strong>
    <p>Test payment approved for ${targetPlan}. Your account now has ${targetPlan} services, saved progress, certificates, and offline downloads.</p>
  `;
  scrollToSection("#coach");
}

function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function issueCertificate(student = appState.user?.name || "Demo Learner") {
  if (!requireAccount("certificates")) return;
  appState.certificates += 1;
  saveState();
  downloadTextFile(
    "bytevie-certificate.txt",
    `ByteVie Music AI Certificate\nStudent: ${student}\nPlan: ${appState.plan}\nIssued: ${new Date().toLocaleString()}\nAchievement: Music practice milestone completed.`
  );
  notify("Certificate generated and downloaded.");
}

function runTeacherAction(action) {
  if (!requireAccount("teacher tools")) return;
  const actions = {
    breath: "Breath drill assigned to Ada M. Voice warmup added to her next lesson.",
    transitions: "Chord transition review assigned to Noah K. Guitar drill saved.",
    certificate: "Certificate issued to Maya O. Download started.",
  };
  appState.teacherActions.push({ action, date: new Date().toISOString() });
  saveState();
  if (action === "certificate") issueCertificate("Maya O.");
  selectors.response.innerHTML = `<strong>Teacher action complete</strong><p>${actions[action]}</p>`;
  notify(actions[action]);
}

function runSearch(query) {
  const term = query.trim();
  if (!term) return;
  const match = paths.find((path) => path.name.toLowerCase().includes(term.toLowerCase()));
  if (match) {
    startLesson(match.name);
    return;
  }
  selectors.question.value = term;
  selectors.skill.value = term.toLowerCase().includes("voice") ? "Voice" : term.toLowerCase().includes("guitar") ? "Guitar" : "Music Theory";
  selectors.response.innerHTML = coachAnswer(term, selectors.skill.value);
  scrollToSection("#coach");
  notify("Search opened a matching AI coach answer.");
}

function runCoachFeature(config) {
  if (!requireAccount("AI coach")) return;
  selectors.skill.value = config.skill;
  selectors.question.value = config.question;
  selectors.response.innerHTML = coachAnswer(config.question, config.skill);
  scrollToSection(config.target);
}

function showPitchDemo() {
  if (!requireAccount("pitch detection")) return;
  listening = false;
  document.querySelector("[data-mic-toggle]").textContent = "Enable Mic";
  selectors.note.textContent = "A4";
  selectors.cents.textContent = "8 cents sharp - ease down slightly";
  selectors.pitchBar.style.marginLeft = "54%";
  renderKeyboard("A");
  selectors.corrections.innerHTML = `
    <li><span></span> Demo pitch detected: A4 is slightly sharp.</li>
    <li><span></span> Relax the jaw or reduce finger pressure, then center the meter.</li>
    <li><span></span> Use Enable Mic for live input from your voice or instrument.</li>
  `;
  scrollToSection("#practice");
}

function showPracticePlan() {
  if (!requireAccount("practice companion")) return;
  selectors.note.textContent = "C4";
  selectors.cents.textContent = "Practice plan loaded";
  selectors.pitchBar.style.marginLeft = "50%";
  renderKeyboard("C");
  selectors.corrections.innerHTML = `
    <li><span></span> Daily lesson: 5 minutes C major scale, 5 minutes rhythm claps, 5 minutes song phrase.</li>
    <li><span></span> Weak area: rhythm consistency. Start at 72 BPM before increasing speed.</li>
    <li><span></span> Goal: three clean repetitions with relaxed hands and steady timing.</li>
  `;
  scrollToSection("#practice");
}

function runSongFeature() {
  if (!requireAccount("song generator")) return;
  document.querySelector("[data-style]").value = "Gospel";
  document.querySelector("[data-mood]").value = "Hopeful";
  document.querySelector("[data-generate-result]").innerHTML = generateSong("Gospel", "Hopeful");
  scrollToSection("#studio");
}

function runKpopAction(action) {
  if (!requireAccount("K-pop training")) return;
  const module = kpopModules[action];
  if (!module || !selectors.kpopOutput) return;

  selectors.kpopOutput.innerHTML = `<strong>${module.title}</strong><p>${module.output}</p>`;

  if (action === "vocal") {
    runCoachFeature({ target: "#coach", skill: module.skill, question: module.question });
    selectors.kpopOutput.innerHTML = `<strong>${module.title}</strong><p>${module.output}</p><p>The AI coach has been loaded with a matching vocal prompt.</p>`;
  }

  if (action === "production") {
    document.querySelector("[data-style]").value = "Pop";
    document.querySelector("[data-mood]").value = "Energetic";
    document.querySelector("[data-generate-result]").innerHTML = generateSong("Pop", "Energetic");
  }

  if (action === "audition") {
    selectors.auditionsPassed.textContent = "4";
    selectors.traineeOverall.textContent = "8.7";
  }

  if (action === "comeback") {
    selectors.trainingHours.textContent = "162";
  }

  const activeMap = {
    vocal: "Vocal",
    dance: "Dance",
    rap: "Rap",
    aegyo: "Visual",
    group: "Presence",
    production: "Presence",
    audition: "Presence",
    comeback: "Presence",
  };
  renderTraineeRatings(activeMap[action] || "");
  scrollToSection("#kpop");
}

function chooseCompanyStyle(style) {
  if (!requireAccount("company training styles")) return;
  if (!selectors.kpopOutput) return;
  document.querySelectorAll("[data-company-style]").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.companyStyle === style);
  });
  selectors.kpopOutput.innerHTML = `<strong>${style} Training Style</strong><p>${companyStyles[style]}</p>`;
  renderTraineeRatings(style === "JYP" ? "Vocal" : style === "SM" ? "Dance" : "Presence");
}

function handleFeatureAction(action) {
  if (featurePrompts[action]) {
    runCoachFeature(featurePrompts[action]);
    return;
  }
  if (action === "pitch") showPitchDemo();
  if (action === "practice") showPracticePlan();
  if (action === "song") runSongFeature();
}

function runCommunityAction(action) {
  if (!requireAccount("community services")) return;
  const communityPlans = {
    choir: {
      skill: "Voice",
      question: "Prepare me for Choir Harmony Lab with a 10-minute harmony warmup.",
    },
    challenge: {
      skill: "Piano",
      question: "Give me today's 30-Day Piano Chords challenge with a simple scoring goal.",
    },
    teacher: {
      skill: "Music Theory",
      question: "Schedule a Teacher Q&A prep plan and list three questions I should ask.",
    },
  };
  runCoachFeature({ target: "#coach", ...communityPlans[action] });
}

function frequencyToNote(frequency) {
  const midi = Math.round(12 * Math.log2(frequency / 440) + 69);
  const note = notes[((midi % 12) + 12) % 12];
  const octave = Math.floor(midi / 12) - 1;
  const expected = 440 * 2 ** ((midi - 69) / 12);
  const cents = Math.round(1200 * Math.log2(frequency / expected));
  return { note: `${note}${octave}`, baseNote: note, cents };
}

function autoCorrelate(buffer, sampleRate) {
  let rms = 0;
  for (const sample of buffer) rms += sample * sample;
  rms = Math.sqrt(rms / buffer.length);
  if (rms < 0.01) return null;

  let bestOffset = -1;
  let bestCorrelation = 0;
  const maxSamples = Math.floor(buffer.length / 2);
  const correlations = new Array(maxSamples);

  for (let offset = 8; offset < maxSamples; offset += 1) {
    let correlation = 0;
    for (let i = 0; i < maxSamples; i += 1) {
      correlation += Math.abs(buffer[i] - buffer[i + offset]);
    }
    correlation = 1 - correlation / maxSamples;
    correlations[offset] = correlation;
    if (correlation > bestCorrelation) {
      bestCorrelation = correlation;
      bestOffset = offset;
    }
  }

  if (bestCorrelation < 0.9 || bestOffset === -1) return null;
  return sampleRate / bestOffset;
}

function listenLoop() {
  if (!listening) return;
  const buffer = new Float32Array(analyser.fftSize);
  analyser.getFloatTimeDomainData(buffer);
  const frequency = autoCorrelate(buffer, audioContext.sampleRate);

  if (frequency) {
    const pitch = frequencyToNote(frequency);
    selectors.note.textContent = pitch.note;
    selectors.cents.textContent = pitch.cents === 0 ? "Centered pitch" : `${Math.abs(pitch.cents)} cents ${pitch.cents > 0 ? "sharp" : "flat"}`;
    selectors.pitchBar.style.marginLeft = `${Math.max(0, Math.min(98, 50 + pitch.cents / 2))}%`;
    renderKeyboard(pitch.baseNote);
    selectors.corrections.innerHTML = `
      <li><span></span> ${Math.abs(pitch.cents) < 12 ? "Great intonation. Hold that breath support." : "Adjust slowly toward the center before moving to the next note."}</li>
      <li><span></span> Keep the attack gentle so the note starts cleanly.</li>
      <li><span></span> Repeat the same pitch three times, then add rhythm.</li>
    `;
  }

  requestAnimationFrame(listenLoop);
}

async function toggleMic(button) {
  if (!requireAccount("live microphone coaching")) return;
  if (listening) {
    listening = false;
    microphone?.mediaStream?.getTracks().forEach((track) => track.stop());
    button.textContent = "Enable Mic";
    selectors.note.textContent = "--";
    selectors.cents.textContent = "Microphone standby";
    renderKeyboard();
    return;
  }

  try {
    audioContext = new AudioContext();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    microphone = audioContext.createMediaStreamSource(stream);
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 2048;
    microphone.connect(analyser);
    listening = true;
    button.textContent = "Stop Mic";
    listenLoop();
  } catch (error) {
    selectors.cents.textContent = "Mic unavailable. Check browser permission.";
  }
}

document.querySelector("[data-menu]").addEventListener("click", () => {
  selectors.body.classList.toggle("nav-open");
});

document.querySelector("[data-theme-toggle]").addEventListener("click", (event) => {
  selectors.body.classList.toggle("dark");
  event.currentTarget.textContent = selectors.body.classList.contains("dark") ? "Neon Mode" : "Midnight Mode";
});

document.querySelector("[data-open-auth]").addEventListener("click", () => {
  if (appState.signedIn) {
    notify(`Signed in as ${appState.user.email}. Current plan: ${appState.plan}.`);
    return;
  }
  openAuthModal();
});

document.querySelector("[data-close-auth]").addEventListener("click", closeAuthModal);

selectors.authModal.addEventListener("click", (event) => {
  if (event.target === selectors.authModal) closeAuthModal();
});

selectors.authForm.addEventListener("submit", (event) => {
  event.preventDefault();
  signIn(selectors.authEmail.value, selectors.authPassword.value);
});

document.querySelector("[data-use-test-account]").addEventListener("click", () => {
  selectors.authEmail.value = testAccount.email;
  selectors.authPassword.value = testAccount.password;
  signIn(testAccount.email, testAccount.password);
});

document.querySelector("[data-start-practice]").addEventListener("click", () => {
  if (!requireAccount("practice mode")) return;
  showPracticePlan();
});

document.querySelectorAll("[data-nav-link]").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll("[data-nav-link]").forEach((item) => item.classList.remove("is-active"));
    link.classList.add("is-active");
    selectors.body.classList.remove("nav-open");
  });
});

document.querySelectorAll("[data-level]").forEach((button) => {
  button.addEventListener("click", () => {
    activeLevel = button.dataset.level;
    document.querySelectorAll("[data-level]").forEach((item) => item.classList.remove("is-selected"));
    button.classList.add("is-selected");
    renderPaths();
  });
});

selectors.form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!requireAccount("AI coach")) return;
  selectors.response.innerHTML = coachAnswer(selectors.question.value, selectors.skill.value);
});

document.querySelector("[data-mic-toggle]").addEventListener("click", (event) => {
  if (!navigator.mediaDevices?.getUserMedia) {
    selectors.cents.textContent = "This browser does not expose microphone access.";
    return;
  }
  toggleMic(event.currentTarget);
});

document.querySelector("[data-breakdown]").addEventListener("click", () => {
  if (!requireAccount("song breakdown")) return;
  const input = document.querySelector("[data-song-input]");
  document.querySelector("[data-song-result]").innerHTML = analyzeSong(input.value);
  notify("Song breakdown created and saved to this session.");
});

document.querySelector("[data-generate]").addEventListener("click", () => {
  if (!requireAccount("song generator")) return;
  const style = document.querySelector("[data-style]").value;
  const mood = document.querySelector("[data-mood]").value;
  document.querySelector("[data-generate-result]").innerHTML = generateSong(style, mood);
  notify(`${mood} ${style} idea generated.`);
});

document.querySelectorAll("[data-feature-action]").forEach((button) => {
  button.addEventListener("click", () => {
    handleFeatureAction(button.dataset.featureAction);
  });
});

document.querySelectorAll("[data-community-action]").forEach((button) => {
  button.addEventListener("click", () => {
    runCommunityAction(button.dataset.communityAction);
  });
});

document.querySelectorAll("[data-kpop-action]").forEach((button) => {
  button.addEventListener("click", () => {
    runKpopAction(button.dataset.kpopAction);
  });
});

document.querySelectorAll("[data-company-style]").forEach((button) => {
  button.addEventListener("click", () => {
    chooseCompanyStyle(button.dataset.companyStyle);
  });
});

document.querySelectorAll("[data-plan-action]").forEach((button) => {
  button.addEventListener("click", () => {
    activatePlan(button.dataset.planAction);
  });
});

document.querySelectorAll("[data-service-action]").forEach((button) => {
  button.addEventListener("click", () => {
    runPaymentService(button.dataset.serviceAction);
  });
});

document.querySelectorAll("[data-teacher-action]").forEach((button) => {
  button.addEventListener("click", () => {
    runTeacherAction(button.dataset.teacherAction);
  });
});

selectors.search.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  runSearch(selectors.search.value);
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

renderPaths();
renderKeyboard();
renderTraineeRatings();
updateAccountUI();
