// =====================================================
// CINEVO - Movie Search App (script.js)
// =====================================================

// ---------- 0. API KEY ----------
// How to get a FREE key in 1 minute:
//   1. Go to https://www.omdbapi.com/apikey.aspx
//   2. Choose "FREE", type your email, and submit.
//   3. Check your email, click the activation link, and copy the key.
//   4. Paste it below instead of YOUR_OMDB_API_KEY.
const API_KEY = "ac9528f9";

// If the key is not set yet, the app uses the SAMPLE_MOVIES list below,
// so you can test everything without a key.
const USE_SAMPLE_DATA = API_KEY === "YOUR_OMDB_API_KEY";

// The rows on the Home page. Each row is just a search word.
// (OMDb has no "trending" list, so we search for popular movie names.)
const ROWS = [
  { title: "Trending Now", query: "avengers" },
  { title: "Gotham After Dark", query: "batman" },
  { title: "Your Friendly Neighbourhood", query: "spider-man" },
  { title: "The Wizarding World", query: "harry potter" },
  { title: "A Galaxy Far, Far Away", query: "star wars" }
];

// ---------- Sample data (same shape as the real OMDb data) ----------
const SAMPLE_MOVIES = [
  { Title: "The Avengers", Year: "2012", imdbID: "tt0848228", Type: "movie", Poster: "N/A", imdbRating: "8.0", Runtime: "143 min", Genre: "Action, Sci-Fi", Director: "Joss Whedon", Plot: "Earth's mightiest heroes must team up to stop an alien invasion." },
  { Title: "Avengers: Age of Ultron", Year: "2015", imdbID: "tt2395427", Type: "movie", Poster: "N/A", imdbRating: "7.3", Runtime: "141 min", Genre: "Action, Adventure, Sci-Fi", Director: "Joss Whedon", Plot: "The heroes must stop a smart robot that wants to wipe out humanity." },
  { Title: "Avengers: Infinity War", Year: "2018", imdbID: "tt4154756", Type: "movie", Poster: "N/A", imdbRating: "8.4", Runtime: "149 min", Genre: "Action, Adventure, Sci-Fi", Director: "Anthony Russo, Joe Russo", Plot: "The Avengers try to stop Thanos from collecting all the Infinity Stones." },
  { Title: "Avengers: Endgame", Year: "2019", imdbID: "tt4154796", Type: "movie", Poster: "N/A", imdbRating: "8.4", Runtime: "181 min", Genre: "Action, Adventure, Drama", Director: "Anthony Russo, Joe Russo", Plot: "The surviving heroes make a final plan to undo the damage done by Thanos." },
  { Title: "Batman Begins", Year: "2005", imdbID: "tt0372784", Type: "movie", Poster: "N/A", imdbRating: "8.2", Runtime: "140 min", Genre: "Action, Crime", Director: "Christopher Nolan", Plot: "Bruce Wayne trains to fight crime and returns to Gotham as Batman." },
  { Title: "Batman Returns", Year: "1992", imdbID: "tt0103776", Type: "movie", Poster: "N/A", imdbRating: "7.1", Runtime: "126 min", Genre: "Action, Crime, Fantasy", Director: "Tim Burton", Plot: "Batman faces the Penguin, a strange villain who rises from the sewers of Gotham." },
  { Title: "The Batman", Year: "2022", imdbID: "tt1877830", Type: "movie", Poster: "N/A", imdbRating: "7.8", Runtime: "176 min", Genre: "Action, Crime, Drama", Director: "Matt Reeves", Plot: "In his second year as Batman, Bruce Wayne follows clues left by a serial killer." },
  { Title: "Spider-Man: Homecoming", Year: "2017", imdbID: "tt2250912", Type: "movie", Poster: "N/A", imdbRating: "7.4", Runtime: "133 min", Genre: "Action, Adventure, Sci-Fi", Director: "Jon Watts", Plot: "Peter Parker tries to balance school life with being a young hero." },
  { Title: "Spider-Man: Into the Spider-Verse", Year: "2018", imdbID: "tt4633694", Type: "movie", Poster: "N/A", imdbRating: "8.4", Runtime: "117 min", Genre: "Animation, Action, Adventure", Director: "Bob Persichetti", Plot: "Teen Miles Morales becomes Spider-Man and meets heroes from other worlds." },
  { Title: "Spider-Man: No Way Home", Year: "2021", imdbID: "tt10872600", Type: "movie", Poster: "N/A", imdbRating: "8.2", Runtime: "148 min", Genre: "Action, Adventure, Fantasy", Director: "Jon Watts", Plot: "Peter asks for help to hide his identity, and a spell opens the door to other worlds." },
  { Title: "Harry Potter and the Sorcerer's Stone", Year: "2001", imdbID: "tt0241527", Type: "movie", Poster: "N/A", imdbRating: "7.6", Runtime: "152 min", Genre: "Adventure, Family, Fantasy", Director: "Chris Columbus", Plot: "A boy finds out he is a wizard and starts his first year at a magic school." },
  { Title: "Harry Potter and the Chamber of Secrets", Year: "2002", imdbID: "tt0295297", Type: "movie", Poster: "N/A", imdbRating: "7.4", Runtime: "161 min", Genre: "Adventure, Family, Fantasy", Director: "Chris Columbus", Plot: "A hidden chamber at the school is opened, and students start to be attacked." },
  { Title: "Harry Potter and the Prisoner of Azkaban", Year: "2004", imdbID: "tt0304141", Type: "movie", Poster: "N/A", imdbRating: "7.9", Runtime: "142 min", Genre: "Adventure, Family, Fantasy", Director: "Alfonso Cuaron", Plot: "Harry learns about a dangerous prisoner who has escaped from the wizard prison." },
  { Title: "Star Wars: Episode IV - A New Hope", Year: "1977", imdbID: "tt0076759", Type: "movie", Poster: "N/A", imdbRating: "8.6", Runtime: "121 min", Genre: "Action, Adventure, Fantasy", Director: "George Lucas", Plot: "A farm boy joins a rebel team to save a princess and stop a huge space station." },
  { Title: "Star Wars: Episode V - The Empire Strikes Back", Year: "1980", imdbID: "tt0080684", Type: "movie", Poster: "N/A", imdbRating: "8.7", Runtime: "124 min", Genre: "Action, Adventure, Fantasy", Director: "Irvin Kershner", Plot: "The rebels are chased across the galaxy while Luke continues his training." },
  { Title: "Star Wars: Episode VI - Return of the Jedi", Year: "1983", imdbID: "tt0086190", Type: "movie", Poster: "N/A", imdbRating: "8.3", Runtime: "131 min", Genre: "Action, Adventure, Fantasy", Director: "Richard Marquand", Plot: "The rebels launch a final attack on the Empire while Luke faces his destiny." },
  { Title: "The Dark Knight", Year: "2008", imdbID: "tt0468569", Type: "movie", Poster: "N/A", imdbRating: "9.0", Runtime: "152 min", Genre: "Action, Crime, Drama", Director: "Christopher Nolan", Plot: "Batman faces the Joker, a criminal mastermind who wants to push Gotham into chaos." },
  { Title: "Inception", Year: "2010", imdbID: "tt1375666", Type: "movie", Poster: "N/A", imdbRating: "8.8", Runtime: "148 min", Genre: "Action, Sci-Fi", Director: "Christopher Nolan", Plot: "A thief who steals secrets from dreams is given one last job: plant an idea inside a target's mind." },
  { Title: "Interstellar", Year: "2014", imdbID: "tt0816692", Type: "movie", Poster: "N/A", imdbRating: "8.7", Runtime: "169 min", Genre: "Adventure, Drama, Sci-Fi", Director: "Christopher Nolan", Plot: "A team of explorers travels through a wormhole in space to try to save humanity." },
  { Title: "The Matrix", Year: "1999", imdbID: "tt0133093", Type: "movie", Poster: "N/A", imdbRating: "8.7", Runtime: "136 min", Genre: "Action, Sci-Fi", Director: "Lana Wachowski, Lilly Wachowski", Plot: "A hacker discovers that the world he lives in is a computer simulation." },
  { Title: "Titanic", Year: "1997", imdbID: "tt0120338", Type: "movie", Poster: "N/A", imdbRating: "7.9", Runtime: "194 min", Genre: "Drama, Romance", Director: "James Cameron", Plot: "A young artist and a rich girl fall in love aboard the doomed ship Titanic." },
  { Title: "Joker", Year: "2019", imdbID: "tt7286456", Type: "movie", Poster: "N/A", imdbRating: "8.4", Runtime: "122 min", Genre: "Crime, Drama, Thriller", Director: "Todd Phillips", Plot: "A lonely comedian slowly turns into the criminal known as the Joker." },
  { Title: "Parasite", Year: "2019", imdbID: "tt6751668", Type: "movie", Poster: "N/A", imdbRating: "8.5", Runtime: "132 min", Genre: "Drama, Thriller", Director: "Bong Joon Ho", Plot: "A poor family slowly finds its way into the life of a wealthy household." },
  { Title: "Dune", Year: "2021", imdbID: "tt1160419", Type: "movie", Poster: "N/A", imdbRating: "8.0", Runtime: "155 min", Genre: "Action, Adventure, Drama", Director: "Denis Villeneuve", Plot: "A young heir travels to a dangerous desert planet to protect his family's future." },
  { Title: "Breaking Bad", Year: "2008-2013", imdbID: "tt0903747", Type: "series", Poster: "N/A", imdbRating: "9.5", Runtime: "49 min", Genre: "Crime, Drama, Thriller", Director: "N/A", Plot: "A chemistry teacher turns to making drugs after a serious diagnosis." },
  { Title: "Stranger Things", Year: "2016-2025", imdbID: "tt4574334", Type: "series", Poster: "N/A", imdbRating: "8.6", Runtime: "51 min", Genre: "Drama, Fantasy, Horror", Director: "N/A", Plot: "Strange events in a small town begin after a boy disappears." }
];

// ---------- Sample posters (sample mode only) ----------
// Real posters come from OMDb once you add your API key.
// Until then, this small helper draws a colorful poster picture for each sample movie,
// so the page does not look empty. (You do NOT need to explain this part in your internship.)
SAMPLE_MOVIES.forEach(function (movie) {
  // Pick a purple/pink color from the title letters
  let hue = 0;
  for (let i = 0; i < movie.Title.length; i++) {
    hue = (hue * 31 + movie.Title.charCodeAt(i)) % 100;
  }
  hue = 250 + hue;

  // Split the title into short lines so it fits on the poster
  const words = movie.Title.split(" ");
  let lines = [];
  let current = "";
  words.forEach(function (word) {
    if ((current + " " + word).trim().length > 12 && current !== "") {
      lines.push(current);
      current = word;
    } else {
      current = (current + " " + word).trim();
    }
  });
  lines.push(current);
  lines = lines.slice(0, 4);

  // Build the title text lines (SVG)
  const textLines = lines.map(function (line, index) {
    const y = 225 - (lines.length - 1) * 21 + index * 42;
    return "<text x='150' y='" + y + "' text-anchor='middle' font-family='Georgia,serif' " +
      "font-weight='bold' font-size='32' fill='white'>" + line.replace(/&/g, "&amp;") + "</text>";
  }).join("");

  // The poster itself is a small SVG picture
  const svg =
    "<svg xmlns='http://www.w3.org/2000/svg' width='300' height='450'>" +
    "<defs><linearGradient id='g' x1='0' y1='0' x2='0.4' y2='1'>" +
    "<stop offset='0' stop-color='hsl(" + hue + ",70%,42%)'/>" +
    "<stop offset='1' stop-color='hsl(" + ((hue + 30) % 360) + ",65%,12%)'/>" +
    "</linearGradient></defs>" +
    "<rect width='300' height='450' fill='url(#g)'/>" +
    "<rect x='14' y='14' width='272' height='422' fill='none' stroke='rgba(255,255,255,0.35)' stroke-width='2'/>" +
    textLines +
    "<text x='150' y='410' text-anchor='middle' font-family='Arial,sans-serif' font-size='18' " +
    "letter-spacing='3' fill='rgba(255,255,255,0.8)'>" + movie.Year.slice(0, 4) + "</text></svg>";

  // A data URL lets us use the SVG like a normal image link
  movie.Poster = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
});

// ---------- 1. DOM Selection ----------
const tabHome = document.getElementById("tab-home");
const tabSearch = document.getElementById("tab-search");
const tabWatchlist = document.getElementById("tab-watchlist");
const watchCount = document.getElementById("watch-count");

const searchToggle = document.getElementById("search-toggle");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchBtn = document.querySelector(".search-btn");

const sampleNote = document.getElementById("sample-note");
const loadingBox = document.getElementById("loading");
const messageBox = document.getElementById("message");

const homeSection = document.getElementById("home-section");
const heroBox = document.getElementById("hero");
const heroBg = document.getElementById("hero-bg");
const heroTitle = document.getElementById("hero-title");
const heroMeta = document.getElementById("hero-meta");
const heroPlot = document.getElementById("hero-plot");
const heroDetails = document.getElementById("hero-details");
const heroAdd = document.getElementById("hero-add");
const heroPoster = document.getElementById("hero-poster");
const rowsBox = document.getElementById("rows");

const searchSection = document.getElementById("search-section");
const resultsTitle = document.getElementById("results-title");
const resultsHint = document.getElementById("results-hint");
const resultsGrid = document.getElementById("results-grid");

const watchlistSection = document.getElementById("watchlist-section");
const watchlistEmpty = document.getElementById("watchlist-empty");
const watchlistGrid = document.getElementById("watchlist-grid");

const modal = document.getElementById("modal");
const modalClose = document.getElementById("modal-close");
const modalPoster = document.getElementById("modal-poster");
const modalTitle = document.getElementById("modal-title");
const modalMeta = document.getElementById("modal-meta");
const modalRating = document.getElementById("modal-rating");
const modalPlot = document.getElementById("modal-plot");
const modalDirector = document.getElementById("modal-director");

// Variables that remember data while the page is open
let lastResults = [];  // movies from the last search
let homeRows = [];     // movies for each Home row
let heroMovie = null;  // the movie shown in the big banner

// ---------- 2. LocalStorage (My Watchlist) ----------

// Read the saved movies. localStorage only keeps strings,
// so JSON.parse() turns the saved string back into an array of movies.
function getWatchlist() {
  const saved = localStorage.getItem("movieWatchlist");
  if (saved === null) {
    return []; // nothing saved yet
  }
  return JSON.parse(saved);
}

// This array loads automatically every time the page opens / refreshes
let watchlist = getWatchlist();

// Save the array. JSON.stringify() turns the array into a string.
function saveWatchlist() {
  localStorage.setItem("movieWatchlist", JSON.stringify(watchlist));
}

// Check if a movie is already saved (we compare the unique imdbID)
function isInWatchlist(imdbID) {
  return watchlist.some(function (movie) {
    return movie.imdbID === imdbID;
  });
}

function updateCount() {
  watchCount.textContent = watchlist.length;
}

// Add a movie to the watchlist
function addToWatchlist(movie, button) {
  if (isInWatchlist(movie.imdbID)) {
    return;
  }

  // Save only the small info we need for the cards
  watchlist.push({
    Title: movie.Title,
    Year: movie.Year,
    imdbID: movie.imdbID,
    Type: movie.Type,
    Poster: movie.Poster
  });

  saveWatchlist();
  updateCount();
  renderWatchlist();

  // Change the button so the user sees it worked
  button.textContent = "✓ Added";
  button.disabled = true;
}

// Remove a movie from the watchlist
function removeFromWatchlist(movie, card) {
  // filter() keeps every movie EXCEPT the one we are removing
  watchlist = watchlist.filter(function (item) {
    return item.imdbID !== movie.imdbID;
  });

  saveWatchlist();
  updateCount();

  card.remove(); // remove the card from the page

  // If the list is now empty, show the empty message
  if (watchlist.length === 0) {
    watchlistEmpty.classList.remove("hidden");
  }
}

// ---------- 3. Small helper functions (show / hide / switch tabs) ----------
function showLoading() {
  loadingBox.classList.remove("hidden");
  searchBtn.disabled = true;
}

function hideLoading() {
  loadingBox.classList.add("hidden");
  searchBtn.disabled = false;
}

function showMessage(text) {
  messageBox.textContent = text;
  messageBox.classList.remove("hidden");
}

function hideMessage() {
  messageBox.classList.add("hidden");
}

// Show one section (home / search / watchlist) and hide the other two
function showView(viewName) {
  hideMessage();

  homeSection.classList.add("hidden");
  searchSection.classList.add("hidden");
  watchlistSection.classList.add("hidden");

  tabHome.classList.remove("active");
  tabSearch.classList.remove("active");
  tabWatchlist.classList.remove("active");

  if (viewName === "home") {
    homeSection.classList.remove("hidden");
    tabHome.classList.add("active");
    renderHome(); // rebuild so the buttons are up to date
  } else if (viewName === "search") {
    searchSection.classList.remove("hidden");
    tabSearch.classList.add("active");
    renderResults(lastResults);
  } else {
    watchlistSection.classList.remove("hidden");
    tabWatchlist.classList.add("active");
    renderWatchlist();
  }
}

tabHome.addEventListener("click", function () {
  showView("home");
});

tabSearch.addEventListener("click", function () {
  showView("search");
});

tabWatchlist.addEventListener("click", function () {
  showView("watchlist");
});

// The search icon opens / closes the search bar.
// classList.toggle adds the class if it is missing, removes it if it is there.
searchToggle.addEventListener("click", function () {
  searchForm.classList.toggle("open");
  if (searchForm.classList.contains("open")) {
    searchInput.focus();
  }
});

// ---------- 4. Dynamic Element Creation ----------

// Placeholder box (used when the poster is "N/A" or fails to load)
function makePlaceholder(title) {
  const box = document.createElement("div");
  box.className = "poster-placeholder";

  const icon = document.createElement("span");
  icon.className = "icon";
  icon.textContent = "🎬";

  const name = document.createElement("span");
  name.textContent = title;

  box.appendChild(icon);
  box.appendChild(name);
  return box;
}

// Poster: a real image if we have one, otherwise the placeholder
function createPoster(movie) {
  const wrapper = document.createElement("div");
  wrapper.className = "poster-box";

  if (movie.Poster === "N/A") {
    wrapper.appendChild(makePlaceholder(movie.Title));
  } else {
    const img = document.createElement("img");
    img.src = movie.Poster;
    img.alt = movie.Title + " poster";

    // If the image link is broken, swap it with the placeholder
    img.addEventListener("error", function () {
      img.replaceWith(makePlaceholder(movie.Title));
    });

    wrapper.appendChild(img);
  }

  return wrapper;
}

// Build one movie card.
// isWatchlistCard = true  -> shows a "Remove" button
// isWatchlistCard = false -> shows a "+ Watchlist" button
function createMovieCard(movie, isWatchlistCard) {
  const card = document.createElement("div");
  card.className = "card";

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = movie.Title;

  const meta = document.createElement("p");
  meta.className = "card-meta";
  meta.innerHTML = movie.Year + ' • <span class="type">' + movie.Type + "</span>";

  // A small box that holds the two buttons side by side
  const buttons = document.createElement("div");
  buttons.className = "card-buttons";

  // "Add" or "Remove" button
  const actionBtn = document.createElement("button");
  actionBtn.type = "button";

  if (isWatchlistCard) {
    actionBtn.className = "btn btn-remove";
    actionBtn.textContent = "Remove";
    actionBtn.addEventListener("click", function () {
      removeFromWatchlist(movie, card);
    });
  } else if (isInWatchlist(movie.imdbID)) {
    actionBtn.className = "btn btn-add";
    actionBtn.textContent = "✓ Added";
    actionBtn.disabled = true;
  } else {
    actionBtn.className = "btn btn-add";
    actionBtn.textContent = "+ Watchlist";
    actionBtn.addEventListener("click", function () {
      addToWatchlist(movie, actionBtn);
    });
  }

  // "Details" button
  const detailsBtn = document.createElement("button");
  detailsBtn.className = "btn btn-details";
  detailsBtn.type = "button";
  detailsBtn.textContent = "Details";
  detailsBtn.addEventListener("click", function () {
    showDetails(movie);
  });

  // Put everything together: small pieces go inside bigger pieces
  buttons.appendChild(actionBtn);
  buttons.appendChild(detailsBtn);
  body.appendChild(title);
  body.appendChild(meta);
  body.appendChild(buttons);

  card.appendChild(createPoster(movie));
  card.appendChild(body);

  return card;
}

// Show the search results in the grid
function renderResults(movies) {
  resultsGrid.innerHTML = ""; // clear old cards first

  movies.forEach(function (movie) {
    resultsGrid.appendChild(createMovieCard(movie, false));
  });
}

// Show the saved movies in the watchlist grid
function renderWatchlist() {
  watchlistGrid.innerHTML = "";

  if (watchlist.length === 0) {
    watchlistEmpty.classList.remove("hidden");
  } else {
    watchlistEmpty.classList.add("hidden");
  }

  watchlist.forEach(function (movie) {
    watchlistGrid.appendChild(createMovieCard(movie, true));
  });
}

// Build one Home row: a title, two arrow buttons, and a list of cards
function createRow(title, movies) {
  const row = document.createElement("div");
  row.className = "row";

  const head = document.createElement("div");
  head.className = "row-head";

  const rowTitle = document.createElement("h2");
  rowTitle.className = "row-title";
  rowTitle.textContent = title;

  const list = document.createElement("div");
  list.className = "row-list";

  // Left and right arrow buttons
  const arrows = document.createElement("div");
  arrows.className = "row-arrows";

  const leftBtn = document.createElement("button");
  leftBtn.className = "arrow-btn";
  leftBtn.type = "button";
  leftBtn.textContent = "‹";
  leftBtn.addEventListener("click", function () {
    list.scrollBy({ left: -600, behavior: "smooth" }); // scroll the row to the left
  });

  const rightBtn = document.createElement("button");
  rightBtn.className = "arrow-btn";
  rightBtn.type = "button";
  rightBtn.textContent = "›";
  rightBtn.addEventListener("click", function () {
    list.scrollBy({ left: 600, behavior: "smooth" }); // scroll the row to the right
  });

  arrows.appendChild(leftBtn);
  arrows.appendChild(rightBtn);
  head.appendChild(rowTitle);
  head.appendChild(arrows);

  movies.forEach(function (movie) {
    list.appendChild(createMovieCard(movie, false));
  });

  row.appendChild(head);
  row.appendChild(list);
  return row;
}

// Build all Home rows
function renderHome() {
  rowsBox.innerHTML = "";

  homeRows.forEach(function (row) {
    rowsBox.appendChild(createRow(row.title, row.movies));
  });

  updateHeroButton();
}

// Make the banner "+ Watchlist" button match the watchlist
function updateHeroButton() {
  if (heroMovie !== null && isInWatchlist(heroMovie.imdbID)) {
    heroAdd.textContent = "✓ Added";
    heroAdd.disabled = true;
  } else {
    heroAdd.textContent = "+ Watchlist";
    heroAdd.disabled = false;
  }
}

// Fill the big banner with one movie
function showHero(movie, details) {
  heroMovie = movie;

  heroTitle.textContent = details.Title;
  heroMeta.textContent = "★ " + details.imdbRating + "  •  " + details.Year + "  •  " + details.Genre;
  heroPlot.textContent = details.Plot;

  // Poster on the right side
  heroPoster.innerHTML = "";
  heroPoster.appendChild(createPoster(movie));

  // The same poster becomes a blurred background (only if we have a real poster)
  if (movie.Poster === "N/A") {
    heroBg.classList.add("hidden");
  } else {
    heroBg.src = movie.Poster;
    heroBg.classList.remove("hidden");
  }

  updateHeroButton();
  heroBox.classList.remove("hidden");
}

// Banner buttons
heroDetails.addEventListener("click", function () {
  showDetails(heroMovie);
});

heroAdd.addEventListener("click", function () {
  addToWatchlist(heroMovie, heroAdd);
});

// ---------- 5. Fetch API + JSON ----------

// Get search results for a word. Returns data in the OMDb shape:
//   { Response: "True", Search: [ ...movies ] }   or   { Response: "False", Error: "..." }
async function getSearchData(query) {
  // No API key yet -> search inside our sample list instead
  if (USE_SAMPLE_DATA) {
    const found = SAMPLE_MOVIES.filter(function (movie) {
      return movie.Title.toLowerCase().includes(query.toLowerCase());
    });

    if (found.length === 0) {
      return { Response: "False", Error: "Movie not found!" };
    }
    return { Response: "True", Search: found };
  }

  // Real request to OMDb. encodeURIComponent makes the text safe for a URL.
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
  );

  // response.ok is false when the server sends an error (404, 500...)
  if (!response.ok) {
    throw new Error("Server error: " + response.status);
  }

  // response.json() turns the JSON text into a normal JavaScript object
  return await response.json();
}

// Get the full details of ONE movie (plot, rating, director...) using its imdbID
async function getDetailsData(imdbID) {
  if (USE_SAMPLE_DATA) {
    return SAMPLE_MOVIES.find(function (item) {
      return item.imdbID === imdbID;
    });
  }

  // i= means "search by imdbID"
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=short`
  );

  if (!response.ok) {
    throw new Error("Server error: " + response.status);
  }

  return await response.json();
}

// async lets us use "await" to wait for the answer from the internet
async function searchMovies(query) {
  lastResults = [];
  showView("search");
  resultsHint.classList.add("hidden");
  resultsTitle.textContent = 'Results for "' + query + '"';
  resultsGrid.innerHTML = "";
  showLoading();

  try {
    // Small fake wait (sample mode only) so you can see the loading spinner
    if (USE_SAMPLE_DATA) {
      await new Promise(function (resolve) {
        setTimeout(resolve, 600);
      });
    }

    const data = await getSearchData(query);

    // OMDb always answers with Response: "True" or "False"
    if (data.Response === "False") {
      if (data.Error === "Movie not found!") {
        showMessage('Movie not found! No results for "' + query + '". Try another title.');
      } else {
        showMessage(data.Error); // for example "Invalid API key!"
      }
      return;
    }

    // Success: data.Search is an array of movies
    lastResults = data.Search;
    renderResults(lastResults);
  } catch (error) {
    // fetch() jumps here when the internet is off or the request fails
    showMessage("Network error. Please check your internet connection and try again.");
  } finally {
    // finally runs on success AND on error, so the loader always disappears
    hideLoading();
  }
}

// Load the Home page: one search for each row, then the banner
async function loadHome() {
  showLoading();

  try {
    let firstError = "";

    for (let i = 0; i < ROWS.length; i++) {
      const data = await getSearchData(ROWS[i].query);

      if (data.Response === "True") {
        homeRows.push({ title: ROWS[i].title, movies: data.Search });
      } else if (firstError === "") {
        firstError = data.Error;
      }
    }

    // Nothing loaded at all (for example a wrong API key)
    if (homeRows.length === 0) {
      showMessage(firstError || "Could not load movies.");
      return;
    }

    renderHome();

    // Pick a random movie from the first row for the big banner
    const firstRow = homeRows[0].movies;
    const randomMovie = firstRow[Math.floor(Math.random() * firstRow.length)];
    const details = await getDetailsData(randomMovie.imdbID);
    showHero(randomMovie, details);
  } catch (error) {
    showMessage("Network error. Please check your internet connection and refresh the page.");
  } finally {
    hideLoading();
  }
}

// ---------- 6. Details popup (modal) ----------

// Open the popup and get the full details of one movie
async function showDetails(movie) {
  // Fill what we already know, then show the popup
  modalPoster.innerHTML = "";
  modalPoster.appendChild(createPoster(movie));
  modalTitle.textContent = movie.Title;
  modalMeta.textContent = movie.Year + "  •  " + movie.Type;
  modalRating.textContent = "";
  modalPlot.textContent = "Loading details...";
  modalDirector.textContent = "";
  modal.classList.remove("hidden");

  try {
    const details = await getDetailsData(movie.imdbID);

    // Fill the popup with the full details
    modalMeta.textContent = details.Year + "  •  " + details.Runtime + "  •  " + details.Genre;
    modalRating.textContent = "★ " + details.imdbRating + " IMDb";
    modalPlot.textContent = details.Plot;
    modalDirector.textContent = "Director: " + details.Director;
  } catch (error) {
    modalPlot.textContent = "Could not load details. Please check your internet connection.";
  }
}

modalClose.addEventListener("click", function () {
  modal.classList.add("hidden");
});

// Clicking the dark area outside the box also closes the popup
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.classList.add("hidden");
  }
});

// ---------- 7. Event Handling: search form ----------
searchForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const query = searchInput.value.trim();

  // Handle an empty search
  if (query === "") {
    showView("search");
    showMessage("Please type a movie name first.");
    return;
  }

  searchMovies(query);
});

// ---------- 8. When the page opens ----------
updateCount();
renderWatchlist();

if (USE_SAMPLE_DATA) {
  sampleNote.classList.remove("hidden");
}

loadHome();
