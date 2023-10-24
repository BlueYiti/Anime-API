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