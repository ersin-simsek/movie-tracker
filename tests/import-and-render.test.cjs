const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");

const source = readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const localProfile = "mt-profile-guest";
const customFilm = {
  id: "custom-1700000000000",
  title: "A <working title>",
  year: 2024,
  genre: "Drama",
  director: "Demo Director",
  runtime: 97,
  score: 8.2,
  poster: "https://example.invalid/poster.jpg",
  plot: "A & B discuss <film credits>."
};

class Element {
  constructor(value = ""){
    this.value = value;
    this.textContent = "";
    this.dataset = {};
    this.style = {};
    this.selectors = new Map();
    this.children = [];
    this.classList = {
      add(){},
      remove(){},
      toggle(){}
    };
  }
  querySelector(selector){
    if(!this.selectors.has(selector)) this.selectors.set(selector, new Element());
    return this.selectors.get(selector);
  }
  querySelectorAll(){ return []; }
  addEventListener(){}
  append(...children){ this.children.push(...children); }
  replaceChildren(...children){ this.children = children; }
  removeAttribute(name){ delete this[name]; }
  cloneNode(){ return new Element(); }
}

function runApp(stored){
  const storage = new Map([["mt-current-profile", "guest"]]);
  if(stored !== undefined) storage.set(localProfile, JSON.stringify(stored));
  const document = new Element();
  document.documentElement = new Element();
  document.createElement = tag => {
    const element = new Element();
    if(tag === "template") element.content = { firstElementChild: new Element() };
    return element;
  };
  const context = vm.createContext({
    document,
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value)
    },
    URL,
    Option: Element,
    setTimeout(){},
    clearTimeout(){},
    FileReader: class {
      readAsText(file){
        this.result = file.content;
        this.onload();
      }
    }
  });
  vm.runInContext(source, context, { filename: "app.js" });
  const get = selector => document.querySelector(selector);
  return {
    evaluate: script => vm.runInContext(script, context),
    get,
    saved: () => JSON.parse(storage.get(localProfile)),
    importFile(value){
      get("#import-file").onchange({ target: { files: [{ content: JSON.stringify(value) }], value: "backup.json" } });
    }
  };
}

function backup(movie = customFilm){
  return {
    profile: "Demo",
    exportedAt: "2026-01-01T00:00:00.000Z",
    data: {
      watchlist: [movie.id],
      favorites: ["film-1"],
      watched: ["film-2", movie.id],
      ratings: { [movie.id]: 5, "film-2": 4 },
      recent: [movie.id, "film-2"],
      custom: [movie]
    }
  };
}

test("restores ordinary backups and legacy unwrapped profile data", () => {
  const app = runApp();
  const file = backup();
  app.importFile(file);
  assert.deepEqual(app.saved(), file.data);
  assert.equal(app.get("#toast").textContent, "Data imported successfully.");
  app.importFile({ watchlist: ["film-1"] });
  assert.deepEqual(app.saved().watchlist, ["film-1"]);
  assert.deepEqual(app.saved().custom, []);
});

test("invalid numeric fields, IDs and shapes leave the current profile intact", () => {
  const first = backup();
  const app = runApp(first.data);
  for(const movie of [
    { ...customFilm, score: "8.2" },
    { ...customFilm, year: 2040 },
    { ...customFilm, runtime: 0 },
    { ...customFilm, id: "custom film 1" }
  ]){
    app.importFile(backup(movie));
    assert.deepEqual(app.saved(), first.data);
    assert.equal(app.get("#toast").textContent, "This is not a valid MovieTracker file.");
  }
  app.importFile({ watchlist: [], custom: {} });
  assert.deepEqual(app.saved(), first.data);
});

test("rejects ambiguous identities, unknown references and invalid rating types", () => {
  const first = backup();
  const app = runApp(first.data);
  for(const data of [
    { ...first.data, custom: [customFilm, customFilm] },
    { ...first.data, favorites: ["film-999"] },
    { ...first.data, ratings: { "film-1": "5" } }
  ]){
    app.importFile({ data });
    assert.deepEqual(app.saved(), first.data);
    assert.equal(app.get("#toast").textContent, "This is not a valid MovieTracker file.");
  }
});

test("validates poster URLs while preserving other fields of older local films", () => {
  const badPoster = { ...customFilm, poster: "ftp://example.invalid/poster.jpg" };
  const file = backup(badPoster);
  const app = runApp(file.data);
  assert.equal(app.evaluate("state.custom[0].poster"), "");
  assert.equal(app.evaluate("state.custom[0].title"), customFilm.title);
  app.importFile(file);
  assert.equal(app.get("#toast").textContent, "This is not a valid MovieTracker file.");
  app.importFile(backup({ ...customFilm, poster: "" }));
  assert.equal(app.saved().custom[0].poster, "");
});

test("ignores extra fields and salvages valid records from malformed local storage", () => {
  const stored = {
    ...backup().data,
    watched: ["film-2", "film-999"],
    favorites: {},
    custom: [customFilm, { id: "custom-2" }],
    unrelated: "ignored"
  };
  const app = runApp(stored);
  const loaded = JSON.parse(app.evaluate("JSON.stringify(state)"));
  assert.deepEqual(loaded.watched, ["film-2"]);
  assert.deepEqual(loaded.favorites, []);
  assert.deepEqual(loaded.custom, [customFilm]);
  assert.equal(Object.hasOwn(loaded, "unrelated"), false);
});

test("renders profile film text, score and identifiers through DOM properties", () => {
  const app = runApp(backup().data);
  const card = app.evaluate("card(state.custom[0])");
  assert.equal(card.dataset.id, customFilm.id);
  assert.equal(card.querySelector("h3").textContent, customFilm.title);
  assert.equal(card.querySelector(".plot").textContent, customFilm.plot);
  assert.equal(card.querySelector(".score").textContent, "★ 8.2");
  assert.equal(card.querySelector("img").src, customFilm.poster);
  assert.equal(card.querySelector("img").alt, customFilm.title + " poster");
  assert.equal(card.querySelector(".small").textContent, "✓ Saved");
});

test("a failed storage write keeps the last saved profile and reports the failure", () => {
  const app = runApp(backup().data);
  const previous = app.saved();
  app.evaluate('localStorage.setItem = () => { throw new Error("Storage full"); }');
  app.evaluate('toggle("favorites", "film-1")');
  assert.deepEqual(app.saved(), previous);
  assert.equal(app.evaluate('state.favorites.includes("film-1")'), true);
  app.importFile(backup());
  assert.match(app.get("#toast").textContent, /Could not save/);
});
