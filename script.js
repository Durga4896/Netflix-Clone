/* =========================================================
                    STREAMFLIX
                 NO API VERSION
========================================================= */


/* =========================================================
                     MOVIE DATA
========================================================= */

const movies = {

    /* =====================================================
                         TRENDING
    ====================================================== */

    trending: [

        {
            title: "Oppenheimer",
            language: "ENGLISH",
            image: "assets/posters/trending_1.jpg",
            rating: "8.8",
            year: "2023"
        },

        {
            title: "Pushpa 2",
            language: "TELUGU",
            image: "assets/posters/trending_2.jpg",
            rating: "8.5",
            year: "2024"
        },

        {
            title: "Kalki 2898 AD",
            language: "TELUGU",
            image: "assets/posters/trending_3.jpg",
            rating: "8.2",
            year: "2024"
        },

        {
            title: "Jailer",
            language: "TAMIL",
            image: "assets/posters/trending_4.jpg",
            rating: "7.9",
            year: "2023"
        },

        {
            title: "Aavesham",
            language: "MALAYALAM",
            image: "assets/posters/trending_5.jpg",
            rating: "8.1",
            year: "2024"
        },

        {
            title: "Kantara",
            language: "KANNADA",
            image: "assets/posters/trending_6.jpg",
            rating: "8.6",
            year: "2022"
        },

        {
            title: "Dangal",
            language: "HINDI",
            image: "assets/posters/trending_7.jpg",
            rating: "8.3",
            year: "2016"
        },

        {
            title: "RRR",
            language: "TELUGU",
            image: "assets/posters/trending_8.jpg",
            rating: "8.0",
            year: "2022"
        },

        {
            title: "Leo",
            language: "TAMIL",
            image: "assets/posters/trending_9.jpg",
            rating: "7.8",
            year: "2023"
        },

        {
            title: "Manjummel Boys",
            language: "MALAYALAM",
            image: "assets/posters/trending_10.jpg",
            rating: "8.3",
            year: "2024"
        }

    ],


    /* =====================================================
                          POPULAR
    ====================================================== */

    popular: [

        {
            title: "Avatar",
            language: "ENGLISH",
            image: "assets/posters/english_8.jpg",
            rating: "7.9",
            year: "2009"
        },

        {
            title: "Avengers Endgame",
            language: "ENGLISH",
            image: "assets/posters/english_4.jpg",
            rating: "8.4",
            year: "2019"
        },

        {
            title: "RRR",
            language: "TELUGU",
            image: "assets/posters/telugu_1.jpg",
            rating: "8.0",
            year: "2022"
        },

        {
            title: "Pushpa",
            language: "TELUGU",
            image: "assets/posters/telugu_2.jpg",
            rating: "7.6",
            year: "2021"
        },

        {
            title: "Jailer",
            language: "TAMIL",
            image: "assets/posters/tamil_4.jpg",
            rating: "7.9",
            year: "2023"
        },

        {
            title: "K.G.F Chapter 2",
            language: "KANNADA",
            image: "assets/posters/kannada_3.jpg",
            rating: "8.3",
            year: "2022"
        },

        {
            title: "Dangal",
            language: "HINDI",
            image: "assets/posters/hindi_2.jpg",
            rating: "8.3",
            year: "2016"
        },

        {
            title: "Drishyam",
            language: "MALAYALAM",
            image: "assets/posters/malayalam_1.jpg",
            rating: "8.6",
            year: "2013"
        },

        {
            title: "Leo",
            language: "TAMIL",
            image: "assets/posters/tamil_2.jpg",
            rating: "7.8",
            year: "2023"
        },

        {
            title: "Kantara",
            language: "KANNADA",
            image: "assets/posters/kannada_1.jpg",
            rating: "8.6",
            year: "2022"
        }

    ],


    /* =====================================================
                         TOP RATED
    ====================================================== */

    topRated: [

        {
            title: "The Shawshank Redemption",
            language: "ENGLISH",
            image: "assets/posters/top-rated_1.jpg",
            rating: "9.3",
            year: "1994"
        },

        {
            title: "The Godfather",
            language: "ENGLISH",
            image: "assets/posters/top-rated_2.jpg",
            rating: "9.2",
            year: "1972"
        },

        {
            title: "The Dark Knight",
            language: "ENGLISH",
            image: "assets/posters/top-rated_3.jpg",
            rating: "9.0",
            year: "2008"
        },

        {
            title: "12th Fail",
            language: "HINDI",
            image: "assets/posters/top-rated_4.jpg",
            rating: "9.0",
            year: "2023"
        },

        {
            title: "Dangal",
            language: "HINDI",
            image: "assets/posters/top-rated_5.jpg",
            rating: "8.3",
            year: "2016"
        },

        {
            title: "RRR",
            language: "TELUGU",
            image: "assets/posters/top-rated_6.jpg",
            rating: "8.0",
            year: "2022"
        },

        {
            title: "Kantara",
            language: "KANNADA",
            image: "assets/posters/top-rated_7.jpg",
            rating: "8.6",
            year: "2022"
        },

        {
            title: "Jai Bhim",
            language: "TAMIL",
            image: "assets/posters/top-rated_8.jpg",
            rating: "8.7",
            year: "2021"
        },

        {
            title: "Kumbalangi Nights",
            language: "MALAYALAM",
            image: "assets/posters/top-rated_9.jpg",
            rating: "8.6",
            year: "2019"
        },

        {
            title: "Inception",
            language: "ENGLISH",
            image: "assets/posters/top-rated_10.jpg",
            rating: "8.8",
            year: "2010"
        }

    ]

};


/* =========================================================
                    LANGUAGE MOVIES
========================================================= */

const languageMovies = {

    english: [

        "Inception",
        "The Dark Knight",
        "Interstellar",
        "Avengers Endgame",
        "Titanic",
        "The Matrix",
        "Gladiator",
        "Avatar",
        "Joker",
        "Oppenheimer"

    ],


    hindi: [

        "3 Idiots",
        "Dangal",
        "Lagaan",
        "PK",
        "Zindagi Na Milegi Dobara",
        "Andhadhun",
        "Gully Boy",
        "Drishyam",
        "Taare Zameen Par",
        "Queen"

    ],


    telugu: [

        "RRR",
        "Pushpa The Rise",
        "Pushpa 2",
        "Baahubali",
        "Baahubali 2",
        "Kalki 2898 AD",
        "Salaar",
        "Rangasthalam",
        "Eega",
        "Hi Nanna"

    ],


    tamil: [

        "Vikram",
        "Leo",
        "Kaithi",
        "Jailer",
        "Master",
        "96",
        "Jai Bhim",
        "Vada Chennai",
        "Soorarai Pottru",
        "Asuran"

    ],


    kannada: [

        "Kantara",
        "K.G.F",
        "K.G.F Chapter 2",
        "777 Charlie",
        "Lucia",
        "U-Turn",
        "Kirik Party",
        "Garuda Gamana",
        "Dia",
        "Charlie 777"

    ],


    malayalam: [

        "Drishyam",
        "Premam",
        "Kumbalangi Nights",
        "Bangalore Days",
        "Lucifer",
        "Manjummel Boys",
        "Aavesham",
        "The Great Indian Kitchen",
        "Minnal Murali",
        "Jana Gana Mana"

    ]

};


/* =========================================================
                  CREATE LANGUAGE MOVIES
========================================================= */

function createLanguageMovies(language, movieList) {

    return movieList.map((title, index) => {

        return {

            title: title,

            language: language.toUpperCase(),

            image:
                `assets/posters/${language}_${index + 1}.jpg`,

            rating:
                (
                    8.7 - index * 0.12
                ).toFixed(1),

            year:
                String(
                    2024 - (index % 8)
                )

        };

    });

}


/* =========================================================
                     CREATE MOVIE CARD
========================================================= */

function createMovieCard(movie) {

    const card = document.createElement("div");

    card.className = "movie-card";

    /*
        Create an online poster automatically.

        No local image files.
        No API.
        No token.
    */

    const posterURL =
        "https://placehold.co/300x450/181818/FFFFFF?text=" +
        encodeURIComponent(movie.title);


    card.innerHTML = `

        <img
            src="${posterURL}"
            alt="${movie.title}"
            loading="lazy"
            onerror="this.src='https://placehold.co/300x450/222222/FFFFFF?text=Movie'"
        >

        <span class="card-language">
            ${movie.language}
        </span>

        <span class="card-rating">
            ⭐ ${movie.rating}
        </span>

        <span class="card-year">
            ${movie.year}
        </span>

        <div class="card-title">
            ${movie.title}
        </div>

    `;


    card.addEventListener(
        "click",
        function () {

            openMovieModal(movie);

        }
    );


    return card;
}


/* =========================================================
                       RENDER MOVIES
========================================================= */

function renderMovies(movieList, rowId) {

    const row =
        document.getElementById(rowId);


    if (!row) {

        return;

    }


    row.innerHTML = "";


    movieList.forEach(movie => {

        row.appendChild(
            createMovieCard(movie)
        );

    });

}


/* =========================================================
                     LOAD WEBSITE
========================================================= */

function loadWebsite() {


    /* Trending */

    renderMovies(
        movies.trending,
        "trending-row"
    );


    /* Popular */

    renderMovies(
        movies.popular,
        "popular-row"
    );


    /* Top Rated */

    renderMovies(
        movies.topRated,
        "top-rated-row"
    );


    /* Languages */

    Object.entries(
        languageMovies
    ).forEach(
        ([language, movieList]) => {

            const languageMovieData =
                createLanguageMovies(
                    language,
                    movieList
                );


            renderMovies(
                languageMovieData,
                `${language}-row`
            );

        }
    );

}


/* =========================================================
                         SEARCH
========================================================= */

function openSearch() {

    const searchOverlay =
        document.getElementById(
            "searchOverlay"
        );


    searchOverlay.classList.add(
        "show"
    );


    setTimeout(() => {

        document
            .getElementById(
                "searchInput"
            )
            .focus();

    }, 100);

}


function closeSearch() {

    const searchOverlay =
        document.getElementById(
            "searchOverlay"
        );


    searchOverlay.classList.remove(
        "show"
    );


    document
        .getElementById(
            "searchInput"
        )
        .value = "";


    document
        .getElementById(
            "searchResults"
        )
        .innerHTML = "";

}


/* =========================================================
                      SEARCH LOGIC
========================================================= */

document
    .getElementById("searchInput")
    .addEventListener(
        "input",
        function () {

            const query =
                this.value
                    .toLowerCase()
                    .trim();


            const results =
                document.getElementById(
                    "searchResults"
                );


            if (!query) {

                results.innerHTML = "";

                return;

            }


            let allMovies = [];


            allMovies =
                allMovies.concat(
                    movies.trending
                );


            allMovies =
                allMovies.concat(
                    movies.popular
                );


            allMovies =
                allMovies.concat(
                    movies.topRated
                );


            /*
                Add language movies
            */

            Object.entries(
                languageMovies
            ).forEach(
                ([language, movieList]) => {

                    allMovies =
                        allMovies.concat(
                            createLanguageMovies(
                                language,
                                movieList
                            )
                        );

                }
            );


            /*
                Remove duplicates
            */

            const uniqueMovies =
                Array.from(

                    new Map(

                        allMovies.map(
                            movie => [
                                movie.title,
                                movie
                            ]
                        )

                    ).values()

                );


            /*
                Search
            */

            const found =
                uniqueMovies.filter(
                    movie =>
                        movie.title
                            .toLowerCase()
                            .includes(query)
                );


            results.innerHTML = "";


            if (!found.length) {

                results.innerHTML = `
                    <p>
                        No movies found.
                    </p>
                `;

                return;

            }


            const row =
                document.createElement(
                    "div"
                );


            row.className =
                "movie-row";


            found.forEach(movie => {

                row.appendChild(
                    createMovieCard(movie)
                );

            });


            results.appendChild(row);

        }
    );


/* =========================================================
                     MOVIE DETAILS MODAL
========================================================= */

function openMovieModal(movie) {

    const modal =
        document.getElementById(
            "movieModal"
        );


    const content =
        document.getElementById(
            "movieModalContent"
        );


    content.innerHTML = `

        <button
            class="close-modal"
            onclick="closeMovieModal()"
        >

            <i
                class="fa-solid fa-xmark"
            ></i>

        </button>


        <img
    class="modal-poster"
    src="https://placehold.co/300x450/181818/FFFFFF?text=${encodeURIComponent(movie.title)}"
    alt="${movie.title}"
>


        <h2>
            ${movie.title}
        </h2>


        <p>
            <strong>
                Language:
            </strong>

            ${movie.language}
        </p>


        <p>
            <strong>
                Year:
            </strong>

            ${movie.year}
        </p>


        <p>
            <strong>
                Rating:
            </strong>

            ⭐ ${movie.rating}
        </p>


        <p>
            This is a demo movie card
            for the Netflix frontend project.
        </p>


        <button
            class="play-button"
            onclick='playMovieVideo(${JSON.stringify(movie)})'
        >

            <i
                class="fa-solid fa-play"
            ></i>

            Play Trailer

        </button>

    `;


    modal.style.display =
        "flex";

}


/* =========================================================
                    CLOSE MOVIE MODAL
========================================================= */

function closeMovieModal() {

    document.getElementById(
        "movieModal"
    ).style.display =
        "none";

}


/* =========================================================
                     VIDEO PLAYER
========================================================= */

/*
    YouTube video ID for the
    Stranger Things 5 trailer.

    The video is EMBEDDED in our page.

    It does NOT open a new tab.
*/

const trailerVideoId =
    "ncn84cMWgRA";


/*
    Play Stranger Things trailer
    inside our website.
*/

function playTrailer() {

    const videoModal =
        document.getElementById(
            "videoModal"
        );


    const movieVideo =
        document.getElementById(
            "movieVideo"
        );


    const videoTitle =
        document.getElementById(
            "videoTitle"
        );


    const videoDescription =
        document.getElementById(
            "videoDescription"
        );


    /*
        Set video
    */

    movieVideo.src =
        `https://www.youtube.com/embed/${trailerVideoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;


    /*
        Set information
    */

    videoTitle.textContent =
        "Stranger Things";


    videoDescription.textContent =
        "Stranger Things 5 Official Trailer";


    /*
        Show modal
    */

    videoModal.classList.add(
        "show"
    );

}


/* =========================================================
                  PLAY MOVIE VIDEO
========================================================= */

function playMovieVideo(movie) {

    /*
        First close the movie
        information modal.
    */

    closeMovieModal();


    const videoModal =
        document.getElementById(
            "videoModal"
        );


    const movieVideo =
        document.getElementById(
            "movieVideo"
        );


    const videoTitle =
        document.getElementById(
            "videoTitle"
        );


    const videoDescription =
        document.getElementById(
            "videoDescription"
        );


    /*
        For now the demo uses
        the Stranger Things trailer.

        Later you can give each
        movie its own YouTube ID.
    */

    movieVideo.src =
        `https://www.youtube.com/embed/${trailerVideoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;


    /*
        Show selected movie title.
    */

    videoTitle.textContent =
        movie.title;


    videoDescription.textContent =
        `${movie.language} • ${movie.year} • ⭐ ${movie.rating}`;


    /*
        Open video player.
    */

    videoModal.classList.add(
        "show"
    );

}


/* =========================================================
                     CLOSE VIDEO
========================================================= */

function closeVideo() {

    const videoModal =
        document.getElementById(
            "videoModal"
        );


    const movieVideo =
        document.getElementById(
            "movieVideo"
        );


    /*
        Emptying iframe src
        completely stops playback.
    */

    movieVideo.src = "";


    videoModal.classList.remove(
        "show"
    );

}


/* =========================================================
                    HERO INFORMATION
========================================================= */

function showInfo() {

    document.getElementById(
        "infoModal"
    ).style.display =
        "flex";

}


function closeInfo() {

    document.getElementById(
        "infoModal"
    ).style.display =
        "none";

}


/* =========================================================
                     HERO VIDEO SOUND
========================================================= */

let muted = true;


function toggleSound() {

    const iframe =
        document.getElementById(
            "heroVideo"
        );


    const button =
        document.getElementById(
            "soundButton"
        );


    if (muted) {

        /*
            Unmute hero video
        */

        iframe.src =
            `https://www.youtube.com/embed/${trailerVideoId}?autoplay=1&mute=0&loop=1&playlist=${trailerVideoId}&controls=0&rel=0&modestbranding=1&playsinline=1`;


        button.innerHTML = `
            <i
                class="fa-solid fa-volume-high"
            ></i>
        `;


        muted = false;

    }

    else {

        /*
            Mute hero video
        */

        iframe.src =
            `https://www.youtube.com/embed/${trailerVideoId}?autoplay=1&mute=1&loop=1&playlist=${trailerVideoId}&controls=0&rel=0&modestbranding=1&playsinline=1`;


        button.innerHTML = `
            <i
                class="fa-solid fa-volume-xmark"
            ></i>
        `;


        muted = true;

    }

}


/* =========================================================
                    ROW HORIZONTAL SCROLL
========================================================= */

function scrollRow(rowId) {

    const row =
        document.getElementById(
            rowId
        );


    if (!row) {

        return;

    }


    row.scrollBy({

        left: 650,

        behavior: "smooth"

    });

}


/* =========================================================
                      NAVBAR SCROLL
========================================================= */

window.addEventListener(
    "scroll",
    function () {

        const navbar =
            document.getElementById(
                "navbar"
            );


        if (
            window.scrollY > 50
        ) {

            navbar.classList.add(
                "scrolled"
            );

        }

        else {

            navbar.classList.remove(
                "scrolled"
            );

        }

    }
);


/* =========================================================
                    CLOSE MODALS
========================================================= */

window.addEventListener(
    "click",
    function (event) {

        const movieModal =
            document.getElementById(
                "movieModal"
            );


        const infoModal =
            document.getElementById(
                "infoModal"
            );


        const videoModal =
            document.getElementById(
                "videoModal"
            );


        /*
            Movie details modal
        */

        if (
            event.target ===
            movieModal
        ) {

            closeMovieModal();

        }


        /*
            Information modal
        */

        if (
            event.target ===
            infoModal
        ) {

            closeInfo();

        }


        /*
            Video modal
        */

        if (
            event.target ===
            videoModal
        ) {

            closeVideo();

        }

    }
);


/* =========================================================
                     ESCAPE KEY
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape"
        ) {

            closeSearch();

            closeMovieModal();

            closeInfo();

            closeVideo();

        }

    }
);


/* =========================================================
                    START WEBSITE
========================================================= */

loadWebsite();