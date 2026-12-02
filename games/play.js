"use strict";

(() => {
  const dayFormat = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
  });
  const titleFormat = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC", weekday: "long", month: "long", day: "numeric", year: "numeric",
  });
  const clipSeconds = [1, 2, 4, 7, 11, 16];
  const gameBoard = document.querySelector("[data-daily-games]");
  const dateLabel = document.querySelector("[data-play-date]");
  const guessTemplate = document.getElementById("guess-template");
  const storagePrefix = "en-reference:play:";
  let activeDay;
  let save;
  let cleanupAudio;

  const dayKey = (date) => {
    const parts = Object.fromEntries(dayFormat.formatToParts(date).map(({ type, value }) => [type, value]));
    return `${parts.year}-${parts.month}-${parts.day}`;
  };

  const normalized = (text) => text.normalize("NFKD").toLowerCase()
    .replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, "");

  const loadDay = (day) => {
    try {
      const edition = JSON.parse(localStorage.getItem(storagePrefix + day));
      return edition && typeof edition === "object" && !Array.isArray(edition) ? edition : {};
    } catch {
      return {};
    }
  };

  const persist = () => {
    try {
      localStorage.setItem(storagePrefix + activeDay, JSON.stringify(save));
    } catch {
      // Private browsing and storage limits still allow play in this tab.
    }
  };

  const puzzleFor = (game, day) => {
    const elapsed = Math.round((Date.parse(day) - Date.parse(puzzleCatalog.epoch)) / 86400000);
    const pool = puzzleCatalog.games[game];
    const index = ((elapsed % pool.length) + pool.length) % pool.length;
    return pool.find(({ id }) => id === puzzleCatalog.dates[day]?.[game]) ?? pool[index];
  };

  const stateFor = (game, puzzle, initial) => {
    if (save[game]?.id !== puzzle.id) save[game] = { id: puzzle.id, ...initial };
    return save[game];
  };

  const showResult = (element, heading, detail, source) => {
    const label = document.createElement("strong");
    label.textContent = heading;
    const description = document.createElement("p");
    description.textContent = detail;
    element.replaceChildren(label, description);
    if (source) {
      const link = document.createElement("a");
      link.href = source;
      link.textContent = "View source";
      link.className = "u";
      element.append(link);
    }
  };

  function setupImage(section, puzzle, cropped) {
    const image = section.querySelector(".game-image img");
    const text = section.querySelector(".game-image-text");
    const zoom = [4.2, 3, 2.15, 1.5, 1];
    image.hidden = false;
    text.hidden = true;
    if (cropped) image.style.transformOrigin = `${puzzle.focus[0]}% ${puzzle.focus[1]}%`;
    image.onerror = () => {
      image.hidden = true;
      text.hidden = false;
    };
    image.src = puzzle.image;
    return (step, finished) => {
      const level = finished && cropped ? zoom.length - 1 : step;
      const caption = cropped ? puzzle.descriptions[level] : puzzle.description;
      image.alt = caption;
      text.textContent = caption;
      if (cropped) image.style.transform = `scale(${zoom[level]})`;
    };
  }

  function setupAudio(section, puzzle) {
    cleanupAudio?.();
    const audio = section.querySelector("audio");
    const button = section.querySelector("[data-clip]");
    const status = section.querySelector("[data-audio-status]");
    const player = section.querySelector(".game-audio");
    let length = 1;
    let timer;
    let request = 0;

    const stop = () => {
      request++;
      clearTimeout(timer);
      audio.pause();
      player.classList.remove("is-playing");
      button.textContent = `Play ${length}s clip`;
    };

    button.onclick = async () => {
      if (!audio.paused) {
        stop();
        return;
      }
      const attempt = ++request;
      status.textContent = "";
      try {
        audio.currentTime = 0;
        await audio.play();
        if (attempt !== request) return;
        player.classList.add("is-playing");
        button.textContent = "Stop clip";
        timer = setTimeout(stop, length * 1000);
      } catch {
        if (attempt !== request) return;
        stop();
        status.textContent = "Audio couldn’t play. Tap the button to retry.";
      }
    };
    audio.onended = stop;
    audio.ontimeupdate = () => {
      if (!audio.paused && audio.currentTime >= length) stop();
    };
    audio.src = puzzle.audio;
    cleanupAudio = stop;

    return (step) => {
      length = clipSeconds[step];
      stop();
      status.textContent = puzzle.description;
    };
  }

  function setupGuess(game, puzzle) {
    const section = document.getElementById(game);
    const fields = section.querySelector("[data-guess]");
    fields.replaceChildren(guessTemplate.content.cloneNode(true));
    const form = fields.querySelector("form");
    const input = form.elements.guess;
    const pass = fields.querySelector("[data-pass]");
    const guesses = fields.querySelector("[data-guesses]");
    const status = fields.querySelector("[data-step]");
    const hint = fields.querySelector("[data-hint]");
    const result = fields.querySelector("[data-result]");
    const label = { frame: "Frame", needle: "Drop", final: "Guess" }[game];
    const total = { frame: 5, needle: clipSeconds.length, final: 3 }[game];
    const answers = new Set([puzzle.answer, ...puzzle.aliases].map(normalized));
    const state = stateFor(game, puzzle, { guesses: [] });
    const updateMedia = game === "needle" ? setupAudio(section, puzzle) : setupImage(section, puzzle, game === "frame");

    const render = () => {
      const finished = state.won || state.guesses.length >= total;
      const step = Math.min(Math.max(0, state.guesses.length - Number(Boolean(state.won))), total - 1);
      status.textContent = `${label} ${step + 1} of ${total}`;
      hint.textContent = puzzle.hints?.[step - 1] ?? "";
      hint.hidden = !hint.textContent || finished;
      pass.textContent = step + 1 === total ? "Reveal answer" : "Skip clue";
      form.hidden = finished;
      updateMedia(step, finished);
      guesses.replaceChildren(...state.guesses.map((guess, index) => {
        const entry = document.createElement("li");
        entry.textContent = guess === null ? "Skipped" : guess;
        entry.dataset.outcome = state.won && index === state.guesses.length - 1 ? "correct" : "miss";
        return entry;
      }));
      guesses.hidden = !state.guesses.length;
      if (finished) showResult(result, state.won ? "Correct" : "Answer revealed", puzzle.detail, puzzle.source);
      else if (step) result.textContent = `On to clue ${step + 1}.`;
      return finished;
    };

    const commit = (guess) => {
      if (state.won || state.guesses.length >= total) return;
      state.guesses.push(guess);
      state.won = guess !== null && answers.has(normalized(guess));
      persist();
      input.value = "";
      if (render()) {
        result.tabIndex = -1;
        result.focus();
      } else if (guess !== null && matchMedia("(pointer: fine)").matches) {
        input.focus();
      }
    };
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const guess = input.value.trim();
      if (normalized(guess)) commit(guess);
    });
    pass.addEventListener("click", () => commit(null));
    render();
  }

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function distanceKm(a, b) {
    const radians = (degrees) => degrees * Math.PI / 180;
    const halfLat = Math.sin(radians(b.lat - a.lat) / 2);
    const halfLon = Math.sin(radians(b.lon - a.lon) / 2);
    const haversine = halfLat ** 2 + Math.cos(radians(a.lat)) * Math.cos(radians(b.lat)) * halfLon ** 2;
    return Math.round(12742 * Math.asin(Math.sqrt(clamp(haversine, 0, 1))));
  }

  function setupMap(puzzle) {
    const section = document.getElementById("where");
    const form = section.querySelector("form");
    const map = section.querySelector("[data-map]");
    const pin = section.querySelector("[data-map-pin]");
    const answer = section.querySelector("[data-map-answer]");
    const position = section.querySelector("[data-map-position]");
    const year = form.querySelector("input");
    const yearLabel = form.querySelector("output");
    const submit = form.querySelector("button[type='submit']");
    const result = section.querySelector("[data-map-result]");
    const state = stateFor("where", puzzle, { year: 1938, point: null, finished: false });
    year.max = Math.max(new Date().getFullYear(), puzzle.year);
    section.querySelector("[data-map-clue]").textContent = puzzle.clue;
    result.replaceChildren();

    const placePin = (marker, point) => {
      marker.hidden = !point;
      if (!point) return;
      marker.style.left = `${(point.lon + 180) / 3.6}%`;
      marker.style.top = `${(90 - point.lat) / 1.8}%`;
    };
    const drawGuess = () => {
      placePin(pin, state.point);
      position.textContent = state.point
        ? `Your pin: ${Math.abs(state.point.lat).toFixed(1)}° ${state.point.lat >= 0 ? "N" : "S"}, ${Math.abs(state.point.lon).toFixed(1)}° ${state.point.lon >= 0 ? "E" : "W"}`
        : "Choose a point on the map.";
      submit.disabled = !state.point || state.finished;
    };
    const choosePoint = (lat, lon) => {
      if (state.finished) return;
      state.point = { lat: clamp(lat, -90, 90), lon: clamp(lon, -180, 180) };
      persist();
      drawGuess();
    };
    map.onclick = (event) => {
      const rect = map.getBoundingClientRect();
      choosePoint(90 - (event.clientY - rect.top) / rect.height * 180,
        (event.clientX - rect.left) / rect.width * 360 - 180);
    };
    map.onkeydown = (event) => {
      const offsets = { ArrowUp: [1, 0], ArrowDown: [-1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key];
      if (!offsets || state.finished) return;
      event.preventDefault();
      const { lat, lon } = state.point ?? { lat: 0, lon: 0 };
      const step = event.shiftKey ? 15 : 2;
      choosePoint(lat + offsets[0] * step, lon + offsets[1] * step);
    };
    const render = () => {
      year.value = state.year;
      yearLabel.value = state.year;
      year.disabled = state.finished;
      drawGuess();
      placePin(answer, state.finished ? puzzle : null);
      if (!state.finished) return;
      const distance = distanceKm(state.point, puzzle);
      const years = Math.abs(state.year - puzzle.year);
      const mapPoints = clamp(2500 - Math.round((distance - 100) / 2), 0, 2500);
      const points = mapPoints + Math.max(0, 2500 - years * 100);
      showResult(result, `${points.toLocaleString("en-US")} / 5,000 points`,
        `${puzzle.answer}, ${puzzle.year}. Your pin was ${distance.toLocaleString("en-US")} km away and your year was ${years} ${years === 1 ? "year" : "years"} off.`, puzzle.source);
    };
    year.oninput = () => {
      state.year = Number(year.value);
      yearLabel.value = state.year;
      persist();
    };
    form.onsubmit = (event) => {
      event.preventDefault();
      if (!state.point || state.finished) return;
      state.finished = true;
      persist();
      render();
      result.tabIndex = -1;
      result.focus();
    };
    render();
  }

  function refresh() {
    const day = dayKey(new Date());
    if (day === activeDay) return;
    activeDay = day;
    save = loadDay(day);
    dateLabel.dateTime = day;
    dateLabel.textContent = titleFormat.format(new Date(day));
    for (const game of ["frame", "needle", "final"]) setupGuess(game, puzzleFor(game, day));
    setupMap(puzzleFor("where", day));
    gameBoard.hidden = false;
  }

  try {
    refresh();
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    addEventListener("focus", refresh);
    addEventListener("pageshow", refresh);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
    setInterval(refresh, 15000);
  } catch (error) {
    console.error(error);
    document.querySelector("[data-play-error]").hidden = false;
  }
})();
