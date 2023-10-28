fetch('https://api.jikan.moe/v4/top/anime')
    .then(response => {
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json(); // Parse the response body as JSON
    })
    .then(data => {
    console.log(data);
    })
    .then(data => {
        data.data.forEach(item => {
            const anime = item;
            const imageUrl = item.images;
            const animeDataDiv = document.createElement('div');
            animeDataDiv.setAttribute("id", "anime-card")
            animeDataDiv.innerHTML = `
                    <a href="anime.html" target="_blank"><img src ="${imageUrl.jpg.image_url}"></a>
                    <h2>${anime.title}</h2>
                `;
            document.getElementById('anime-data').appendChild(animeDataDiv);
        })
    })
    .catch(error => {
    console.error('There was a problem with the fetch operation:', error);
    });


const API_URL = 'https://api.jikan.moe/v4';
function getAnimeData() {
    const animeName = document.getElementById('srch').value;
    fetch(`${API_URL}/anime?q=${animeName}`)
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json(); // Parse the response body as JSON
    })
    .then(data => {
        data.data.forEach(item => {
            const anime = item;
            const imageUrl = item.images;
            const animeDataDiv = document.createElement('div');
            animeDataDiv.setAttribute("id", "anime-card")
            animeDataDiv.innerHTML = `
                    <a href="anime.html" target="_blank"><img src ="${imageUrl.jpg.image_url}"></a>
                    <h2>${anime.title}</h2><br>
                    <p>${anime.synopsis}</p>
                `;
            document.getElementById('anime-data').appendChild(animeDataDiv);
        })
    });
}

function reloadPage(){

}

window.addEventListener("load", () => {
    autoSlide();
 })
 
 function autoSlide() {
    setInterval(() => {
       slide(getItemActiveIndex() + 1);
    }, 3000); // slide speed = 3s
 }
 
 function slide(toIndex) {
    const itemsArray = Array.from(document.querySelectorAll(".carousel_item"));
    const itemActive = document.querySelector(".carousel_item__active");
 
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