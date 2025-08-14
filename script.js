const pageOptions = [
    { title: "Library", icon: "bi bi-list-ul" },
    { title: "Discover", icon: "bi bi-search" },
    { title: "Radio", icon: "bi bi-broadcast" }
]

const songsOptions = [
    {
        id: 0,
        name: "Hani Benim Gençliğim",
        artist: "Ahmet Kaya",
        time: "4:12",
        play: true,
        like: false
    },
    {
        id: 1,
        name: "Fairytale",
        artist: "Alexander Rybak",
        time: "3:14",
        play: false,
        like: false
    },
    {
        id: 2,
        name: "Алая KAVKAZ",
        artist: "Jaman T",
        time: "2.01",
        play: false,
        like: true
    }
]

let pages = document.querySelector('.pages');
let songs = document.querySelector('.songs');

pageOptions.map((option, idx) => {
    // Create a new page element
    let page = document.createElement("h5")
    page.classList.add("page")

    // Set the first page as active
    if (idx === 0) page.classList.add("activePage")

    // Add click event to change active page
    page.addEventListener("click", () => {
        let pagee = document.querySelectorAll(".page")
        pagee.forEach(p => p.classList.remove("activePage"))
        page.classList.add("activePage")
    })

    // Set the inner HTML for the page element
    page.innerHTML = `
        <i class="${option.icon}"></i>
        ${option.title}
    `

    // Append the page element to the pages container
    pages.appendChild(page)
})

songsOptions.map((option, idx) => {
    let song = document.createElement("div")
    song.classList.add("song")

    let songName = document.createElement("div")
    songName.className = "songName"

    let favicon = document.createElement("div")
    favicon.className = "favicon"

    let play = document.createElement("i")
    play.className = "bi bi-play"

    let pause = document.createElement("div")
    pause.className = "pause"
    pause.innerHTML = `<div class="child"></div><div class="child"></div>`;

    let classH4 = document.createElement("div")
    classH4.className = "h4"
    classH4.innerHTML = `
        <h4 class="${option.play ? "text-red-400" : ""}">${option.name}</h4>
        <span>${option.artist}</span>
    `
    let songElement = document.createElement("div")
    songElement.className = "songElements"

    let songTime = document.createElement("span")
    songTime.innerHTML = option.time

    let like = document.createElement("i")
    like.className = `heart bi bi-heart${option.like ? "-fill" : ""}`

    like.addEventListener("click", (e) => {
        e.stopPropagation()
        option.like = !option.like
        like.className = `bi bi-heart${option.like ? "-fill" : ""}`
    })


    songElement.appendChild(songTime)
    songElement.appendChild(like)

    // songName
    songName.appendChild(favicon)
    songName.appendChild(classH4)
    if (option.play) {
        favicon.appendChild(pause)
    } else {
        favicon.appendChild(play)
    }
    song.appendChild(songName)
    song.appendChild(songElement)

    songs.appendChild(song)
})

let song = document.querySelectorAll(".song")

song.forEach((songEl, idx) => {
    songEl.addEventListener("click", () => {
        if (songsOptions[idx].play) {
            songsOptions[idx].play = false;
        } else {
            songsOptions.forEach(option => option.play = false);
            songsOptions[idx].play = true;
            handlePlayPause()
        }
        song.forEach((el, i) => {
            let favicon = el.querySelector(".favicon");
            favicon.innerHTML = "";
            if (songsOptions[i].play) {
                let pause = document.createElement("div");
                pause.className = "pause";
                pause.innerHTML = `<div class="child"></div><div class="child"></div>`;
                favicon.appendChild(pause);
            } else {
                let play = document.createElement("i");
                play.className = "bi bi-play";
                favicon.appendChild(play);
            }
            // H4 classini yangilash
            let h4 = el.querySelector(".h4 h4");
            if (songsOptions[i].play) {
                h4.classList.add("text-red-400");
            } else {
                h4.classList.remove("text-red-400");
            }
        });
    })
})


let songTitle = document.querySelector(".songTitle h4")
let songArtist = document.querySelector(".songTitle span")
let heart = document.querySelector(".elem")
let playPause = document.querySelector(".playPause")

function handlePlayPause() {
    let listHeart = document.querySelectorAll(".heart")
    const currentSongIdx = songsOptions.findIndex(option => option.play === true)
    const currentSong = songsOptions[currentSongIdx]

    songTitle.innerHTML = currentSong.name
    songArtist.innerHTML = currentSong.artist
    heart.className = `elem bi bi-heart${currentSong.like ? "-fill" : ""}`
    heart.onclick = () => {
        currentSong.like = !currentSong.like
        listHeart[currentSongIdx].className = `heart bi bi-heart${currentSong.like ? "-fill" : ""}`
        heart.className = `elem bi bi-heart${currentSong.like ? "-fill" : ""}`
    }


    playPause.addEventListener("click", () => {
        let currentSongIdx = songsOptions.findIndex(s => s.play);

        // Agar hech qaysi qo'shiq tanlanmagan bo'lsa, hech narsa qilmaymiz
        if (currentSongIdx === -1) return;

        let currentSong = songsOptions[currentSongIdx];
        const favicon = document.querySelectorAll(".favicon")[currentSongIdx];

        // Play/Pause holatini almashtirish
        currentSong.play = !currentSong.play;

        // Faviconni yangilash
        favicon.innerHTML = currentSong.play
            ? `<div class="pause"><div class="child"></div><div class="child"></div></div>`
            : `<i class="bi bi-play"></i>`;

        // Pastdagi tugmani yangilash
        playPause.innerHTML = currentSong.play
            ? `<div class="pause"><div class="child"></div><div class="child"></div></div>`
            : `<i class="bi bi-play"></i>`;
    });




    playPause.innerHTML = currentSong.play
        ? `<div class="pause"><div class="child"></div><div class="child"></div></div>`
        : `<i class="bi bi-play"></i>`
}

handlePlayPause()