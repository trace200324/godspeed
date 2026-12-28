
const movies = [
    {
        title: "Inception",
        genre: "Sci-Fi",
        year: 2010,
        rating: "8.8",
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
        trailer: "YoHD9XEInc0"
    },
    {
        title: "The Dark Knight",
        genre: "Action",
        year: 2008,
        rating: "9.0",
        image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        trailer: "EXeTwQWrcwY"
    },
    {
        title: "Interstellar",
        genre: "Sci-Fi",
        year: 2014,
        rating: "8.7",
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        trailer: "zSWdZVtXT7E"
    },
    {
        title: "Joker",
        genre: "Drama",
        year: 2019,
        rating: "8.4",
        image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
        trailer: "zAGVQLHvwOY"
    },
    {
        title: "Avengers Endgame",
        genre: "Action",
        year: 2019,
        rating: "8.4",
        image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
        trailer: "TcMBFSGVi1c"
    },
    {
        title: "The Hangover",
        genre: "Comedy",
        year: 2009,
        rating: "7.7",
        image: "https://image.tmdb.org/t/p/w500/A0uS9rHR56FeBtpjVki16M0r.jpg",
        trailer: "tcdUhdOlz9M"
    }
];

let currentGenre = "All";
let watchlist = [];

// Display Movies

function renderMovies() {

    const container = document.getElementById("movieContainer");
    const search = document.getElementById("search").value.toLowerCase();

    const filtered = movies.filter(movie => {

        const genreMatch =
            currentGenre === "All" ||
            movie.genre === currentGenre;

        const searchMatch =
            movie.title.toLowerCase().includes(search);

        return genreMatch && searchMatch;
    });

    container.innerHTML = "";

    if (filtered.length === 0) {
        container.innerHTML = "<p>No movies found.</p>";
        return;
    }

    filtered.forEach(movie => {

        container.innerHTML += `
            <div class="movie-card">

                <img src="${movie.image}" alt="${movie.title}">

                <div class="movie-details">

                    <h3>${movie.title}</h3>

                    <p>
                        ${movie.year} |
                        ${movie.genre} |
                        ⭐ ${movie.rating}
                    </p>

                    <div class="card-buttons">

                        <button onclick="playMovie('${movie.title}')">
                            ▶ Play
                        </button>

                        <button class="add"
                        onclick="toggleWatchlist('${movie.title}')">
                            + List
                        </button>

                    </div>
                </div>
            </div>
        `;
    });
}

// Genre Filter

document.querySelectorAll(".filters button").forEach(button => {

    button.addEventListener("click", () => {

        currentGenre = button.dataset.genre;

        document.querySelectorAll(".filters button")
            .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        renderMovies();
    });

});

// Search Movies

document.getElementById("search").addEventListener("input", renderMovies);

// Watchlist

function toggleWatchlist(title) {

    if (watchlist.includes(title)) {

        watchlist = watchlist.filter(item => item !== title);

    } else {

        watchlist.push(title);

    }

    renderWatchlist();
}

function renderWatchlist() {

    const container = document.getElementById("watchlist");

    container.innerHTML = "";

    if (watchlist.length === 0) {

        container.innerHTML = "<p>Your watchlist is empty.</p>";
        return;

    }

    watchlist.forEach(title => {

        const movie = movies.find(m => m.title === title);

        container.innerHTML += `
            <div class="movie-card">

                <img src="${movie.image}" alt="${movie.title}">

                <div class="movie-details">

                    <h3>${movie.title}</h3>

                    <p>⭐ ${movie.rating}</p>

                    <button class="btn play"
                    onclick="toggleWatchlist('${movie.title}')">
                        Remove
                    </button>

                </div>
            </div>
        `;
    });
}

// Play Movie Trailer

function playMovie(title) {

    const movie = movies.find(m => m.title === title);

    document.getElementById("videoTitle").textContent = title;

    const trailer = movie
        ? movie.trailer
        : "TcMBFSGVi1c";

    document.getElementById("videoFrame").src =
        "https://www.youtube.com/embed/" +
        trailer + "?autoplay=1";

    document.getElementById("videoModal").style.display = "flex";
}

// Close Video Popup

function closeModal() {

    document.getElementById("videoModal").style.display = "none";

    document.getElementById("videoFrame").src = "";
}

// Initial Display

renderMovies();
renderWatchlist();
