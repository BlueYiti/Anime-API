document.addEventListener("DOMContentLoaded", function () {
    const apiUrl = `https://api.jikan.moe/v4/anime/52034`;

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Network response was not ok: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            console.log(data)
            if (data) {
                const animeDetails = document.getElementById("anime-details");

                animeDetails.innerHTML = `
                    <h2>${data.data.title}</h2>
                    <p>Synopsis: ${data.data.synopsis}</p>
                    <p>Episodes: ${data.data.episodes}</p>
                    <p>Type: ${data.data.type}</p>
                    <p>Type: ${data.data.status}</p>
                    <!-- Add more details as needed -->
                `;
            } else {
                console.error("Anime data not found.");
            }
        })
        .catch(error => {
            console.error("Error fetching data:", error);
        });
});


/* THIS SECTIONS IS FOR THE BUTTONS */

function openNewTab(targetPath) {
    return new Promise((resolve, reject) => {
        const newTab = window.open(targetPath, '_blank');
        if (newTab) {
            resolve(newTab);
        } else {
            reject(new Error('Failed to open a new tab'));
        }
    });
}

function handleButtonClick(target) {
    target.addEventListener('click', function () {
        const targetPath = target.id + '.html';

        openNewTab(targetPath)
            .then((newTab) => {
                console.log('New tab opened successfully:', newTab);
                // You can add additional handling for a successful new tab opening here
            })
            .catch((error) => {
                console.error('An error occurred while opening a new tab:', error);
                // You can add custom error handling here, e.g., displaying an error message to the user
            });
    });
}

handleButtonClick(document.getElementById('info'));
handleButtonClick(document.getElementById('manga'));
handleButtonClick(document.getElementById('series'));
