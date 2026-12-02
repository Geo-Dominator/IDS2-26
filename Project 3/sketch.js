// Edit these entries to add track metadata and adjust each track's tempo.
const playlists = [
  {
    id: "cosmicMix", name: "Cosmic Mix", subtitle: "Songs for the cosmos", color: "#b28cff",
    tracks: [
      { file: "Auf Achse - Franz Ferdinand (128k).wav", title: "Auf Achse", artist: "Franz Ferdinand", length: "4:20", bpm: 125 },
      { file: "Gorillaz_-_Fire_Flies_(Official_Visualiser).wav", title: "Fire Flies", artist: "Gorillaz", length: "3:52", bpm: 135 },
      { file: "James_E._Gray_-_Modular_Robotics_(Official_Music_Video).wav", title: "Modular Robotics", artist: "James E. Gray", length: "4:21", bpm: 160 },
      { file: "Muse - Knights of Cydonia [HD] - MrMuseLyrics (128k).wav", title: "Knights of Cydonia", artist: "Muse", length: "6:07", bpm: 138 },
      { file: "Red Vox - Stranded.wav", title: "Stranded", artist: "Red Vox", length: "10:45", bpm: 129 }
    ]
  },
  {
    id: "nyxMix", name: "Nyx Mix", subtitle: "Bugcore Bugcore Bugcore", color: "#f583d6",
    tracks: [
      { file: "A-Bit_of_Smash_Bros.wav", title: "A Bit of Smash Bros", artist: "Joe Jeremiah", length: "4:07", bpm: 152 },
      { file: "DELTARUNE_-_REVOLVANIA_(THE_WORLD_REVOLVING_x_Megalovania_Remix).wav", title: "Revolvania", artist: "RetroSpector", length: "4:01", bpm: 190 },
      { file: "Flow_Worms_(Perfect)_-_Bits_&_Bops.wav", title: "Flow Worms", artist: "Bits and Bops", length: "2:07", bpm: 118 },
      { file: "ILLIT_(아일릿)_'체포하겠어_(You’re_Under_Arrest)’_Official_MV.wav", title: "체포하겠어", artist: "ILLIT", length: "3:09", bpm: 146 },
      { file: "Weird_Al_Yankovic_-_Polka_Face_(Official_4K_Video).wav", title: "Polka Face", artist: "Weird Al Yankovic", length: "4:47", bpm: 170 }
    ]
  },
  {
    id: "tellyMix", name: "Telly Mix", subtitle: "My Personal Favorites", color: "#62d8c8",
    tracks: [
      { file: "Hi-fi_Rush_OST_Captive_Normals(Rekka_Boss).wav", title: "Captive Normals", artist: "Glass Pyramids", length: "4:15", bpm: 142 },
      { file: "KAT_x_Aku_P_-_Affection_Addiction_ft._POPY_(SynthV_Original_Song).wav", title: "Affection Addiction", artist: "KAT x Aku P", length: "3:46", bpm: 160 },
      { file: "KEYGEN_CHURCH_-_Tenebre_Rosso_Sangue_(ULTRAKILL_Soundtrack).wav", title: "Tenebre Rosso Sangue", artist: "Keygen Church", length: "3:54", bpm: 176 },
      { file: "The_Blue_Stones_-_Shakin'_Off_The_Rust_[Official_Lyric_Video].wav", title: "Shakin' Off The Rust", artist: "The Blue Stones", length: "3:42", bpm: 111 },
      { file: "the_less_i_know_the_better_but_michael_it's_your_birthday_today_-_Original_Full_Version.wav", title: "The Less I Know The Better...?", artist: "Vance Joy", length: "3:38", bpm: 117 }
    ]
  },
  {
    id: "trashMix", name: "Trash Mix", subtitle: "Look, it's the name of the guy", color: "#ff9d67",
    tracks: [
      { file: "Are You There - Deane (128k).wav", title: "Are You There", artist: "Deane", length: "3:01", bpm: 134 },
      { file: "Go With The Flow - Queens Of The Stone Age (128k).wav", title: "Go With The Flow", artist: "Queens Of The Stone Age", length: "3:07", bpm: 110 },
      { file: "Hush - Muse (128k).wav", title: "Hush", artist: "Muse", length: "3:56", bpm: 160 },
      { file: "dangerous-corp-w-0-tcix.wav", title: "Dangerous Corp", artist: "MASTER BOOT RECORD", length: "7:14", bpm: 146 },
      { file: "shut-up-and-drive-ievslx.wav", title: "Shut Up And Drive", artist: "Techno Mike", length: "2:39", bpm: 155 }
    ]
  },
  {
    id: "Geo Mix", name: "Geo Mix", subtitle: "Totally not a Telly Mix 2", color: "#78a9ff",
    tracks: [
      { file: "2MUCH2BEAR_-_Five_Nights_at_Frickbear's_3_OST.wav", title: "2MUCH2BEAR", artist: "Five Nights at Frickbear's 3", length: "4:42", bpm: 130 },
      { file: "Lent_(2023_Remaster).wav", title: "Lent (2023 Remaster)", artist: "Autoheart", length: "3:16", bpm: 102 },
      { file: "Polite_Fiction_-_Carry_On_(We'll_Be_Here_When_You_Get_Back).wav", title: "Carry On (We'll Be Here When You Get Back)", artist: "Polite Fiction", length: "3:30", bpm: 146 },
      { file: "Pronoun_Palace_-_Stereotype.wav", title: "Stereotype", artist: "Pronoun Palace", length: "2:14", bpm: 158 },
      { file: "Ringtone_(gay_little_version)_-_Discord.wav", title: "Ringtone...?", artist: "Discord", length: "2:12", bpm: 142 }
    ]
  },
  {
    id: "darkMix", name: "Dark Mix", subtitle: "Some might consider these quite Trixy", color: "#746b9e",
    tracks: [
      { file: "Fox_Stevenson_-_Victory_Over_Truth_(Official_Audio).wav", title: "Victory Over Truth", artist: "Fox Stevenson", length: "3:13", bpm: 172 },
      { file: "H.S_-_(Official_Music_Video).wav", title: "H.S", artist: "Tom Cardy", length: "3:55", bpm: 120 },
      { file: "Lyn_Lapid_'the_alternative'_Lyrics_[Color_Coded_Eng]_ShadowByYoongi.wav", title: "The Alternative", artist: "Lyn Lapid", length: "3:03", bpm: 156 },
      { file: "Nano_-_Hysteria.wav", title: "Hysteria", artist: "Nano", length: "4:10", bpm: 105 },
      { file: "Spoken_For_ft._Kasane_Teto.wav", title: "Spoken For (feat. Kasane Teto)", artist: "Flavor Folly", length: "4:14", bpm: 138 }
    ]
  },
  {
    id: "inkMix", name: "Ink Mix", subtitle: "Hopefully I got the right songs", color: "#db7093",
    tracks: [
      { file: "Love_In_A_Bottle_Sing-Along_-_Hazbin_Hotel_S2_Prime_Video.wav", title: "Love in a Bottle", artist: "Hazbin Hotel", length: "2:20", bpm: 101 },
      { file: "Oshi_no_Ko_-_IDOL_ENGLISH_Ver_AmaLee.wav", title: "IDOL (English Ver.)", artist: "AmaLee", length: "3:32", bpm: 164 },
      { file: "Writing_on_the_Wall_-_Will_Stetson_[MV]_【Kaveh_Fansong】.wav", title: "Writing on the Wall", artist: "Will Stetson", length: "4:36", bpm: 136 },
      { file: "the_living_tombstone_-_lazy.wav", title: "Lazy", artist: "The Living Tombstone", length: "3:17", bpm: 182 },
      { file: "みきとP_『_ロキ_』_MV.wav", title: "ロキ", artist: "みきとP", length: "3:50", bpm: 150 }
    ]
  },
  {
    id: "medoMix", name: "Medo Mix", subtitle: "They plan on adding more", color: "#e5a84b",
    tracks: [
      { file: "Rico_Nasty_-_You_Can't_Run_From_Me_Cyberpunk_Edgerunners_2_(Original_Series_Soundtrack).wav", title: "You Can't Run From Me", artist: "Rico Nasty", length: "3:56", bpm: 190 },
      { file: "The_Larping_Tombstone_-_Looping_the_Rooms_(Larping_the_Rooms)_(Remix).wav", title: "Looping the Rooms (Remix)", artist: "The Larping Tombstone", length: "2:30", bpm: 160 }
    ]
  }
];

const screens = ["home-screen", "mix-screen", "track-screen", "game-screen"];
const mixGrid = document.getElementById("mix-grid");
const trackList = document.getElementById("track-list");
const audio = document.getElementById("music-player");
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const analysisCache = new Map();
let analysisAudioContext = null;
const difficultyMultipliers = { easy: 0.75, medium: 1, hard: 1.25 };
const obstacleApproachTolerance = 24;
const game = {
  active: false, paused: false, finished: false, lastFrame: 0, elapsed: 0, score: 0,
  lives: 3, maxLives: 3, clearStreak: 10, best: Number(localStorage.getItem("beatRunBest") || 0), bpm: 120, playerSpeed: 120,
  difficulty: "medium", obstacleSpeed: 220,
  obstacles: [], nextSpawn: 1, beatPulse: 0, analysisEvents: null, nextAnalysisEvent: 0, runId: 0, jumpUntil: 0, slideUntil: 0,
  blockUntil: 0, attackUntil: 0, invulnerableUntil: 0, laneShift: 0,
  currentMix: null, currentTrack: null, soundOn: true
};

document.getElementById("best-value").textContent = scoreText(game.best);
document.getElementById("enter-button").addEventListener("click", () => showScreen("mix"));
document.querySelectorAll("[data-screen]").forEach((button) => {
  button.addEventListener("click", () => showScreen(button.dataset.screen));
});
document.getElementById("game-back").addEventListener("click", leaveGame);
document.getElementById("pause-button").addEventListener("click", togglePause);
document.getElementById("resume-button").addEventListener("click", togglePause);
document.getElementById("retry-button").addEventListener("click", () => startTrack(game.currentMix, game.currentTrack));
document.getElementById("sound-button").addEventListener("click", toggleSound);

function showScreen(name) {
  const screenId = `${name}-screen`;
  screens.forEach((id) => document.getElementById(id).classList.toggle("hidden", id !== screenId));
  if (name !== "game") {
    game.runId += 1;
    game.active = false;
    audio.pause();
  }
}

function readableFile(file) {
  return file.replace(/\.wav$/i, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
}

function audioPath(mix, file) {
  return `playlists/${mix.id}/${file.split("/").map(encodeURIComponent).join("/")}`;
}

async function analyzeTrack(mix, track, obstacleSpeed) {
  const url = audioPath(mix, track.file);
  const cacheKey = `${url}::${track.bpm}::${obstacleSpeed}`;
  if (analysisCache.has(cacheKey)) return analysisCache.get(cacheKey);

  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) throw new Error("Web Audio is not supported in this browser.");
  if (!analysisAudioContext) analysisAudioContext = new AudioContextConstructor();
  await analysisAudioContext.resume();

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not load audio for analysis (${response.status}).`);
  const audioBuffer = await analysisAudioContext.decodeAudioData(await response.arrayBuffer());
  const events = groupNearbyEvents(extractAudioEvents(audioBuffer, track.bpm), obstacleSpeed);
  analysisCache.set(cacheKey, events);
  return events;
}

function extractAudioEvents(audioBuffer, bpm) {
  // Short energy windows detect transients; separated frequency bands assign obstacle types.
  const sampleRate = audioBuffer.sampleRate;
  const frameSize = Math.max(1, Math.floor(sampleRate * 0.08));
  const frameCount = Math.ceil(audioBuffer.length / frameSize);
  const channels = Array.from({ length: audioBuffer.numberOfChannels }, (_, index) => audioBuffer.getChannelData(index));
  const lowCoefficient = 1 - Math.exp(-2 * Math.PI * 180 / sampleRate);
  const highCoefficient = 1 - Math.exp(-2 * Math.PI * 2500 / sampleRate);
  const frames = [];
  let lowState = 0;
  let highState = 0;

  for (let frame = 0; frame < frameCount; frame += 1) {
    const start = frame * frameSize;
    const end = Math.min(start + frameSize, audioBuffer.length);
    let totalEnergy = 0;
    let bassEnergy = 0;
    let midEnergy = 0;
    let trebleEnergy = 0;

    for (let sampleIndex = start; sampleIndex < end; sampleIndex += 1) {
      let sample = 0;
      for (let channelIndex = 0; channelIndex < channels.length; channelIndex += 1) {
        sample += channels[channelIndex][sampleIndex];
      }
      sample /= channels.length;
      lowState += lowCoefficient * (sample - lowState);
      highState += highCoefficient * (sample - highState);
      const mid = highState - lowState;
      const treble = sample - highState;
      totalEnergy += sample * sample;
      bassEnergy += lowState * lowState;
      midEnergy += mid * mid;
      trebleEnergy += treble * treble;
    }

    const length = Math.max(1, end - start);
    frames.push({
      time: start / sampleRate,
      energy: Math.sqrt(totalEnergy / length),
      bass: Math.sqrt(bassEnergy / length),
      mid: Math.sqrt(midEnergy / length),
      treble: Math.sqrt(trebleEnergy / length)
    });
  }

  const smoothedEnergy = frames.map((frame, index) => {
    const previous = frames[Math.max(0, index - 1)].energy;
    const next = frames[Math.min(frames.length - 1, index + 1)].energy;
    return (previous + frame.energy + next) / 3;
  });
  const onsets = smoothedEnergy.map((energy, index) => {
    const previous = smoothedEnergy[Math.max(0, index - 2)];
    return Math.max(0, energy - previous) / (previous + 0.008);
  });
  const positiveOnsets = onsets.filter((onset) => onset > 0);
  const onsetThreshold = Math.max(0.06, percentile(positiveOnsets, 0.52));
  const energies = frames.map((frame) => frame.energy);
  const energyThreshold = Math.max(0.008, percentile(energies, 0.24) * 0.8);
  // Use tighter beat spacing in high-energy sections so busy passages stay dense.
  const actionThreshold = percentile(energies, 0.62);
  const energyScale = Math.max(energyThreshold, percentile(energies, 0.9));
  const onsetScale = Math.max(onsetThreshold, percentile(positiveOnsets, 0.95));
  const beatDuration = 60 / bpm;
  const events = [];
  let lastEventTime = -beatDuration;

  frames.forEach((frame, index) => {
    const onset = onsets[index];
    if (onset < onsetThreshold || frame.energy < energyThreshold) return;
    if (onset < onsets[Math.max(0, index - 1)] || onset < onsets[Math.min(onsets.length - 1, index + 1)]) return;
    const baselineStart = Math.max(0, index - 24);
    const baselineEnd = Math.max(baselineStart, index - 4);
    let baselineEnergy = 0;
    for (let baselineIndex = baselineStart; baselineIndex < baselineEnd; baselineIndex += 1) {
      baselineEnergy += energies[baselineIndex];
    }
    const baselineLength = baselineEnd - baselineStart;
    const baseline = baselineLength ? baselineEnergy / baselineLength : energyThreshold;
    const prominence = frame.energy / (baseline + 0.005);
    if (prominence < 1.04) return;

    const bandTotal = frame.bass + frame.mid + frame.treble + 0.0001;
    const bassRatio = frame.bass / bandTotal;
    const midRatio = frame.mid / bandTotal;
    const trebleRatio = frame.treble / bandTotal;
    const loudness = Math.min(1, frame.energy / energyScale);
    const density = frame.energy >= actionThreshold ? 0.48 : 0.85;
    const minimumGap = Math.max(0.22, beatDuration * density * (1 - 0.18 * loudness));
    if (frame.time - lastEventTime < minimumGap) return;
    events.push({
      time: frame.time,
      intensity: Math.min(1, onset / onsetScale),
      loudness,
      bassRatio,
      midRatio,
      trebleRatio
    });
    lastEventTime = frame.time;
  });

  const phaseOrigin = events[0]?.time ?? 0;
  const beatSubdivision = beatDuration / 2;
  const filledEvents = [];
  let previousTime = 0;

  function gapLimitAt(time) {
    const frameIndex = Math.min(frames.length - 1, Math.floor(time / (frameSize / sampleRate)));
    const frame = frames[frameIndex];
    if (frame && frame.energy >= actionThreshold) {
      return Math.max(0.24, beatDuration * 0.75);
    }
    return Math.max(0.9, Math.min(1.6, beatDuration * 1.5));
  }

  function addGapFill(targetTime) {
    const time = Math.max(0, Math.min(audioBuffer.duration, targetTime));
    const frameIndex = Math.min(frames.length - 1, Math.floor(time / (frameSize / sampleRate)));
    const frame = frames[frameIndex];
    if (!frame) return;
    const bandTotal = frame.bass + frame.mid + frame.treble + 0.0001;
    filledEvents.push({
      time,
      intensity: 0.25,
      loudness: Math.min(1, frame.energy / energyScale),
      bassRatio: frame.bass / bandTotal,
      midRatio: frame.mid / bandTotal,
      trebleRatio: frame.treble / bandTotal,
      fallback: true
    });
  }

  events.forEach((event) => {
    while (event.time - previousTime > gapLimitAt((previousTime + event.time) / 2)) {
      const desiredTime = previousTime + gapLimitAt(previousTime);
      const beatIndex = Math.ceil((desiredTime - phaseOrigin) / beatSubdivision);
      let fillTime = phaseOrigin + beatIndex * beatSubdivision;
      if (fillTime <= previousTime + 0.1) fillTime += beatSubdivision;
      if (fillTime >= event.time - 0.1) fillTime = desiredTime;
      if (fillTime >= event.time || fillTime <= previousTime) break;
      addGapFill(fillTime);
      previousTime = fillTime;
    }
    filledEvents.push(event);
    previousTime = event.time;
  });

  while (audioBuffer.duration - previousTime > gapLimitAt((previousTime + audioBuffer.duration) / 2)) {
    const desiredTime = previousTime + gapLimitAt(previousTime);
    const beatIndex = Math.ceil((desiredTime - phaseOrigin) / beatSubdivision);
    let fillTime = phaseOrigin + beatIndex * beatSubdivision;
    if (fillTime <= previousTime + 0.1) fillTime += beatSubdivision;
    if (fillTime > audioBuffer.duration) fillTime = desiredTime;
    if (fillTime >= audioBuffer.duration || fillTime <= previousTime) break;
    addGapFill(fillTime);
    previousTime = fillTime;
  }

  filledEvents.sort((a, b) => a.time - b.time);
  events.splice(0, events.length, ...filledEvents);

  const bassThreshold = Math.max(0.35, percentile(events.map((event) => event.bassRatio), 0.7));
  const trebleThreshold = Math.max(0.12, percentile(events.map((event) => event.trebleRatio), 0.7));
  events.forEach((event, index) => {
    const midDominant = event.midRatio > event.bassRatio && event.midRatio > event.trebleRatio;
    if (midDominant) {
      event.type = index % 2 === 0 ? "enemy" : "blockade";
    } else {
      const bassPeak = event.bassRatio / bassThreshold;
      const treblePeak = event.trebleRatio / trebleThreshold;
      event.type = bassPeak >= treblePeak ? "pit" : "projectile";
    }
  });

  return events;
}

function percentile(values, fraction) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.floor((sorted.length - 1) * fraction))];
}

function groupNearbyEvents(events, obstacleSpeed) {
  const comboWindow = 100 / obstacleSpeed;
  const maxComboSpan = comboWindow * 1.35;
  const groups = [];
  let index = 0;
  let lastGroupTime = -Infinity;

  while (index < events.length) {
    if (events[index].time - lastGroupTime < comboWindow) {
      index += 1;
      continue;
    }

    const members = [events[index]];
    const firstTime = events[index].time;
    index += 1;
    while (
      index < events.length &&
      events[index].time - members[members.length - 1].time <= comboWindow &&
      events[index].time - firstTime <= maxComboSpan
    ) {
      members.push(events[index]);
      index += 1;
    }
    const types = [...new Set(members.map((event) => event.type))];
    groups.push({
      ...members[members.length - 1],
      type: types[0],
      types: types.slice(0, 2),
      intensity: Math.max(...members.map((event) => event.intensity)),
      loudness: Math.max(...members.map((event) => event.loudness)),
      combined: types.length > 1,
      sourceCount: members.length
    });
    lastGroupTime = members[members.length - 1].time;
  }
  return groups;
}

function renderMixes() {
  mixGrid.innerHTML = "";
  playlists.forEach((mix, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "mix-card";
    card.style.setProperty("--mix-color", mix.color);
    card.innerHTML = `<span class="mix-index">0${index + 1} / MIX</span><span class="mix-art"></span><span class="mix-name">${mix.name}</span><span class="mix-subtitle">${mix.subtitle}</span><span class="mix-count">${mix.tracks.length} TRACKS</span><span class="mix-open">↗</span>`;
    card.addEventListener("click", () => openMix(mix));
    mixGrid.append(card);
  });
}

function openMix(mix) {
  game.currentMix = mix;
  document.getElementById("track-eyebrow").textContent = `02 / ${mix.name.toUpperCase()}`;
  document.getElementById("track-heading").innerHTML = `Choose your <span>soundtrack.</span>`;
  document.getElementById("track-counter").textContent = `${String(mix.tracks.length).padStart(2, "0")} TRACKS`;
  document.getElementById("aside-mix-name").textContent = mix.name.toUpperCase();
  trackList.replaceChildren();
  mix.tracks.forEach((track, index) => {
    const title = track.title.trim() || readableFile(track.file);
    const artist = track.artist.trim() || "ARTIST TBD";
    const row = document.createElement("button");
    row.type = "button";
    row.className = "track-row";
    row.innerHTML = `<span class="track-main"><span class="track-play">▶</span><span class="track-info"><span class="track-title">${escapeHTML(title)}</span><span class="track-artist">${escapeHTML(artist)}</span></span></span><span class="track-bpm">${track.bpm} BPM</span><span class="track-length">${track.length || "--:--"}</span><span class="track-arrow">↗</span>`;
    row.title = `Audio file: ${track.file}`;
    row.addEventListener("click", () => startTrack(mix, index));
    trackList.append(row);
  });
  showScreen("track");
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

async function startTrack(mix, trackIndex) {
  const track = mix.tracks[trackIndex];
  if (!track || !Number.isFinite(track.bpm) || track.bpm <= 0) {
    document.getElementById("game-status").textContent = "TRACK BPM MUST BE A POSITIVE NUMBER";
    return;
  }
  const runId = ++game.runId;
  game.currentMix = mix;
  game.currentTrack = trackIndex;
  game.bpm = track.bpm;
  game.playerSpeed = track.bpm;
  game.difficulty = document.getElementById("difficulty-select").value;
  game.obstacleSpeed = getObstacleSpeed(track.bpm, game.difficulty);
  game.elapsed = 0;
  game.score = 0;
  game.lives = 3;
  game.clearStreak = 10;
  game.obstacles = [];
  game.nextSpawn = 1;
  game.analysisEvents = null;
  game.nextAnalysisEvent = 0;
  game.jumpUntil = 0;
  game.slideUntil = 0;
  game.blockUntil = 0;
  game.attackUntil = 0;
  game.invulnerableUntil = 0;
  game.finished = false;
  game.paused = false;
  game.active = false;
  document.getElementById("playing-title").textContent = track.title.trim() || readableFile(track.file);
  document.getElementById("playing-artist").textContent = track.artist.trim() || mix.name;
  document.getElementById("game-overlay").classList.add("hidden");
  document.getElementById("overlay-eyebrow").textContent = "PAUSED";
  document.getElementById("overlay-title").textContent = "Catch your breath.";
  document.getElementById("overlay-copy").textContent = "The beat will be right here.";
  document.getElementById("resume-button").classList.remove("hidden");
  document.getElementById("game-status").textContent = "ANALYZING TRACK WAVEFORM...";
  document.getElementById("sound-button").textContent = game.soundOn ? "♫  SOUND ON" : "♫  SOUND OFF";
  updateGameHUD();
  showScreen("game");
  audio.pause();
  audio.src = audioPath(mix, track.file);
  audio.currentTime = 0;
  audio.muted = true;
  const playbackReady = audio.play().then(() => true).catch((error) => {
    console.warn("Could not start track playback before analysis.", error);
    return false;
  });

  try {
    const events = await analyzeTrack(mix, track, game.obstacleSpeed);
    if (runId !== game.runId) return;
    if (events.length) {
      game.analysisEvents = events;
      document.getElementById("game-status").textContent = `WAVEFORM READY — ${events.length} OBSTACLES`;
    } else {
      game.analysisEvents = null;
      document.getElementById("game-status").textContent = "NO CLEAR AUDIO SPIKES — USING BPM TIMING";
    }
  } catch (error) {
    console.error("Track waveform analysis failed; using BPM-based obstacle timing.", error);
    if (runId !== game.runId) return;
    game.analysisEvents = null;
    document.getElementById("game-status").textContent = "WAVEFORM ANALYSIS FAILED — USING BPM TIMING";
  }

  const canPlay = await playbackReady;
  if (runId !== game.runId) return;
  audio.pause();
  audio.currentTime = 0;
  audio.muted = !game.soundOn;
  game.active = true;
  if (canPlay) {
    try {
      await audio.play();
    } catch (error) {
      console.error("Track audio could not be played.", error);
      document.getElementById("game-status").textContent = "AUDIO COULD NOT START — CHECK THE TRACK FILE";
    }
  } else {
    document.getElementById("game-status").textContent = "AUDIO COULD NOT START — CHECK THE TRACK FILE";
  }
  if (runId !== game.runId) return;
  if (game.analysisEvents) {
    document.getElementById("game-status").textContent =
      `WAVEFORM SYNC — ${game.analysisEvents.length} OBSTACLES`;
  } else if (!audio.error) {
    document.getElementById("game-status").textContent = "RUNNING ON BPM TIMING";
  }
  game.lastFrame = performance.now();
  requestAnimationFrame(gameFrame);
}

function leaveGame() {
  game.active = false;
  game.paused = false;
  audio.pause();
  showScreen("track");
}

function togglePause() {
  if (!game.active || game.finished) return;
  game.paused = !game.paused;
  const overlay = document.getElementById("game-overlay");
  overlay.classList.toggle("hidden", !game.paused);
  document.getElementById("overlay-eyebrow").textContent = "PAUSED";
  document.getElementById("overlay-title").textContent = "Catch your breath.";
  document.getElementById("overlay-copy").textContent = "The beat will be right here.";
  if (game.paused) {
    audio.pause();
    document.getElementById("game-status").textContent = "PAUSED — PRESS SPACE TO RESUME";
  } else {
    if (game.soundOn) audio.play().catch(() => {
      document.getElementById("game-status").textContent = "AUDIO COULD NOT RESUME — USE SOUND TOGGLE";
    });
    document.getElementById("game-status").textContent = "RUNNING ON THE BEAT";
    game.lastFrame = performance.now();
    requestAnimationFrame(gameFrame);
  }
}

function toggleSound() {
  game.soundOn = !game.soundOn;
  audio.muted = !game.soundOn;
  document.getElementById("sound-button").textContent = game.soundOn ? "♫  SOUND ON" : "♫  SOUND OFF";
}

function gameFrame(timestamp) {
  if (!game.active || game.paused) return;
  const delta = Math.min((timestamp - game.lastFrame) / 1000, 0.05);
  game.lastFrame = timestamp;
  game.elapsed += delta;
  const musicTime = Number.isFinite(audio.duration) && audio.duration > 0 && !audio.paused
    ? audio.currentTime
    : game.elapsed;
  if (!audio.paused && Number.isFinite(audio.duration) && audio.duration > 0) {
    game.elapsed = musicTime;
  }
  game.beatPulse = (game.elapsed * game.bpm / 60) % 1;
  const obstacleSpeed = game.obstacleSpeed;
  addScore(delta * obstacleSpeed * 0.1);
  const bounds = canvas.getBoundingClientRect();
  if (game.analysisEvents) {
    scheduleAnalyzedObstacles(musicTime, bounds.width, obstacleSpeed);
  } else if (game.elapsed >= game.nextSpawn) {
    spawnObstacle();
    const beatsUntilNext = 2.25 + Math.random() * 1.25;
    game.nextSpawn += beatsUntilNext * 60 / game.bpm;
  }
  game.obstacles.forEach((obstacle) => { obstacle.x -= obstacleSpeed * delta; });
  resolveCollisions(bounds.width);
  game.obstacles = game.obstacles.filter((obstacle) => !obstacle.resolved && obstacle.x > -100);
  drawGame(bounds.width, bounds.height);
  updateGameHUD();
  if (audio.duration && Number.isFinite(audio.duration)) {
    const progress = Math.min(audio.currentTime / audio.duration, 1);
    document.getElementById("stage-progress").textContent = `${String(Math.floor(progress * 100)).padStart(2, "0")}%`;
    document.getElementById("stage-track-info").textContent =
      `${game.difficulty.toUpperCase()}  ·  ${game.bpm} BPM  ·  ${formatTime(audio.currentTime)}`;
    if (audio.ended) {
      finishGame(true);
      return;
    }
  } else {
    document.getElementById("stage-track-info").textContent =
      `${game.difficulty.toUpperCase()}  ·  ${game.bpm} BPM  ·  ${formatTime(game.elapsed)}`;
    document.getElementById("stage-progress").textContent = `${String(Math.floor(game.elapsed)).padStart(2, "0")}s`;
  }
  if (game.active && !game.paused) requestAnimationFrame(gameFrame);
}

function scheduleAnalyzedObstacles(musicTime, width, speed) {
  const playerX = width * 0.23;
  const contactX = playerX + 52;
  const travelTime = (width + 30 - contactX) / speed;

  while (game.nextAnalysisEvent < game.analysisEvents.length) {
    const event = game.analysisEvents[game.nextAnalysisEvent];
    const spawnTime = event.time - travelTime;
    if (spawnTime > musicTime) break;
    game.nextAnalysisEvent += 1;
    if (spawnTime < musicTime - 0.12) continue;
    spawnObstacle(event.type, event);
  }
}

function spawnObstacle(type, event) {
  const types = ["pit", "blockade", "projectile", "enemy"];
  if (!type) {
    const previous = game.obstacles.length ? game.obstacles[game.obstacles.length - 1].type : "";
    const choices = types.filter((obstacleType) => obstacleType !== previous);
    type = choices[Math.floor(Math.random() * choices.length)];
  }
  const width = canvas.getBoundingClientRect().width;
  game.obstacles.push({
    type,
    x: width + 30,
    resolved: false,
    cleared: false,
    eventTime: event?.time ?? null,
    intensity: event?.intensity ?? null,
    loudness: event?.loudness ?? null
  });
}

function resolveCollisions(width) {
  const playerX = width * 0.23;
  game.obstacles.forEach((obstacle) => {
    if (
      obstacle.resolved ||
      obstacle.cleared ||
      obstacle.x > playerX + 52 - obstacleApproachTolerance ||
      obstacle.x < playerX - 40
    ) return;
    const now = game.elapsed;
    const activeMoves = {
      pit: game.jumpUntil > now,
      blockade: game.slideUntil > now,
      projectile: game.blockUntil > now,
      enemy: game.attackUntil > now
    };
    const requiredTypes = obstacle.types || [obstacle.type];
    const activeMove = requiredTypes.every((type) => activeMoves[type]);
    if (activeMove) {
      if (obstacle.type === "pit") {
        obstacle.cleared = true;
      } else {
        obstacle.resolved = true;
      }
      addScore(125 * requiredTypes.length);
      registerObstacleClear();
      return;
    }
    if (now < game.invulnerableUntil) {
      if (obstacle.type === "pit") {
        obstacle.cleared = true;
      } else {
        obstacle.resolved = true;
      }
      updateGameHUD();
      return;
    }
    game.clearStreak = 0;
    if (obstacle.type === "pit") {
      obstacle.cleared = true;
    } else {
      obstacle.resolved = true;
    }
    game.lives -= 1;
    game.invulnerableUntil = now + 1.1;
    game.score = Math.max(0, game.score - 75);
    updateGameHUD();
    const requiredKeys = requiredTypes.map(obstacleKey).join(" + ");
    document.getElementById("game-status").textContent = `${requiredKeys} MISSED — KEEP MOVING`;
    if (game.lives <= 0) finishGame(false);
  });
}

function act(key) {
  if (!game.active || game.paused || game.finished) return;
  const moves = { w: "jump", s: "slide", a: "block", d: "attack" };
  const move = moves[key];
  if (!move) return;
  game[`${move}Until`] = game.elapsed + getActionDuration(move);
  const actionNames = { jump: "JUMP", slide: "SLIDE", block: "BLOCK", attack: "ATTACK" };
  document.getElementById("game-status").textContent = `${actionNames[move]} — STAY ON BEAT`;
}

function getActionDuration(move, bpm = game.bpm) {
  const baseDuration = move === "jump" ? 0.72 : 0.48;
  const bpmScale = Math.min(1.5, Math.max(0.65, 120 / bpm));
  return baseDuration * bpmScale;
}

function obstacleKey(type) {
  return { pit: "W", blockade: "S", projectile: "A", enemy: "D" }[type];
}

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (["w", "a", "s", "d", " "].includes(key)) event.preventDefault();
  if (key === " " && game.active && !game.finished) {
    togglePause();
    return;
  }
  if (!event.repeat) act(key);
});

function drawGame(width, height) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pixelWidth = Math.round(width * dpr);
  const pixelHeight = Math.round(height * dpr);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const ground = height * 0.75;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, ground);
  ctx.lineTo(width, ground);
  ctx.stroke();
  game.obstacles.forEach((obstacle) => drawObstacle(obstacle, ground));
  drawPlayer(width * 0.23, ground);
}

function drawObstacle(obstacle, ground) {
  const x = obstacle.x;
  ctx.fillStyle = "#000";
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 1;
  ctx.font = "12px sans-serif";
  ctx.textAlign = "center";
  if (obstacle.types?.length > 1) {
    const names = { pit: "PIT", blockade: "SLIDE", projectile: "SHOT", enemy: "ENEMY" };
    const itemWidth = 40;
    const groupWidth = obstacle.types.length * itemWidth + 8;
    const left = x - groupWidth / 2;
    ctx.strokeRect(left, ground - 58, groupWidth, 58);
    obstacle.types.forEach((type, index) => {
      const itemX = left + 4 + index * itemWidth;
      ctx.strokeRect(itemX, ground - 39, itemWidth - 4, 34);
      ctx.fillText(names[type], itemX + (itemWidth - 4) / 2, ground - 27);
      ctx.fillText(obstacleKey(type), itemX + (itemWidth - 4) / 2, ground - 11);
    });
    ctx.fillText(obstacle.types.map(obstacleKey).join(" + "), x, ground - 64);
    return;
  }
  if (obstacle.type === "pit") {
    ctx.fillStyle = "#fff";
    ctx.fillRect(x - 32, ground - 1, 64, 19);
    ctx.strokeStyle = "#000";
    ctx.beginPath();
    ctx.moveTo(x - 32, ground);
    ctx.lineTo(x - 22, ground + 18);
    ctx.lineTo(x + 22, ground + 18);
    ctx.lineTo(x + 32, ground);
    ctx.stroke();
    ctx.fillText("PIT", x, ground + 34);
  } else if (obstacle.type === "blockade") {
    ctx.strokeRect(x - 16, ground - 58, 32, 40);
    ctx.fillText("SLIDE", x, ground - 64);
  } else if (obstacle.type === "projectile") {
    const y = ground - 32;
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillText("BLOCK", x, ground - 49);
  } else {
    ctx.strokeRect(x - 16, ground - 36, 32, 36);
    ctx.fillText("ENEMY", x, ground - 43);
  }
}

function drawPlayer(x, ground) {
  const now = game.elapsed;
  const flicker = now < game.invulnerableUntil && Math.floor(now * 14) % 2 === 0;
  const jumping = game.jumpUntil > now;
  const sliding = game.slideUntil > now;
  const blocking = game.blockUntil > now;
  const attacking = game.attackUntil > now;
  const jumpDuration = getActionDuration("jump");
  const jumpHeight = jumping ? 55 * Math.sin(((game.jumpUntil - now) / jumpDuration) * Math.PI) : 0;
  const playerHeight = sliding ? 14 : 32;
  const playerWidth = sliding ? 42 : 22;
  const playerY = ground - playerHeight - jumpHeight;
  if (!flicker) {
    ctx.fillStyle = "#000";
    ctx.fillRect(x - playerWidth / 2, playerY, playerWidth, playerHeight);
  }
  ctx.fillStyle = "#000";
  ctx.font = "12px sans-serif";
  ctx.textAlign = "center";
  if (blocking) {
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 15, playerY - 2, 15, playerHeight + 4);
    ctx.beginPath();
    ctx.moveTo(x + 18, playerY + 5);
    ctx.lineTo(x + 27, playerY + playerHeight - 5);
    ctx.stroke();
    ctx.fillText("BLOCKING", x + 5, playerY - 8);
  } else if (attacking) {
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + playerWidth / 2, playerY + playerHeight / 2);
    ctx.lineTo(x + playerWidth / 2 + 25, playerY + playerHeight / 2 - 12);
    ctx.lineTo(x + playerWidth / 2 + 20, playerY + playerHeight / 2 - 4);
    ctx.moveTo(x + playerWidth / 2 + 25, playerY + playerHeight / 2 - 12);
    ctx.lineTo(x + playerWidth / 2 + 15, playerY + playerHeight / 2 - 13);
    ctx.stroke();
    ctx.fillText("ATTACKING", x + 5, playerY - 8);
  } else if (sliding) {
    ctx.fillText("SLIDE", x, playerY - 8);
  } else if (jumping) {
    ctx.fillText("JUMP", x, playerY - 8);
  }
}

function updateGameHUD() {
  document.getElementById("score-value").textContent = scoreText(Math.floor(game.score));
  document.getElementById("best-value").textContent = scoreText(Math.max(game.best, Math.floor(game.score)));
  document.getElementById("lives-value").textContent = `${"● ".repeat(game.lives)}${"○ ".repeat(game.maxLives - game.lives)}`.trim();
  document.getElementById("lives-value").setAttribute("aria-label", `${game.lives} lives`);
  const multiplier = game.lives === game.maxLives ? 2 : 1;
  document.getElementById("clear-streak").textContent =
    `Clear streak: ${game.clearStreak}/10 · Score: ${multiplier}x`;
}

function registerObstacleClear() {
  if (game.clearStreak >= 10) {
    updateGameHUD();
    return;
  }

  game.clearStreak += 1;
  if (game.clearStreak === 10 && game.lives < game.maxLives) {
    game.lives += 1;
    document.getElementById("game-status").textContent = "10 CLEARINGS — EXTRA LIFE!";
  } else if (game.clearStreak === 10) {
    document.getElementById("game-status").textContent = "10 CLEARINGS — LIVES ALREADY FULL";
  }
  updateGameHUD();
}

function addScore(points) {
  const multiplier = game.lives === game.maxLives ? 2 : 1;
  game.score += points * multiplier;
}

function getObstacleSpeed(bpm, difficulty) {
  return 220 * (bpm / 120) * difficultyMultipliers[difficulty];
}

function finishGame(completed) {
  game.finished = true;
  game.active = false;
  audio.pause();
  const score = Math.floor(game.score);
  if (score > game.best) {
    game.best = score;
    localStorage.setItem("beatRunBest", String(game.best));
  }
  updateGameHUD();
  const overlay = document.getElementById("game-overlay");
  overlay.classList.remove("hidden");
  document.getElementById("overlay-eyebrow").textContent = completed ? "TRACK COMPLETE" : "RUN OVER";
  document.getElementById("overlay-title").textContent = completed ? "You found the flow." : "The beat goes on.";
  document.getElementById("overlay-copy").textContent = `FINAL SCORE  ${scoreText(score)}  ·  BEST  ${scoreText(game.best)}`;
  document.getElementById("resume-button").classList.add("hidden");
  document.getElementById("retry-button").textContent = "RUN IT BACK";
  document.getElementById("game-status").textContent = completed ? "TRACK COMPLETE — NICE RUN" : "OUT OF LIVES — TRY AGAIN";
}

function scoreText(score) {
  return String(Math.max(0, score)).padStart(6, "0");
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

renderMixes();
window.addEventListener("resize", () => {
  if (game.active && !game.paused) drawGame(canvas.getBoundingClientRect().width, canvas.getBoundingClientRect().height);
});