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

const selectors = {
  body: document.body,
  pathGrid: document.querySelector("[data-path-grid]"),
  response: document.querySelector("[data-ai-response]"),
  form: document.querySelector("[data-ai-form]"),
  question: document.querySelector("#ai-question"),
  skill: document.querySelector("#skill-select"),
  keyboard: document.querySelector("[data-keyboard]"),
  note: document.querySelector("[data-note]"),
  cents: document.querySelector("[data-cents]"),
  pitchBar: document.querySelector("[data-pitch-bar]"),
  corrections: document.querySelector("[data-corrections]"),
};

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
        </article>
      `;
    })
    .join("");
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

function runCoachFeature(config) {
  selectors.skill.value = config.skill;
  selectors.question.value = config.question;
  selectors.response.innerHTML = coachAnswer(config.question, config.skill);
  scrollToSection(config.target);
}

function showPitchDemo() {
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
  document.querySelector("[data-style]").value = "Gospel";
  document.querySelector("[data-mood]").value = "Hopeful";
  document.querySelector("[data-generate-result]").innerHTML = generateSong("Gospel", "Hopeful");
  scrollToSection("#studio");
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
  event.currentTarget.textContent = selectors.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
});

document.querySelector("[data-start-practice]").addEventListener("click", () => {
  scrollToSection("#practice");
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
  const input = document.querySelector("[data-song-input]");
  document.querySelector("[data-song-result]").innerHTML = analyzeSong(input.value);
});

document.querySelector("[data-generate]").addEventListener("click", () => {
  const style = document.querySelector("[data-style]").value;
  const mood = document.querySelector("[data-mood]").value;
  document.querySelector("[data-generate-result]").innerHTML = generateSong(style, mood);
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

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

renderPaths();
renderKeyboard();
