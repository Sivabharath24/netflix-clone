// --- Movie Database ---
const movieDatabase = {
    // Hero
    "The Batman": {
        synopsis: "When the Riddler, a sadistic serial killer, begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption and question his family's involvement.",
        cast: "Robert Pattinson, Zoë Kravitz, Paul Dano",
        crew: "Director: Matt Reeves",
        match: "98% Match", rating: "U/A 16+", duration: "2h 56m", tags: "Dark • Action • Detective",
        img: "assets/images/hero/the-batman.jpg",
        video: "assets/videos/the-batman.mp4"
    },
    // Hollywood
    "Interstellar": { synopsis: "A team of explorers travel through a wormhole...", cast: "Matthew McConaughey", crew: "Director: Christopher Nolan", match: "97% Match", rating: "U/A 13+", duration: "2h 49m", tags: "Sci-Fi • Epic", img: "assets/images/posters/hollywood/interstellar.jpg", video: "assets/videos/interstellar.mp4" },
    "Dune Part 1": { synopsis: "Paul Atreides must travel to the most dangerous planet...", cast: "Timothée Chalamet", crew: "Director: Denis Villeneuve", match: "95% Match", rating: "U/A 13+", duration: "2h 35m", tags: "Sci-Fi • Epic", img: "assets/images/posters/hollywood/dune.jpg", video: "assets/videos/dune-part-1.mp4" },
    "Taxi Driver": { synopsis: "A mentally unstable veteran works as a nighttime taxi driver...", cast: "Robert De Niro", crew: "Director: Martin Scorsese", match: "89% Match", rating: "A", duration: "1h 54m", tags: "Classic • Gritty", img: "assets/images/posters/hollywood/taxi-driver.jpg", video: "assets/videos/taxi-driver.mp4" },
    "Kill Bill 1": { synopsis: "After awakening from a four-year coma, a former assassin...", cast: "Uma Thurman", crew: "Director: Quentin Tarantino", match: "92% Match", rating: "A", duration: "1h 51m", tags: "Action • Violent", img: "assets/images/posters/hollywood/kill-bill.jpg", video: "assets/videos/kill-bill-1.mp4" },
    "Fight Club": { synopsis: "An insomniac office worker and a devil-may-care soap maker...", cast: "Brad Pitt", crew: "Director: David Fincher", match: "96% Match", rating: "A", duration: "2h 19m", tags: "Cult Classic", img: "assets/images/posters/hollywood/fight-club.jpeg", video: "assets/videos/fight-club.mp4" },
    "The Good The Bad The Ugly": { synopsis: "A bounty hunting scam joins two men in an uneasy alliance...", cast: "Clint Eastwood", crew: "Director: Sergio Leone", match: "88% Match", rating: "A", duration: "2h 58m", tags: "Western • Epic", img: "assets/images/posters/hollywood/the-good-the-bad-the-ugly.jpg", video: "assets/videos/the-good-the-bad-the-ugly.mp4" },
    "Oldboy": { synopsis: "After being kidnapped and imprisoned for fifteen years...", cast: "Choi Min-sik", crew: "Director: Park Chan-wook", match: "91% Match", rating: "A", duration: "2h", tags: "Thriller • Dark", img: "assets/images/posters/hollywood/oldboy.jpg", video: "assets/videos/oldboy.mp4" },
    "La La Land": { synopsis: "While navigating their careers in Los Angeles, a pianist and an actress fall in love...", cast: "Ryan Gosling", crew: "Director: Damien Chazelle", match: "94% Match", rating: "U/A 13+", duration: "2h 8m", tags: "Musical • Romance", img: "assets/images/posters/hollywood/la-la-land.jpg", video: "assets/videos/la-la-land.mp4" },
    "Spiderman BND": { synopsis: "Spider-Man swings into a brand new day of action...", cast: "Tom Holland", crew: "Director: Jon Watts", match: "99% Match", rating: "U/A 13+", duration: "2h 28m", tags: "Action • Superhero", img: "assets/images/posters/hollywood/spiderman-bnd.jpg", video: "assets/videos/spiderman-bnd.mp4" },
    // Tamil
    "96": { synopsis: "Two high school sweethearts meet at a reunion...", cast: "Vijay Sethupathi, Trisha", crew: "Director: C. Prem Kumar", match: "93% Match", rating: "U", duration: "2h 38m", tags: "Romance • Nostalgic", img: "assets/images/posters/tamil/96.jpg", video: "assets/videos/96.mp4" },
    "Vikram": { synopsis: "A special agent investigates a series of murders...", cast: "Kamal Haasan", crew: "Director: Lokesh Kanagaraj", match: "98% Match", rating: "U/A 16+", duration: "2h 55m", tags: "Action • Thriller", img: "assets/images/posters/tamil/vikram.jpg", video: "assets/videos/vikram.mp4" },
    "13B": { synopsis: "A man experiences supernatural occurrences at his newly purchased apartment...", cast: "Madhavan", crew: "Director: Vikram K. Kumar", match: "85% Match", rating: "A", duration: "2h 26m", tags: "Horror • Mystery", img: "assets/images/posters/tamil/13b.jpg", video: "assets/videos/13b.mp4" },
    "Thuppakki": { synopsis: "An army captain visits Mumbai to be with his family...", cast: "Vijay", crew: "Director: A.R. Murugadoss", match: "95% Match", rating: "U/A 13+", duration: "2h 45m", tags: "Action • Thriller", img: "assets/images/posters/tamil/thuppakki.jpg", video: "assets/videos/thuppakki.mp4" },
    "Demonte Colony": { synopsis: "Four friends visit a haunted mansion and steal a cursed necklace...", cast: "Arulnithi", crew: "Director: R. Ajay Gnanamuthu", match: "88% Match", rating: "U/A 16+", duration: "1h 56m", tags: "Horror • Thriller", img: "assets/images/posters/tamil/demonte-colony.jpeg", video: "assets/videos/demonte-colony.mp4" },
    "Aavesham": { synopsis: "Three engineering students move into a new neighborhood...", cast: "Fahadh Faasil", crew: "Director: Jithu Madhavan", match: "96% Match", rating: "U/A 16+", duration: "2h 38m", tags: "Comedy • Action", img: "assets/images/posters/tamil/aavesham.jpg", video: "assets/videos/aavesham.mp4" },
    // Series
    "Scam 1992": { synopsis: "Set in 1980s and 90s Bombay, it follows the life of Harshad Mehta...", cast: "Pratik Gandhi", crew: "Director: Hansal Mehta", match: "97% Match", rating: "U/A 16+", duration: "1 Season", tags: "Drama", img: "assets/images/posters/series/scam-1992.png", video: "assets/videos/scam-1992.mp4" },
    "Peaky Blinders": { synopsis: "A gangster family epic set in 1900s England...", cast: "Cillian Murphy", crew: "Creator: Steven Knight", match: "95% Match", rating: "A", duration: "6 Seasons", tags: "Crime • Gritty", img: "assets/images/posters/series/peaky-blinders.jpeg", video: "assets/videos/peaky-blinders.mp4" },
    "Breaking Bad": { synopsis: "A high school chemistry teacher diagnosed with inoperable lung cancer...", cast: "Bryan Cranston", crew: "Creator: Vince Gilligan", match: "99% Match", rating: "A", duration: "5 Seasons", tags: "Crime • Masterpiece", img: "assets/images/posters/series/breaking-bad.jpg", video: "assets/videos/breaking-bad.mp4" },
    "Friends": { synopsis: "Follows the personal and professional lives of six twenty to thirty-something-year-old friends...", cast: "Jennifer Aniston", crew: "Creators: David Crane", match: "94% Match", rating: "U/A 13+", duration: "10 Seasons", tags: "Sitcom • Comedy", img: "assets/images/posters/series/friends.jpg", video: "assets/videos/friends.mp4" },
    "Dexter": { synopsis: "By day, mild-mannered Dexter is a blood-spatter analyst...", cast: "Michael C. Hall", crew: "Developer: James Manos Jr.", match: "91% Match", rating: "A", duration: "8 Seasons", tags: "Crime • Dark", img: "assets/images/posters/series/dexter.jpg", video: "assets/videos/dexter.mp4" }
};

const PROFILE_AVATARS = {
    Siva: "assets/images/avatars/siva.svg",
    Guest: "assets/images/avatars/guest.svg",
    Kids: "assets/images/avatars/kids.svg"
};

// --- State Management (Profile, My List & Likes) ---
const profileGate = document.getElementById('profile-gate');
const mainApp = document.getElementById('main-app');
const activeProfileImg = document.getElementById('active-profile-img');
const myListRow = document.getElementById('mylist-row');
const myListPosters = document.getElementById('mylist-posters');
const profileMenuToggle = document.getElementById('profile-menu-toggle');
const profileDropdown = document.getElementById('profile-dropdown');
const switchProfileBtn = document.getElementById('switch-profile-btn');
const toastEl = document.getElementById('toast');

let toastTimeout;
function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toastEl.classList.add('hidden');
    }, 2500);
}

function getStoredList(key) {
    try {
        return JSON.parse(localStorage.getItem(key) || '[]');
    } catch (e) {
        return [];
    }
}

function selectProfile(name, imgSrc) {
    const resolvedImg = PROFILE_AVATARS[name] || imgSrc;
    localStorage.setItem('activeProfile', name);
    localStorage.setItem('activeProfileImg', resolvedImg);

    activeProfileImg.src = resolvedImg;
    profileGate.classList.add('hidden');
    mainApp.classList.remove('hidden');
    profileDropdown.classList.add('hidden');
    profileMenuToggle.setAttribute('aria-expanded', 'false');

    renderMyList();
}

function openProfileGate() {
    hoverCard.classList.remove('active');
    profileDropdown.classList.add('hidden');
    profileMenuToggle.setAttribute('aria-expanded', 'false');
    mainApp.classList.add('hidden');
    profileGate.classList.remove('hidden');
}

function renderMyList() {
    const listData = getStoredList('myList');

    if (listData.length === 0) {
        myListRow.classList.add('hidden');
        myListPosters.innerHTML = '';
        return;
    }

    myListRow.classList.remove('hidden');
    myListPosters.innerHTML = '';

    listData.forEach(title => {
        const movie = movieDatabase[title];
        if (movie) {
            const div = document.createElement('div');
            div.className = 'poster-item';
            div.setAttribute('data-title', title);
            div.innerHTML = `<img src="${movie.img}" alt="${title}" class="poster">`;
            myListPosters.appendChild(div);
        }
    });

    bindHoverEvents();
    const activeSearch = document.getElementById('search-input');
    if (activeSearch && activeSearch.value.trim()) {
        applySearchFilter(activeSearch.value);
    }
}

function addToMyList(title) {
    if (!title) return;
    let listData = getStoredList('myList');

    if (!listData.includes(title)) {
        listData.push(title);
        localStorage.setItem('myList', JSON.stringify(listData));
        showToast(`${title} added to My List`);
    } else {
        listData = listData.filter(item => item !== title);
        localStorage.setItem('myList', JSON.stringify(listData));
        showToast(`${title} removed from My List`);
    }

    renderMyList();
    updateHoverCardButtons(title);
    updateInfoAddButton(title);
}

function toggleLike(title) {
    if (!title) return;
    let liked = getStoredList('likedTitles');
    if (!liked.includes(title)) {
        liked.push(title);
        localStorage.setItem('likedTitles', JSON.stringify(liked));
        showToast(`Liked "${title}"`);
    } else {
        liked = liked.filter(item => item !== title);
        localStorage.setItem('likedTitles', JSON.stringify(liked));
        showToast(`Removed like for "${title}"`);
    }
    updateHoverCardButtons(title);
}

// Check Profile state on initial load
window.addEventListener('DOMContentLoaded', () => {
    const activeProfile = localStorage.getItem('activeProfile');
    if (activeProfile) {
        const resolvedImg = PROFILE_AVATARS[activeProfile] || localStorage.getItem('activeProfileImg') || PROFILE_AVATARS.Siva;
        localStorage.setItem('activeProfileImg', resolvedImg);
        profileGate.classList.add('hidden');
        mainApp.classList.remove('hidden');
        activeProfileImg.src = resolvedImg;
        renderMyList();
    }
});

// --- Navbar & Profile Dropdown Logic ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
});

profileMenuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isHidden = profileDropdown.classList.toggle('hidden');
    profileMenuToggle.setAttribute('aria-expanded', String(!isHidden));
});

switchProfileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openProfileGate();
});

document.addEventListener('click', (e) => {
    if (!profileMenuToggle.contains(e.target)) {
        profileDropdown.classList.add('hidden');
        profileMenuToggle.setAttribute('aria-expanded', 'false');
    }
});

document.getElementById('kids-btn').addEventListener('click', () => {
    selectProfile('Kids', PROFILE_AVATARS.Kids);
    showToast('Switched to Kids profile');
});

document.getElementById('bell-btn').addEventListener('click', () => {
    showToast('New on Netflix: The Batman is #1 in Movies Today');
});

document.getElementById('nav-mylist').addEventListener('click', (e) => {
    if (myListRow.classList.contains('hidden')) {
        e.preventDefault();
        showToast('Your My List is empty. Hover or open a title to add one.');
    }
});

// --- Precision Sliders ---
document.addEventListener('click', (e) => {
    if (e.target.closest('.left-handle')) {
        const row = e.target.closest('.slider-container').querySelector('.row-posters');
        row.scrollBy({ left: -window.innerWidth * 0.75, behavior: 'smooth' });
    }
    if (e.target.closest('.right-handle')) {
        const row = e.target.closest('.slider-container').querySelector('.row-posters');
        row.scrollBy({ left: window.innerWidth * 0.75, behavior: 'smooth' });
    }
});

// --- Advanced Hover Cards (Netflix Pop-out) ---
const hoverCard = document.getElementById('hover-card');
const hcImage = document.getElementById('hc-image');
const hcTitle = document.getElementById('hc-title');
const hcMatch = document.querySelector('.hc-match');
const hcRating = document.querySelector('.hc-rating');
const hcDuration = document.querySelector('.hc-duration');
const hcTags = document.querySelector('.hc-tags');
const hcAddBtn = document.querySelector('.hc-add');
const hcLikeBtn = document.querySelector('.hc-like');

let hoverTimeout;
let currentHoveredTitle = "";
let currentInfoTitle = "";

function updateHoverCardButtons(title) {
    if (!title || title !== currentHoveredTitle) return;
    const inList = getStoredList('myList').includes(title);
    const isLiked = getStoredList('likedTitles').includes(title);

    hcAddBtn.innerHTML = inList ? '<i class="fas fa-check"></i>' : '<i class="fas fa-plus"></i>';
    hcAddBtn.title = inList ? 'Remove from My List' : 'Add to My List';
    hcAddBtn.classList.toggle('active', inList);
    hcLikeBtn.classList.toggle('active', isLiked);
}

function bindHoverEvents() {
    document.querySelectorAll('.poster-item').forEach(item => {
        if (item.dataset.bound === 'true') return;
        item.dataset.bound = 'true';

        item.addEventListener('mouseenter', () => {
            clearTimeout(hoverTimeout);
            const rect = item.getBoundingClientRect();
            const title = item.getAttribute('data-title');
            const posterEl = item.querySelector('.poster') || item.querySelector('img');
            const imgSrc = posterEl ? posterEl.src : (movieDatabase[title]?.img || '');

            hoverTimeout = setTimeout(() => {
                hoverCard.style.top = `${rect.top + window.scrollY - 30}px`;

                let leftPos = rect.left - 50;
                if (leftPos < 20) leftPos = 20;
                if (leftPos + 350 > window.innerWidth - 20) leftPos = window.innerWidth - 370;

                hoverCard.style.left = `${leftPos}px`;
                currentHoveredTitle = title;

                hcImage.src = imgSrc;
                hcImage.alt = title;
                hcTitle.textContent = title;
                const data = movieDatabase[title] || {};
                hcMatch.textContent = data.match || "90% Match";
                hcRating.textContent = data.rating || "U/A";
                hcDuration.textContent = data.duration || "2h";
                hcTags.innerHTML = data.tags ? data.tags.split(' • ').join(' &bull; ') : "Action &bull; Drama";

                updateHoverCardButtons(title);
                hoverCard.classList.add('active');
            }, 500);
        });

        item.addEventListener('mouseleave', () => {
            clearTimeout(hoverTimeout);
        });

        // Direct click / tap opens Info Modal (supports mobile & quick clicks)
        item.addEventListener('click', () => {
            clearTimeout(hoverTimeout);
            hoverCard.classList.remove('active');
            openInfoModal(item.getAttribute('data-title'));
        });
    });
}

// Bind initially
bindHoverEvents();

hoverCard.addEventListener('mouseleave', () => {
    hoverCard.classList.remove('active');
});

// Wire up hover card buttons
document.querySelector('.hc-play').addEventListener('click', () => {
    hoverCard.classList.remove('active');
    openVideoModal(currentHoveredTitle);
});
document.querySelector('.hc-more').addEventListener('click', () => {
    hoverCard.classList.remove('active');
    openInfoModal(currentHoveredTitle);
});
hcAddBtn.addEventListener('click', () => {
    addToMyList(currentHoveredTitle);
});
hcLikeBtn.addEventListener('click', () => {
    toggleLike(currentHoveredTitle);
});

// --- Custom Video Player Logic ---
const videoModal = document.getElementById('videoModal');
const infoModal = document.getElementById('infoModal');
const moviePlayer = document.getElementById('moviePlayer');
const playerContainer = document.getElementById('playerContainer');
const closeVideoBtn = document.getElementById('closeVideoBtn');
const playerTitle = document.getElementById('playerTitle');
const playPauseBtn = document.getElementById('playPauseBtn');
const muteBtn = document.getElementById('muteBtn');
const volumeSlider = document.getElementById('volumeSlider');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const progressArea = document.getElementById('progressArea');
const progressBar = document.getElementById('progressBar');
const currentTimeEl = document.getElementById('currentTime');
const durationTimeEl = document.getElementById('durationTime');
const infoPlayBtn = document.getElementById('infoPlayBtn');
const infoAddBtn = document.getElementById('infoAddBtn');

let controlsTimeout;

function showControls() {
    playerContainer.classList.add('show-controls');
    clearTimeout(controlsTimeout);
    if (!moviePlayer.paused) {
        controlsTimeout = setTimeout(() => {
            playerContainer.classList.remove('show-controls');
        }, 3000);
    }
}

playerContainer.addEventListener('mousemove', showControls);
playerContainer.addEventListener('click', showControls);
moviePlayer.addEventListener('play', showControls);
moviePlayer.addEventListener('pause', showControls);

function togglePlay() {
    if (moviePlayer.paused) {
        moviePlayer.play().catch(e => console.log(e));
    } else {
        moviePlayer.pause();
    }
}

playPauseBtn.addEventListener('click', togglePlay);
moviePlayer.addEventListener('click', togglePlay);

moviePlayer.addEventListener('play', () => { playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>'; });
moviePlayer.addEventListener('pause', () => { playPauseBtn.innerHTML = '<i class="fas fa-play"></i>'; });
moviePlayer.addEventListener('error', () => {
    if (!videoModal.classList.contains('hidden')) {
        const expectedSrc = moviePlayer.getAttribute('src') || 'video file';
        showToast(`Trailer not found: ${expectedSrc}`);
    }
});

function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

moviePlayer.addEventListener('timeupdate', () => {
    const current = moviePlayer.currentTime;
    const duration = moviePlayer.duration;
    currentTimeEl.innerText = formatTime(current);
    if (duration) {
        durationTimeEl.innerText = formatTime(duration);
        const percent = (current / duration) * 100;
        progressBar.style.width = `${percent}%`;
    }
});

moviePlayer.addEventListener('loadeddata', () => { durationTimeEl.innerText = formatTime(moviePlayer.duration); });

progressArea.addEventListener('click', (e) => {
    if (!moviePlayer.duration || isNaN(moviePlayer.duration)) return;
    const width = progressArea.clientWidth;
    if (!width) return;
    const clickX = e.offsetX;
    moviePlayer.currentTime = (clickX / width) * moviePlayer.duration;
});

function toggleMute() {
    moviePlayer.muted = !moviePlayer.muted;
    if (moviePlayer.muted) {
        muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        volumeSlider.value = 0;
    } else {
        muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        volumeSlider.value = moviePlayer.volume || 1;
    }
}

muteBtn.addEventListener('click', toggleMute);

volumeSlider.addEventListener('input', (e) => {
    moviePlayer.volume = e.target.value;
    if (e.target.value > 0) {
        moviePlayer.muted = false;
        muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
    } else {
        moviePlayer.muted = true;
        muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
    }
});

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        playerContainer.requestFullscreen().catch(err => console.log(err));
    } else {
        document.exitFullscreen();
    }
}
fullscreenBtn.addEventListener('click', toggleFullscreen);

document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement) {
        fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
    } else {
        fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
    }
});

function openVideoModal(title) {
    videoModal.classList.remove('hidden');
    playerTitle.innerText = title;
    progressBar.style.width = '0%';
    currentTimeEl.innerText = '0:00';
    durationTimeEl.innerText = '0:00';
    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    playerContainer.classList.add('show-controls');

    const movieData = movieDatabase[title];
    if (movieData && movieData.video) {
        moviePlayer.src = movieData.video;
    } else {
        const filename = title.toLowerCase().replace(/ /g, '-');
        moviePlayer.src = `assets/videos/${filename}.mp4`;
    }

    moviePlayer.load();
    showControls();
    let playPromise = moviePlayer.play();
    if (playPromise !== undefined) playPromise.catch(e => console.log(e));
}

function closeVideoModal() {
    videoModal.classList.add('hidden');
    clearTimeout(controlsTimeout);
    moviePlayer.pause();
    moviePlayer.currentTime = 0;
    moviePlayer.removeAttribute('src');
    moviePlayer.load();
    if (document.fullscreenElement) document.exitFullscreen();
}

function updateInfoAddButton(title) {
    if (!title || title !== currentInfoTitle) return;
    const inList = getStoredList('myList').includes(title);
    infoAddBtn.innerHTML = inList
        ? '<i class="fas fa-check"></i> In My List'
        : '<i class="fas fa-plus"></i> My List';
}

function openInfoModal(title) {
    currentInfoTitle = title;
    document.getElementById('infoTitle').textContent = title;
    const data = movieDatabase[title] || {};
    document.getElementById('infoMeta').innerHTML = [
        data.match ? `<span class="hc-match">${data.match}</span>` : '',
        data.rating ? `<span class="hc-rating">${data.rating}</span>` : '',
        data.duration ? `<span>${data.duration}</span>` : '',
        data.tags ? `<span>${data.tags}</span>` : ''
    ].filter(Boolean).join('');
    document.getElementById('infoDescription').textContent = data.synopsis || `Get ready to watch ${title}!`;
    document.getElementById('infoCast').textContent = data.cast || "Not available";
    document.getElementById('infoCrew').textContent = data.crew || "Not available";
    updateInfoAddButton(title);
    infoModal.classList.remove('hidden');
}

function closeInfoModal() {
    infoModal.classList.add('hidden');
}

infoPlayBtn.addEventListener('click', () => {
    const title = currentInfoTitle;
    closeInfoModal();
    openVideoModal(title);
});

infoAddBtn.addEventListener('click', () => {
    addToMyList(currentInfoTitle);
});

closeVideoBtn.addEventListener('click', closeVideoModal);
document.getElementById('closeInfo').addEventListener('click', closeInfoModal);
window.addEventListener('click', (e) => {
    if (e.target === videoModal) closeVideoModal();
    if (e.target === infoModal) closeInfoModal();
});

// Keyboard shortcuts for modals & player
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (!videoModal.classList.contains('hidden')) closeVideoModal();
        else if (!infoModal.classList.contains('hidden')) closeInfoModal();
        else if (!profileDropdown.classList.contains('hidden')) profileDropdown.classList.add('hidden');
        return;
    }

    if (videoModal.classList.contains('hidden')) return;

    if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
        showControls();
    } else if (e.key === 'ArrowRight' && moviePlayer.duration) {
        moviePlayer.currentTime = Math.min(moviePlayer.duration, moviePlayer.currentTime + 5);
        showControls();
    } else if (e.key === 'ArrowLeft' && moviePlayer.duration) {
        moviePlayer.currentTime = Math.max(0, moviePlayer.currentTime - 5);
        showControls();
    } else if (e.key.toLowerCase() === 'm') {
        toggleMute();
        showControls();
    } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
    }
});

// --- Hero Buttons Logic ---
document.querySelector('.hero .btn-play').addEventListener('click', () => openVideoModal('The Batman'));
document.querySelector('.hero .btn-more').addEventListener('click', () => openInfoModal('The Batman'));

// --- Search Logic ---
const searchIcon = document.getElementById('search-icon');
const searchBox = document.querySelector('.search-box');
const searchInput = document.getElementById('search-input');
const searchEmptyEl = document.getElementById('search-empty');

function applySearchFilter(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    let totalVisible = 0;

    document.querySelectorAll('.movie-row').forEach(row => {
        if (row.id === 'mylist-row' && getStoredList('myList').length === 0) {
            row.classList.add('hidden');
            return;
        }

        const posters = row.querySelectorAll('.poster-item');
        let rowMatches = 0;

        posters.forEach(poster => {
            const title = poster.getAttribute('data-title') || '';
            const data = movieDatabase[title] || {};
            const haystack = `${title} ${data.cast || ''} ${data.crew || ''} ${data.tags || ''}`.toLowerCase();
            const isMatch = !query || haystack.includes(query);

            poster.style.display = isMatch ? '' : 'none';
            if (isMatch) rowMatches++;
        });

        row.style.display = rowMatches > 0 ? '' : 'none';
        totalVisible += rowMatches;
    });

    searchEmptyEl.classList.toggle('hidden', !(query && totalVisible === 0));
}

searchIcon.addEventListener('click', () => {
    searchBox.classList.toggle('active');
    if (searchBox.classList.contains('active')) {
        searchInput.focus();
    } else {
        searchInput.value = '';
        applySearchFilter('');
    }
});

searchInput.addEventListener('input', (e) => {
    applySearchFilter(e.target.value);
});
