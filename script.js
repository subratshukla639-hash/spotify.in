
let currentsongs = new Audio();
let songs;
function formatTime(seconds) {
    if (isNaN(seconds)) return "00:00";

    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

async function getsongs() {
    let a = await fetch("/Songs/")
    let response = await a.text();
    console.log(response)

    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementsByTagName("a")
    let songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            // songs.push(element.href.split("/Songs/")[1]);
            songs.push(
                decodeURIComponent(element.href.split("/Songs/")[1])
            );



        }
    }

    return songs

}
const playmusic = (track) => {
    //  let audio = new Audio("/songs/" + track)
    console.log(track)
    currentsongs.src = "/Songs/" + track
    currentsongs.play();
    play.src = "pause.svg"

    let songinfo = document.querySelector(".songinfo").innerHTML = track;
    let songtime = document.querySelector(".songtime").innerHTML = "00:00/00:00";

}

async function main() {
    // Get the list of all songs
    let songs = await getsongs()
    console.log(songs)
    // Show all the songs in PLayList
    let songUL = document.querySelector(".songList").getElementsByTagName("ul")[0]
    for (const song of songs) {
        songUL.innerHTML += `
    <li data-song="${song}">
        <img class="invert" src="img/music.svg" alt="">

        <div class="info invert">
            <div class="invert">
                ${song
                .replaceAll("%20", " ")
                .replaceAll("%5C", "")
                .replaceAll("_", " ")
                .replaceAll(".mp3", "")
                .replaceAll("undefined", " ")
            }
            </div>

            <div class="invert">Subrat</div>
        </div>

        <div class="playNow invert">
            <span class="invert">Play Now</span>
            <img src="img/Playnow.svg" alt="">
        </div>

    </li>`;
    }

    // Attach an event listener to each song

    Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.querySelector(".info").firstElementChild.innerHTML)
            console.log(e.dataset.song)
            playmusic(e.dataset.song)


        })


    });

    // Attach event listener for play , next , previous
    play.addEventListener("click", () => {
        if (currentsongs.paused) {
            currentsongs.play();
            play.src = "img/pause.svg"
        }
        else {
            currentsongs.pause();
            play.src = "img/play.svg"
        }

    })

    // Listen for timeupdate listener

    currentsongs.addEventListener("timeupdate", () => {
        //   console.log(currentsongs.currentTime , currentsongs.duration);
        document.querySelector(".songtime").innerHTML = `${formatTime(currentsongs.currentTime)}  / ${formatTime(currentsongs.duration)}`
        document.querySelector(".circle").style.left = (currentsongs.currentTime / currentsongs.duration) * 100 + "%";

    })
    document.querySelector(".seekbaar").addEventListener("click", e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";

        currentsongs.currentTime = ((currentsongs.duration) * percent) / 100
    });

    // Add an event listner for hamburger

    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0";

    })
    // Add an event listner for close button
    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-120%";
    })

    // Add an event listener for previous button
    previous.addEventListener("click", () => {
        currentsongs.pause();
        console.log("clicked previous")
        console.log(currentsongs)
        let currentTrack = decodeURIComponent(currentsongs.src.split("/").pop());

        let index = songs.indexOf(currentTrack);

        if (index > 0) {
            playmusic(songs[index - 1]);
        }



    })

    // Add an event listener for next button
    next.addEventListener("click", () => {
        currentsongs.pause();
        console.log("clicked next")
        console.log(currentsongs)
        let currentTrack = decodeURIComponent(currentsongs.src.split("/").pop());

        let index = songs.indexOf(currentTrack);

        if ((index + 1) < songs.length) {
            playmusic(songs[index + 1]);
        }

    })
    // Add an even listener on a volume button
    document.querySelector(".range input").addEventListener("input", (e) => {
        currentsongs.volume = parseInt(e.target.value) / 100;

    })

    // Add an event listener to mute the song

    document.querySelector(".volume > img").addEventListener("click", (e) => {
        console.log(e.target)
        if (e.target.src.includes("volume.svg")) {
            e.target.src = e.target.src.replace("volume.svg", "mute.svg")
            currentsongs.volume = 0;
            document.querySelector(".range input").value = 0;

        }
        else {
            e.target.src = e.target.src.replace("mute.svg", "volume.svg")
            currentsongs.volume = .10;
            document.querySelector(".range input").value = .10;
        }
    })



}



main()