//input field trigger on chicking magnifier logo

let search_logo_btn = document.getElementById("search_logo-btn");
let search_input = document.getElementById("search_input");

search_logo_btn.addEventListener("click", function () {
    search_input.focus();
});





//for scoll button at right of each card conatainer
function scrollCards(Card_Id) {
    const container = document.getElementById(Card_Id);
    container.scrollBy({ left: 340, behavior: "smooth" }); // scroll by card width
}
//this function will format time in mm:ss format and return time duration
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    // pad with leading zeros if needed
    const minStr = String(minutes).padStart(2, '0');
    const secStr = String(secs).padStart(2, '0');

    return `${minStr}:${secStr}`;
}




// {/* <img id="play" src="./media/play.svg" alt="Play Button" width="60"> */ }.


//replay button functionality
document.querySelector(".replay").addEventListener('click', e => {
    currentSong.currentTime = 0;
})


//play pause button functionality
function change_btn() {
    let play_pause = document.getElementById("play_pause");
    if (play_pause.src = "./media/play.svg" && currentSong.paused) {
        currentSong.play();
        play_pause.src = "./media/pause.svg";
    }
    else {
        currentSong.pause();
        play_pause.src = "./media/play.svg";
    }
}


//global variable so that every song play one at a time
let currentSong = new Audio();

//current song card elements
let currentSongCard;

async function getAllSongs() {
    let a = await fetch("http://127.0.0.1:3000/songs/");
    songs_text = await a.text();
    console.log(songs_text)
    let div = document.createElement("div");
    div.innerHTML = songs_text;
    let songs = []
    let as = []
    as = div.getElementsByTagName("a");
    console.log(as)
    for (let i = 0; i < as.length; i++) {
        if (as[i].href.includes(".mp3")) {
            songs.push(as[i].href.split("/songs/")[1]);
        }
    }

    // console.log(songs)
    return songs;
}



//plays music-function
function playMusic(track, pause = false) {
    currentSong.src = "/songs/" + track;
    if (!pause) {
        currentSong.play();
        play_pause.src = "./media/pause.svg";
        // currentSongCard.querySelector(".play").classList.toggle("play-show");
        
    }
    document.querySelector(".songname").innerHTML = track.replaceAll("%20", " ").replace(".mp3", "");
}

//fetch all songs from server and display in card
async function getSong() {
    let songs = await getAllSongs()
    playMusic(songs[0], true);
    console.log(songs)

    // Create a list of songs in the card
    let songList = document.querySelector(".cards");
    // console.log(songList);
    let html = "";
    for (let song of songs) {

        song = song.replaceAll("%20", " ")
        console.log(song);
        songListArray =
        {
            title: song.split("-")[0], artist: song.replaceAll(".mp3", "").split("-")[1], img: "songs/" + song.split("-")[0] + ".jpeg"
        }
        console.log(songListArray);
        // .replaceAll(".mp3", "")
        // console.log(songname);
        // console.log()
        // song = decodeURIComponent(song);
        html += `
            <div class="card">
                <div class="box">
                    <img src="${songListArray.img}" alt="${songListArray.title}">
                    <div class="play-icon">
                    <button><img class="play" src="./media/play-button.svg" alt="play"></button>
                    </div>
                    <h4 style="display:none;">${song}</h4>
                    <h5>${songListArray.title}</h5>
                    <p>${songListArray.artist}</p>
                </div>
            </div>`

    }
    songList.innerHTML = html;

    //Attach event listeners to play songs
    Array.from(document.querySelector(".music_card").getElementsByClassName("card")).forEach(e => {
        e.addEventListener('click', element => {
            // if (currentSongCard) {  
            //     currentSongCard.querySelector(".play").classList.remove("play-show");
            // }
            // currentSongCard = e;
            // currentSongCard.querySelector(".play").classList.add("play-show");  

            console.log(e.querySelector("h4").innerHTML);
            playMusic(e.querySelector("h4").innerHTML);

        });
    });
    //attatch event listener to play pause button
    play_pause.addEventListener('click', change_btn);


    currentSong.addEventListener('timeupdate', function () {
        // console.log(`${currentSong.currentTime}` / `${currentSong.duration}`);
        document.querySelector(".songTime").innerHTML = formatTime(currentSong.currentTime) + " / " + formatTime(currentSong.duration);
        document.querySelector(".pointer").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
        if (currentSong.ended) {
            document.querySelector(".pointer").style.left = "0%";
            document.getElementById("play_pause").src = "./media/play.svg";
        }


    });
    document.querySelector(".seekbar").addEventListener('click', e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".pointer").style.left = percent + "%";
        currentSong.currentTime = (percent / 100) * currentSong.duration;
    });


    //adding a hamburger menu functionality

    const hamburger = document.querySelector(".hamburger");
    const leftAside = document.querySelector(".main-left-aside");
    const rightAside = document.querySelector(".main-right-aside");

    hamburger.addEventListener("click", () => {
        leftAside.classList.toggle("active");   // toggle sidebar
        hamburger.classList.toggle("active");   // toggle icon

        if (leftAside.classList.contains("active")) {
            rightAside.style.filter = "blur(2px)";
        } else {
            rightAside.style.filter = "blur(0)";
        }
    });


}




getSong();

