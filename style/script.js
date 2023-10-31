/* THIS SECTION IS FOR THE LANDING PAGE */
const animeCards = document.querySelector(".anime-cards");
const loader = document.querySelector('.top-box');

function displayTop(){
    if (animeCards === null) {
        console.error('No div with class "anime-cards" found.');
        return; // Exit the function if "anime-cards" is not found
    }

    fetch('https://api.jikan.moe/v4/top/anime')
    .then(response => {
        return response.json();
    })
    .then(data => {
        console.log(data);
        let count = 0;
        data.data.forEach(el => {
            if(count < 10) {
                const animeTopBox = document.createElement('div');
                animeTopBox.setAttribute("id", "top-box")
                const truncatedSynopsis = truncateText(el.synopsis, 210);
                animeCards.innerHTML += `
                    <div class="top-box">
                        <img src="${el.images.jpg.image_url}">
                        <div class="top-container">
                            <h2>${el.title}</h2>
                            <p>${truncatedSynopsis}</p>
                            <button class="show-anime" data-anime-id="${el.mal_id}">Show Anime</button>
                        </div>
                    </div>
                `
                animeCards.appendChild(animeTopBox);
                count++;
            }
        });
        // Add click event listeners to the "Show Anime" buttons
        const showAnimeButtons = document.querySelectorAll('.show-anime');
        showAnimeButtons.forEach(button => {
            button.addEventListener('click', (event) => {
                const malId = event.target.getAttribute('data-anime-id');
                // Construct the URL with the mal_id as a query parameter
                const animeUrl = `anime.html?mal_id=${malId}`;
                // Redirect to the anime.html page
                window.location.href = animeUrl;
            });
        });
    })
}

//truncate function
function truncateText(text, maxLength) {
    if (text.length > maxLength) {
      return text.slice(0, maxLength) + "...";
    }
    return text;
  }

/* THIS SECTION IS FOR THE IMAGE CAROUSEL */

window.addEventListener("load", () => {
    var currentURL = window.location.href;
    
    // Check if the URL contains "index.html"
    if (currentURL.indexOf("index.html") !== -1) {
        autoSlide();
    } else {
      return false;
    }
})
 
 function autoSlide() {
    setInterval(() => {
       slide(getItemActiveIndex() + 1);
    }, 3000); // slide speed = 3s
 }

function slide(toIndex) {
    const itemsArray = Array.from(document.querySelectorAll(".carousel_item"));
    const itemActive = document.querySelector(".carousel_item__active");

    if (itemsArray.length === 0) {
        console.error('No div with class "carousel_item" found.');
        return; // Exit the function if no carousel items are found
    }

    if (itemActive === null) {
        console.error('No div with class "carousel_item__active" found.');
        return; // Exit the function if "carousel_item__active" is not found
    }

    // check if toIndex exceeds the number of carousel items
    if (toIndex >= itemsArray.length) {
        toIndex = 0;
    }

    const newItemActive = itemsArray[toIndex];

    // start transition
    newItemActive.classList.add("carousel_item__pos_next");
    setTimeout(() => {
        newItemActive.classList.add("carousel_item__next");
        itemActive.classList.add("carousel_item__next");
    }, 20);

    // remove all transition class and switch active class
    newItemActive.addEventListener("transitionend", () => {
        itemActive.className = "carousel_item";
        newItemActive.className = "carousel_item carousel_item__active";
    }, {
        once: true
    });
}

 
 function getItemActiveIndex() {
    const itemsArray = Array.from(document.querySelectorAll(".carousel_item"));
    const itemActive = document.querySelector(".carousel_item__active");
    const itemActiveIndex = itemsArray.indexOf(itemActive);
    return itemActiveIndex;
 }

 /* THIS SECTION IS FOR THE SEARCH PAGE */
 function validateAndSearch() {
    var input = document.getElementById("srch");
    var errorOverlay = document.getElementById("error-overlay");

    if (input.value.trim() === "") {
        errorOverlay.style.display = "block"; // Show the error overlay
    } else {
        errorOverlay.style.display = "none"; // Hide the error overlay
        redirectToSearchPage();
    }
}

function hideError() {
    var errorOverlay = document.getElementById("error-overlay");
    errorOverlay.style.display = "none"; // Hide the error overlay
}

function redirectToSearchPage() {
    // Get the animeName from the input field
    const animeName = document.getElementById('srch').value;
    
    // Redirect to search.html with the query parameter
    window.location.href = `search.html?animeName=${animeName}`;
    
    getAnimeData();
}

function getAnimeData() {
    // Retrieve the animeName from the URL query parameter
    const urlParams = new URLSearchParams(window.location.search);
    const animeName = urlParams.get('animeName');

    fetch(`https://api.jikan.moe/v4/anime?q=${animeName}`)
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json(); // Parse the response body as JSON
    })
    .then(data => {
        console.log(data);
        data.data.forEach(item => {
            const anime = item;
            const imageUrl = item.images;
            const animeDataDiv = document.createElement('div');
            animeDataDiv.setAttribute("id", "anime-card")
            animeDataDiv.innerHTML = `
                    <a class="show-anime" data-anime-id="${item.mal_id}" target="_blank"><img src ="${imageUrl.jpg.image_url}"></a>
                    <h2>${anime.title}</h2><br>
                    <p>${anime.synopsis}</p>
                `;
            document.getElementById('anime-data').appendChild(animeDataDiv);
        })
        
        // Add click event listeners to the "Show Anime" buttons
        const showAnimeLinks = document.querySelectorAll('.show-anime');
        showAnimeLinks.forEach(link => {
            link.addEventListener('click', (event) => {
                event.preventDefault(); // Prevent the default link behavior
                const malId = link.getAttribute('data-anime-id');
                // Construct the URL with the mal_id as a query parameter
                const animeUrl = `anime.html?mal_id=${malId}`;
                // Redirect to the anime.html page
                window.location.href = animeUrl;
            });
        });
    });
}

function isSearchPage() {
    // Get the current URL
    var currentUrl = window.location.href;
  
    // Check if the URL contains "search.html"
    return currentUrl.includes("search.html");
}

if (isSearchPage()) {
    getAnimeData();
  } else {
    console.log("You are not on the search.html page.");
}

/* THIS SECTION IS FOR ANIME.HTML */

function isInAnimeHTML() {
    // Get the current URL
    var currentURL = window.location.href;
    
    // Check if the URL contains "anime.html"
    if (currentURL.indexOf("anime.html") !== -1) {
      displayAnime();
    } else {
      return false;
    }
}

function getMalIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const malId = urlParams.get('mal_id');

    if (malId) {
        // Do something with the malId, e.g., use it to fetch and display anime details.
        console.log("mal_id:", malId);
        return malId;
    } else {
        // Handle the case when mal_id is not provided in the URL.
        console.log("mal_id not found in the URL.");
    }
}

function displayAnime(){
    const animeId = getMalIdFromURL(); // Replace with the desired anime ID

    const animeContainer = document.querySelector(".container-anime");
    
    fetch(`https://api.jikan.moe/v4/anime/${animeId}/full`)
    .then(response => {
        if (!response.ok) {
            throw new Error(`Network response was not ok: ${response.status}`);
        }
        return response.json(); // Parse the response body as JSON
    })
    .then(data => {
        console.log(data);
        // Use template literals to create dynamic HTML content
        const dynamicHtml = `
        <div class="title-anime">
            <h2>${data.data.title}</h2>
        </div>
        <div class="anime-details">
            <img src="${data.data.images.jpg.large_image_url}">
            <div class="anime-info">
                <div class="anime-score">
                    <h2>SCORE: ${data.data.score} </h2>
                    <p>${data.data.scored_by} users</p>
                    <h3>Synopsis: </h3>
                    <p>${data.data.synopsis}</p>
                    <h3>Episodes: ${data.data.episodes}</h3>
                    <p>
                        Type: ${data.data.type}<br>
                        Status: ${data.data.status}<br>
                        Episodes: ${data.data.episodes}<br>
                        Status: ${data.data.status}<br>
                        Aired from ${data.data.aired.string}<br>
                        Status: 

                    </p>
                </div>
            </div>    
        </div>
        <div class="trailer">
            <iframe src="${data.data.trailer.embed_url}">
        </div>
        `;
        // Update the HTML content within the container-anime
        animeContainer.innerHTML = dynamicHtml;
    })
    .catch(error => {
        // Handle any errors that occurred during the fetch
        console.error('Fetch error:', error);
    });
}


/* THIS SECTION IS FOR EXECUTING FUNCTIONS */

const apiUrl = "https://kitsu.io/api/edge/manga";

// Use the fetch function to make a GET request to the API
const animeManga = document.querySelector(".container-manga");
fetch(apiUrl)
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then(data => {
    // Handle the JSON response data here
    console.log(data);
    let count = 0;
    data.data.forEach(el => {
        if(count < 10) {
            const animeTopBox = document.createElement('div');
            animeTopBox.setAttribute("id", "top-box")
            animeManga.innerHTML += `
                    <div class="manga-content">
                        <h3>${el.attributes.canonicalTitle}</h3>
                        <p>Chapter Count: ${el.attributes.chapterCount}</p><br>
                    </div>
            `
            animeManga.appendChild(animeTopBox);
            count++;
        }
    });
  })
  .catch(error => {
    // Handle any errors that occurred during the fetch
    console.error('Error:', error);
  });





/* THIS SECTION IS FOR EXECUTING FUNCTIONS */
displayTop();
isInAnimeHTML()