const POSTER = "https://image.tmdb.org/t/p/w500";

const films = [
  ["The Godfather",1972,"Crime","Francis Ford Coppola",175,9.2,"3bhkrj58Vtu7enYsRolD1fZdja1.jpg","The aging patriarch of a crime dynasty transfers control of his empire to his reluctant son."],
  ["The Dark Knight",2008,"Action","Christopher Nolan",152,9.0,"qJ2tW6WMUDux911r6m7haRef0WH.jpg","Batman faces a criminal mastermind whose reign of chaos pushes Gotham and its heroes to their limits."],
  ["The Shawshank Redemption",1994,"Drama","Frank Darabont",142,9.3,"q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg","Two imprisoned men form a lasting friendship and find hope through years of hardship."],
  ["Pulp Fiction",1994,"Crime","Quentin Tarantino",154,8.9,"d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg","Interconnected stories follow criminals, a boxer and a mysterious briefcase in Los Angeles."],
  ["Inception",2010,"Science Fiction","Christopher Nolan",148,8.8,"oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg","A skilled thief enters dreams to steal secrets and is offered a chance to erase his past."],
  ["Interstellar",2014,"Science Fiction","Christopher Nolan",169,8.7,"gEU2QniE6E77NI6lCU6MxlNBvIx.jpg","Explorers travel through a wormhole seeking a new home for humanity."],
  ["Parasite",2019,"Thriller","Bong Joon Ho",132,8.5,"7IiTTgloJzvGI1TAYymCfbfl3vT.jpg","A struggling family slowly enters the lives of a wealthy household with unexpected consequences."],
  ["Whiplash",2014,"Drama","Damien Chazelle",107,8.5,"7fn624j5lj3xTme2SgiLCeuedmO.jpg","An ambitious drummer is pushed to breaking point by a ruthless music instructor."],
  ["Spirited Away",2001,"Animation","Hayao Miyazaki",125,8.6,"39wmItIWsg5sZMyRUHLkWBcuVCM.jpg","A girl enters a spirit world and must find courage to save her parents."],
  ["La La Land",2016,"Romance","Damien Chazelle",128,8.0,"uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg","A musician and an actress pursue their dreams while falling in love in Los Angeles."],
  ["Dune",2021,"Science Fiction","Denis Villeneuve",155,8.0,"d5NXSklXo0qyIYkgV94XAgMIckC.jpg","A gifted young man travels to the universe's most dangerous planet to protect his family's future."],
  ["Arrival",2016,"Science Fiction","Denis Villeneuve",116,7.9,"x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg","A linguist races to understand mysterious visitors before global tensions erupt."],
  ["Fight Club",1999,"Drama","David Fincher",139,8.8,"pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg","An office worker and a soap maker create an underground club that grows beyond control."],
  ["The Matrix",1999,"Science Fiction","The Wachowskis",136,8.7,"f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg","A hacker discovers that reality is a simulation and joins a rebellion against its machines."],
  ["Forrest Gump",1994,"Drama","Robert Zemeckis",142,8.8,"arw2vcBveWOVZr6pxd9XTd1TdQa.jpg","A kind-hearted man unwittingly witnesses defining moments of modern American history."],
  ["Gladiator",2000,"Action","Ridley Scott",155,8.5,"ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg","A betrayed Roman general becomes a gladiator and seeks justice against a corrupt emperor."],
  ["Goodfellas",1990,"Crime","Martin Scorsese",145,8.7,"aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg","The rise and fall of a young man inside the American mob."],
  ["Se7en",1995,"Thriller","David Fincher",127,8.6,"6yoghtyTpznpBik8EngEmJskVUO.jpg","Two detectives hunt a serial killer whose crimes follow the seven deadly sins."],
  ["The Silence of the Lambs",1991,"Thriller","Jonathan Demme",118,8.6,"uS9m8OBk1A8eM9I042bx8XXpqAq.jpg","An FBI trainee seeks help from an imprisoned killer to catch another murderer."],
  ["Gone Girl",2014,"Thriller","David Fincher",149,8.1,"ts996lKsxvjkO2yiYG0ht4qAicO.jpg","A disappearance turns a marriage into a national spectacle filled with suspicion."],
  ["Mad Max: Fury Road",2015,"Action","George Miller",120,8.1,"hA2ple9q4qnwxp3hKVNhroipsir.jpg","Rebels flee a tyrant across a ruined wasteland in a roaring war machine."],
  ["John Wick",2014,"Action","Chad Stahelski",101,7.4,"fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg","A retired assassin returns to the underworld after a devastating loss."],
  ["Avengers: Endgame",2019,"Action","Anthony & Joe Russo",181,8.4,"or06FN3Dka5tukK1e9sl16pB3iy.jpg","The surviving heroes assemble for one final attempt to restore the universe."],
  ["Joker",2019,"Drama","Todd Phillips",122,8.4,"udDclJoHjfjb8Ekgsd4FDteOkCU.jpg","A lonely entertainer's decline sparks a violent movement in Gotham City."],
  ["Titanic",1997,"Romance","James Cameron",194,7.9,"9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg","Two passengers from different worlds fall in love aboard the doomed ocean liner."],
  ["Her",2013,"Romance","Spike Jonze",126,8.0,"eCOtqtfvn7mxGl6nfmq4b1exJRc.jpg","A lonely writer develops an unexpected relationship with an intelligent operating system."],
  ["Eternal Sunshine of the Spotless Mind",2004,"Romance","Michel Gondry",108,8.3,"5MwkWH9tYHv3mV9OdYTMR5qreIz.jpg","A former couple erase each other from memory but discover what their relationship meant."],
  ["The Grand Budapest Hotel",2014,"Comedy","Wes Anderson",99,8.1,"eWdyYQreja6JGCzqHWXpWHDrrPo.jpg","A legendary concierge and his lobby-boy become involved in theft, inheritance and adventure."],
  ["The Truman Show",1998,"Comedy","Peter Weir",103,8.2,"vuza0WqY239yBXOadKlGwJsZJFE.jpg","A man begins to suspect his entire life is a television production."],
  ["Coco",2017,"Animation","Lee Unkrich",105,8.4,"gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg","A young musician enters the Land of the Dead to uncover his family's story."],
  ["WALL·E",2008,"Animation","Andrew Stanton",98,8.4,"hbhFnRzzg6ZDmm8YAmxBnQpQIPh.jpg","A lonely waste-collecting robot discovers love and a new hope for humanity."],
  ["Toy Story",1995,"Animation","John Lasseter",81,8.3,"uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg","A cowboy doll feels threatened when a new space toy joins the bedroom."],
  ["The Shining",1980,"Horror","Stanley Kubrick",146,8.4,"xazWoLealQwEgqZ89MLZklLx.jpg","A family faces supernatural terror while isolated in a mountain hotel."],
  ["Get Out",2017,"Horror","Jordan Peele",104,7.8,"tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg","A young man uncovers a disturbing secret while visiting his girlfriend's family."],
  ["The Exorcist",1973,"Horror","William Friedkin",122,8.1,"4ucLGcXVVSVnsfkGtbLY4XAius8.jpg","A mother seeks help when her daughter shows signs of demonic possession."],
  ["The Intouchables",2011,"Comedy","Olivier Nakache & Éric Toledano",112,8.5,"1QU7HKgsQbGpzsJbJK4pAVQV9F5.jpg","An aristocrat forms an unlikely friendship with the man hired as his caregiver."]
].map((f,i)=>({id:`film-${i+1}`,title:f[0],year:f[1],genre:f[2],director:f[3],runtime:f[4],score:f[5],poster:`${POSTER}/${f[6]}`,plot:f[7]}));

const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const emptyState = () => ({watchlist:[],favorites:[],watched:[],ratings:{},recent:[],custom:[]});
const movieFields = ["title", "year", "genre", "director", "runtime", "score", "poster", "plot"];
const genres = [...new Set(films.map(movie => movie.genre))].sort();
const catalogueIds = new Set(films.map(movie => movie.id));
const cardTemplate = document.createElement("template");
cardTemplate.innerHTML = `
  <article class="movie-card card">
    <div class="poster-wrap poster">
      <img loading="lazy">
      <span class="shade"></span>
      <span class="score"></span>
      <button class="heart" data-action="favorites" title="Favorite">♥</button>
    </div>
    <div class="card-body">
      <p class="eyebrow"></p>
      <h3></h3>
      <p class="plot"></p>
      <div class="card-actions">
        <button class="small" data-action="watchlist"></button>
        <button class="icon" data-action="watched" title="Mark watched">✓</button>
      </div>
    </div>
  </article>`;
let profile = localStorage.getItem("mt-current-profile") || "";
let state = emptyState();
let view = "discover";
let libraryTab = "watchlist";
let limit = 12;
let selectedId = null;

function isRecord(value){
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function posterUrl(value){
  if(typeof value !== "string") return "";
  try {
    const url = new URL(value);
    if(["https:", "http:"].includes(url.protocol) && !url.username && !url.password){
      return url.href;
    }
  } catch {
    // An invalid or missing poster can be omitted when restoring local data.
  }
  return "";
}

function readCustomMovie(movie, strict){
  if(!isRecord(movie) || typeof movie.id !== "string" || !/^custom-\d+$/.test(movie.id)){
    return null;
  }
  if(!["title", "genre", "director", "plot"].every(field => typeof movie[field] === "string")
      || !genres.includes(movie.genre)
      || !Number.isInteger(movie.year) || movie.year < 1900 || movie.year > 2030
      || !Number.isSafeInteger(movie.runtime) || movie.runtime < 1
      || !Number.isFinite(movie.score) || movie.score < 0 || movie.score > 10){
    return null;
  }
  const poster = posterUrl(movie.poster);
  if(strict && !poster && movie.poster !== "") return null;
  return {
    id: movie.id, title: movie.title, year: movie.year, genre: movie.genre,
    director: movie.director, runtime: movie.runtime, score: movie.score,
    poster, plot: movie.plot
  };
}

function readState(value, strict = false){
  if(!isRecord(value)) throw new Error("Invalid MovieTracker profile");

  const next = emptyState();
  const ids = new Set(catalogueIds);
  function accept(valid){
    if(!valid && strict) throw new Error("Invalid MovieTracker profile");
    return valid;
  }

  if(Object.hasOwn(value, "custom") && accept(Array.isArray(value.custom))){
    for(const entry of value.custom){
      const movie = readCustomMovie(entry, strict);
      if(accept(movie && !ids.has(movie.id))){
        ids.add(movie.id);
        next.custom.push(movie);
      }
    }
  }

  for(const field of ["watchlist", "favorites", "watched", "recent"]){
    if(Object.hasOwn(value, field) && accept(Array.isArray(value[field]))){
      next[field] = [...new Set(value[field].filter(id => accept(ids.has(id))))];
    }
  }

  if(Object.hasOwn(value, "ratings") && accept(isRecord(value.ratings))){
    for(const [id, rating] of Object.entries(value.ratings)){
      if(accept(ids.has(id) && Number.isInteger(rating) && rating >= 1 && rating <= 5)){
        next.ratings[id] = rating;
      }
    }
  }
  return next;
}

function readImport(value){
  if(!isRecord(value)) throw new Error("Invalid MovieTracker file");
  const incoming = Object.hasOwn(value, "data") ? value.data : value;
  if(!isRecord(incoming) || !Array.isArray(incoming.watchlist)){
    throw new Error("Invalid MovieTracker file");
  }
  return readState(incoming, true);
}

function key(){ return `mt-profile-${profile}`; }
function loadState(){
  try { state = readState(JSON.parse(localStorage.getItem(key()) || "{}")); }
  catch { state = emptyState(); }
}
function saveState(next = state){
  try {
    localStorage.setItem(key(), JSON.stringify(next));
  } catch {
    loadState();
    renderAll();
    notify("Could not save changes. Check browser storage and try again.");
    return false;
  }
  state = next;
  renderAll();
  return true;
}
function allFilms(){ return [...films, ...state.custom]; }
function notify(message){ const t=$("#toast"); t.textContent=message; t.classList.add("show"); clearTimeout(t.timer); t.timer=setTimeout(()=>t.classList.remove("show"),2200); }
function toggle(list, id){
  const items = state[list];
  const updated = items.includes(id)
    ? items.filter(item => item !== id)
    : [...items, id];
  return saveState({ ...state, [list]: updated });
}
function profileName(){ return profile==="guest"?"Guest":profile==="demo"?"Demo User":(localStorage.getItem(`mt-name-${profile}`)||"Movie Fan"); }

function setPoster(image, movie){
  if(movie.poster) image.src = movie.poster;
  else image.removeAttribute("src");
  image.alt = `${movie.title} poster`;
}

function card(movie){
  const element = cardTemplate.content.firstElementChild.cloneNode(true);
  element.dataset.id = movie.id;
  setPoster($("img", element), movie);
  $(".score", element).textContent = `★ ${movie.score}`;
  $(".eyebrow", element).textContent = `${movie.genre} · ${movie.year}`;
  $("h3", element).textContent = movie.title;
  $(".plot", element).textContent = movie.plot;
  $(".heart", element).classList.toggle("active", state.favorites.includes(movie.id));
  $(".icon", element).classList.toggle("active", state.watched.includes(movie.id));
  const watchButton = $(".small", element);
  const inWatch = state.watchlist.includes(movie.id);
  watchButton.classList.toggle("active", inWatch);
  watchButton.textContent = inWatch ? "✓ Saved" : "+ Watchlist";
  return element;
}

function filtered(){
  let list=allFilms();
  if(view==="library") list=list.filter(m=>state[libraryTab].includes(m.id));
  const q=$("#search").value.trim().toLowerCase();
  const genre=$("#genre").value;
  if(q) list=list.filter(m=>`${m.title} ${m.director} ${m.plot}`.toLowerCase().includes(q));
  if(genre) list=list.filter(m=>m.genre===genre);
  const sort=$("#sort").value;
  return list.sort((a,b)=>sort==="newest"?b.year-a.year:sort==="title"?a.title.localeCompare(b.title):b.score-a.score);
}

function renderGrid(){
  const list=filtered();
  $("#result-count").textContent=`${list.length} result${list.length===1?"":"s"}`;
  const grid = $("#movie-grid");
  if(list.length) grid.replaceChildren(...list.slice(0, limit).map(card));
  else grid.innerHTML = '<div class="empty"><span>🎬</span><h3>No films found</h3><p>Try changing your search or filters.</p></div>';
  $("#load-more").hidden=list.length<=limit;
}
function renderStats(){
  $("#count-films").textContent=allFilms().length;
  $("#count-saved").textContent=state.watchlist.length;
  $("#count-favorites").textContent=state.favorites.length;
  $("#count-watched").textContent=state.watched.length;
  const watched=allFilms().filter(m=>state.watched.includes(m.id));
  $("#stat-watched").textContent=watched.length;
  $("#stat-minutes").textContent=watched.reduce((n,m)=>n+(+m.runtime||0),0);
  const ratings=Object.values(state.ratings).filter(Boolean);
  $("#stat-rating").textContent=ratings.length?(ratings.reduce((a,b)=>a+b,0)/ratings.length).toFixed(1):"—";
  const counts = genreCounts(watched);
  const ranked = [...counts].sort((a, b) => b[1] - a[1]);
  const top = ranked[0];
  $("#stat-genre").textContent = top?.[0] || "—";
  const chart = $("#genre-chart");
  if(!top){
    chart.innerHTML = "<p>Mark films as watched to create your chart.</p>";
    return;
  }
  chart.replaceChildren(...ranked.map(([genre, count]) => {
    const row = document.createElement("div");
    row.className = "bar-row";
    const label = document.createElement("span");
    label.textContent = genre;
    const track = document.createElement("div");
    const bar = document.createElement("i");
    bar.style.width = `${count / top[1] * 100}%`;
    track.append(bar);
    const total = document.createElement("b");
    total.textContent = count;
    row.append(label, track, total);
    return row;
  }));
}
function genreCounts(movies){
  const counts = new Map();
  for(const {genre} of movies) counts.set(genre, (counts.get(genre) || 0) + 1);
  return counts;
}
function renderRecommendations(){
  const chosen=allFilms().filter(m=>state.favorites.includes(m.id)||state.watched.includes(m.id));
  const counts = genreCounts(chosen);
  const picks=allFilms().filter(m=>!state.watched.includes(m.id)&&!state.watchlist.includes(m.id));
  picks.sort((a,b)=>(counts.get(b.genre)||0)-(counts.get(a.genre)||0)||b.score-a.score);
  $("#recommend-grid").replaceChildren(...picks.slice(0,4).map(card));
  const recent=state.recent.map(id=>allFilms().find(m=>m.id===id)).filter(Boolean);
  $("#recent-section").hidden=!recent.length;
  $("#recent-grid").replaceChildren(...recent.slice(0,4).map(card));
}
function renderAll(){
  $("#profile-name").textContent=profileName();
  $("#profile-avatar").textContent=profileName()[0].toUpperCase();
  $("#watchlist-count").textContent=state.watchlist.length;
  renderGrid(); renderStats(); renderRecommendations();
}

function openMovie(id){
  const m=allFilms().find(x=>x.id===id); if(!m)return;
  selectedId=id;
  state.recent=[id,...state.recent.filter(x=>x!==id)].slice(0,8);
  localStorage.setItem(key(),JSON.stringify(state));
  setPoster($("#detail-poster"), m);
  $("#detail-title").textContent=m.title;
  $("#detail-meta").textContent=`${m.year} · ${m.genre} · ${m.runtime} min · ★ ${m.score}`;
  $("#detail-director").textContent=`Directed by ${m.director}`;
  $("#detail-plot").textContent=m.plot;
  $("#detail-watchlist").textContent=state.watchlist.includes(id)?"✓ In watchlist":"+ Add to watchlist";
  $("#detail-favorite").textContent=state.favorites.includes(id)?"♥ Favorite":"♡ Favorite";
  $("#detail-watched").textContent=state.watched.includes(id)?"✓ Watched":"Mark watched";
  $("#trailer-link").href=`https://www.youtube.com/results?search_query=${encodeURIComponent(m.title+" official trailer")}`;
  $$(".star").forEach(s=>s.classList.toggle("active",+s.dataset.rating<=+(state.ratings[id]||0)));
  $("#custom-actions").hidden=!id.startsWith("custom-");
  $("#detail-modal").classList.add("open");
  renderRecommendations();
}
function closeOverlays(){ $$(".overlay.open").forEach(x=>x.classList.remove("open")); $("#profile-menu").classList.remove("open"); }
function showPage(next){
  view=next; limit=12;
  $("#discover-page").hidden=next==="stats";
  $("#stats-page").hidden=next!=="stats";
  $("#library-tabs").hidden=next!=="library";
  $("#collection-label").textContent=next==="library"?"YOUR PERSONAL COLLECTION":"CURATED COLLECTION";
  $("#collection-title").textContent=next==="library"?`${libraryTab[0].toUpperCase()+libraryTab.slice(1)} films`:"Featured films";
  $$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===next));
  renderAll();
}
function seedDemo(){
  if(localStorage.getItem("mt-profile-demo"))return;
  const demo=emptyState();
  demo.watchlist=["film-5","film-7","film-11","film-26"];
  demo.favorites=["film-2","film-6","film-9"];
  demo.watched=["film-2","film-6","film-9","film-13","film-28"];
  demo.ratings={"film-2":5,"film-6":5,"film-9":4,"film-13":4,"film-28":5};
  localStorage.setItem("mt-profile-demo",JSON.stringify(demo));
}
function enter(id,name){
  profile=id; localStorage.setItem("mt-current-profile",id);
  if(name)localStorage.setItem(`mt-name-${id}`,name);
  loadState(); $("#auth-overlay").classList.remove("open"); renderAll();
}

$("#auth-form").addEventListener("submit",e=>{
  e.preventDefault(); const name=$("#username").value.trim(); if(!name)return;
  enter(`user-${name.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,name);
});
$("#guest-login").onclick=()=>enter("guest");
$("#demo-login").onclick=()=>{seedDemo();enter("demo");};
$("#profile-button").onclick=()=>$("#profile-menu").classList.toggle("open");
$("#switch-profile").onclick=()=>{$("#auth-overlay").classList.add("open");$("#profile-menu").classList.remove("open");};
$("#theme-toggle").onclick=()=>{
  const theme=document.documentElement.dataset.theme==="light"?"dark":"light";
  document.documentElement.dataset.theme=theme; localStorage.setItem("mt-theme",theme);
};
$("#random-film").onclick=()=>openMovie(allFilms()[Math.floor(Math.random()*allFilms().length)].id);
$$(".nav-link").forEach(b=>b.onclick=()=>showPage(b.dataset.view));
$$(".library-tab").forEach(b=>b.onclick=()=>{
  libraryTab=b.dataset.tab; limit=12;
  $$(".library-tab").forEach(x=>x.classList.toggle("active",x===b));
  $("#collection-title").textContent=`${libraryTab[0].toUpperCase()+libraryTab.slice(1)} films`; renderGrid();
});
["search","genre","sort"].forEach(id=>$("#"+id).addEventListener(id==="search"?"input":"change",()=>{limit=12;renderGrid();}));
$("#load-more").onclick=()=>{limit+=12;renderGrid();};

document.addEventListener("click",e=>{
  const action=e.target.closest("[data-action]");
  if(action){
    e.stopPropagation(); const id=action.closest("[data-id]")?.dataset.id||selectedId;
    toggle(action.dataset.action,id);
    if($("#detail-modal").classList.contains("open"))openMovie(id);
    return;
  }
  const cardEl=e.target.closest(".movie-card"); if(cardEl)openMovie(cardEl.dataset.id);
  if(e.target.matches("[data-close]")||(e.target.classList.contains("overlay")&&e.target.id!=="auth-overlay"))closeOverlays();
});
$("#detail-watchlist").onclick=()=>{toggle("watchlist",selectedId);openMovie(selectedId);};
$("#detail-favorite").onclick=()=>{toggle("favorites",selectedId);openMovie(selectedId);};
$("#detail-watched").onclick=()=>{toggle("watched",selectedId);openMovie(selectedId);};
$$(".star").forEach(star => {
  star.onclick = () => {
    state.ratings[selectedId] = Number(star.dataset.rating);
    if (!saveState()) return;
    openMovie(selectedId);
    notify("Your rating was saved.");
  };
});

$("#add-movie").onclick=()=>{selectedId=null;$("#movie-form").reset();$("#form-title").textContent="Add your own film";$("#movie-modal").classList.add("open");};
$("#edit-movie").onclick=()=>{
  const m=state.custom.find(x=>x.id===selectedId); if(!m)return;
  $("#form-title").textContent="Edit film";
  for(const field of movieFields) $("#movie-"+field).value=m[field];
  $("#detail-modal").classList.remove("open"); $("#movie-modal").classList.add("open");
};
$("#delete-movie").onclick=()=>{
  if(!confirm("Delete this custom film?"))return;
  state.custom=state.custom.filter(m=>m.id!==selectedId);
  ["watchlist","favorites","watched","recent"].forEach(k=>state[k]=state[k].filter(x=>x!==selectedId));
  delete state.ratings[selectedId]; if (!saveState()) return;
  closeOverlays();
  notify("Film deleted.");
};
$("#movie-form").addEventListener("submit",e=>{
  e.preventDefault();
  const existing = state.custom.find(movie => movie.id === selectedId);
  let timestamp = Date.now();
  if(!existing){
    const used = new Set(state.custom.map(movie => movie.id));
    while(used.has(`custom-${timestamp}`)) timestamp++;
  }
  const input = {id: existing?.id ?? `custom-${timestamp}`};
  for(const field of movieFields) input[field]=$("#movie-"+field).value.trim();
  input.year=+input.year; input.runtime=+input.runtime; input.score=+input.score;
  if(!posterUrl(input.poster)){
    notify("Use an HTTP or HTTPS poster URL without credentials.");
    return;
  }
  const data = readCustomMovie(input, true);
  if(!data){
    notify("Check the film details and try again.");
    return;
  }
  if(existing) state.custom=state.custom.map(m=>m.id===existing.id?data:m);
  else state.custom.push(data);
  if (!saveState()) return;
  closeOverlays();
  notify("Film saved.");
});

$("#export-data").onclick=()=>{
  const blob=new Blob([JSON.stringify({profile:profileName(),exportedAt:new Date().toISOString(),data:state},null,2)],{type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="movietracker-data.json"; a.click(); URL.revokeObjectURL(a.href);
};
$("#import-data").onclick=()=>$("#import-file").click();
$("#import-file").onchange=e=>{
  const file=e.target.files[0]; if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      if (!saveState(readImport(JSON.parse(reader.result)))) return;
      notify("Data imported successfully.");
    }catch{notify("This is not a valid MovieTracker file.");}
  }; reader.readAsText(file); e.target.value="";
};
$("#reset-data").onclick=()=>{if(confirm("Reset all data for this profile?")){state=emptyState();if (!saveState()) return;notify("Profile data reset.");}};
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeOverlays();});

document.documentElement.dataset.theme=localStorage.getItem("mt-theme")||"dark";
$("#genre").replaceChildren(new Option("All genres", ""), ...genres.map(genre => new Option(genre, genre)));
$("#movie-genre").replaceChildren(...genres.map(genre => new Option(genre, genre)));
if(profile){loadState();$("#auth-overlay").classList.remove("open");}
renderAll();
