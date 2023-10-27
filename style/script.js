fetch("https://youtube.googleapis.com/youtube/v3/search?part=snippet&channelId=UCQU4TNNY7GjsbMtsK4v6haA&maxResults=1&order=viewCount&key=AIzaSyDmR4Hv7QwgBjUh0zLX7OkWcayjGHeL2Og")
.then((result)=>{
    return result.json()
}).then((data)=>{
    console.log(data)
    let videos = data.items
    let videoContainer = document.querySelector(".youtube-container")
    for(video of videos){
        videoContainer.innerHTML += `
            <img src=${video.snippet.thumbnails.high.url}>
        `
    }
})

window.addEventListener('load', startSlideshow);

function startSlideshow() {
    showSlide(0); // Show the first slide
}

function showSlide(index) {
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none"; // Hide all slides
        dots[i].classList.remove("active"); // Remove the "active" class from all dots
    }
    
    slides[index].style.display = "block"; // Show the current slide
    dots[index].classList.add("active"); // Add the "active" class to the current dot
    
    // Increment the slide index and loop back to the first slide if necessary
    index++;
    if (index >= slides.length) {
        index = 0;
    }
    
    // Use setTimeout to change slides automatically
    setTimeout(() => {
        showSlide(index);
    }, 2000); // Change image every 2 seconds
}

 const buttons = document.querySelectorAll('.button');
 const slideshowContainer = document.querySelector('.slideshow-container');

 function setButtonOpaque() {
    buttons.forEach(button => {
        button.style.opacity = 0.7;
    });
 }

 function resetButtonOpacity() {
    setButtonsOpaque();
 }

 setButtonsOpaque();

 slideshowContainer.addEventListener('transitionstart', resetButtonOpacity);