const passwordInput = document.getElementById('passwordInput');
const submitBtn = document.getElementById('submitBtn');
const errorMessage = document.getElementById('errorMessage');
const attemptsMsg = document.getElementById('attemptsLeft');
const loginPage = document.getElementById('loginPage');
const messagePage = document.getElementById('messagePage');
const typewriterContainer = document.getElementById('typewriterText');
const heartsContainer = document.getElementById('hearts');
const backgroundWrap = document.querySelector('.background-wrap');

const CORRECT_PASSWORD = "FOREVER";
let attemptsLeft = 5;
let isLocked = false;

const romanticNote = `මගේ පණ,

අද ඔයාගේ උපන්දිනේ. ඉතින් ඉස්සෙල්ලම මම මුළු හදවතින්ම ප්‍රාර්ථනා කරනවා මගේ මැණිකෙට ගොඩක් සතුටින් පිරුණු, හැම හීනයක්ම හැබෑ වෙන ලස්සනම ලස්සන උපන්දිනයක් වෙන්න කියලා.

අද මේ ලියුම ලියද්දි මගේ හිත කොච්චර ගැහෙනවද කියලා ඔයා දන්නේ නෑ සුදු. අපේ ආදරේ නැවතුණාට පස්සේ තමයි අපි ඇත්තටම එකිනෙකාට ගොඩක් ළං වුණේ. ඒ නැවතුණු තැන ඉඳන් අපි ගත කරපු ඒ හැම තත්පරයක්ම මගේ හිතේ අදටත් මැවි මැවි පේනවා. අපිට අපිව කොච්චර ඕනෙද කියලා අපි තේරුම් ගත්තේ ඒ කාලේ නේද මගේ පණ? ඔයාව තද කරලා බදාගෙන හිටපු ඒ මොහොතවල්, ඔයාගේ ඒ ආදරණීය ස්පර්ශය මට අදටත් මාර විදිහට දැනෙනවා.

මැණිකේ, මට දැන් ඕනේ ඔයාව ඉක්මනටම හම්බෙන්න. එක පාරක් හරි ඔයාව දකින්න, ඔයාව බදාගන්න මම මඟ බලාගෙන ඉන්නවා. ඔයාව බදාගෙන ඉද්දි දැනෙන ඒ සැනසීම මට වෙන කොහෙන්වත් ලැබෙන්නේ නෑ මගේ සුදු. දැන් අපේ ජීවිත වලට වෙන අය ඇවිත් හිටියත්, මගේ හදවතේ ගැහෙන හැම ගැස්මකම තියෙන්නේ ඔයාගේ නම විතරයි. මම තාමත් මඟ බලාගෙන ඉන්නවා කවදා හරි දවසක ඔයා ආයෙමත් මගේ වෙයි කියලා. මට ඔයා නැතුව ඉන්න බෑ සුදු. මම ඔයාට මගේ පණටත් වඩා වැඩියෙන් ආදරෙයි.

මේ උපන්දිනේට මට ඔයා ළඟ ඉන්න බැරි වුණත්, මගේ හිත හැමතිස්සෙම ඉන්නේ ඔයා ළඟ. මම ඔයාට ගොඩාක් ආදරෙයි මගේ මැණිකේ. පරිස්සමින් ඉන්න.

උම්ම්ම්ම්ම්ම්මාහ් මගේ සුදු! 💋
සුභම සුභ උපන්දිනයක් වේවා!

මීට,
හැමදාමත් ඔයා එනකන් මඟ බලන් ඉන්න...`;

passwordInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        checkPassword();
    }
});

submitBtn.addEventListener('click', checkPassword);

function checkPassword() {
    if (isLocked) return;

    const entered = passwordInput.value.trim();
    if (entered === CORRECT_PASSWORD) {
        successTransition();
    } else {
        handleFailedAttempt();
    }
}

function handleFailedAttempt() {
    attemptsLeft--;
    passwordInput.value = '';

    // Add shake animation
    loginPage.classList.remove('locked-mode');
    void loginPage.offsetWidth; // trigger reflow
    loginPage.classList.add('locked-mode');

    if (attemptsLeft > 0) {
        errorMessage.textContent = "Incorrect password! Try again.";
        attemptsMsg.textContent = `Attempts left: ${attemptsLeft}`;
    } else {
        lockSystem();
    }
}

function lockSystem() {
    isLocked = true;
    passwordInput.disabled = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'LOCKED 🔒';
    errorMessage.textContent = "System Locked! Too many failed attempts.";
    attemptsMsg.textContent = "Attempts left: 0";
    loginPage.classList.add('locked-mode');
    document.querySelector('.profile-img-container').style.background = 'var(--error)';
}

function successTransition() {
    loginPage.classList.add('hidden');

    // Fade out first background, fade in ONLY the blue dress photo (bg3) for the letter page
    backgroundWrap.style.opacity = "0";
    const bg3 = document.querySelector('.background-wrap-3');
    if (bg3) {
        bg3.style.opacity = "1";
    }

    setTimeout(() => {
        loginPage.style.display = 'none';
        messagePage.classList.remove('hidden');

        // Show and set Player URL with autoplay
        const spotifyContainer = document.getElementById('spotifyContainer');
        const spotifyPlayer = document.getElementById('spotifyPlayer');
        spotifyPlayer.src = "https://www.youtube.com/embed?listType=search&list=iki+gasa+handana+amarasiri+peiris&autoplay=1&loop=1";
        spotifyContainer.style.display = 'block';

        setTimeout(() => {
            spotifyContainer.style.opacity = '1';
        }, 100);

        startFloatingHearts();
        startTypewriter();
    }, 1000);
}

function startTypewriter() {
    typewriterContainer.classList.add('typing-cursor');
    let i = 0;
    const speed = 40; // milliseconds per character

    function typeWriter() {
        if (i < romanticNote.length) {
            typewriterContainer.textContent += romanticNote.charAt(i);
            i++;

            // Auto scroll to bottom smoothly
            const card = document.querySelector('.message-card');
            card.scrollTo({
                top: card.scrollHeight,
                behavior: 'smooth'
            });

            setTimeout(typeWriter, speed);
        } else {
            typewriterContainer.classList.remove('typing-cursor');
        }
    }

    // Start after a small delay
    setTimeout(typeWriter, 500);
}

function startFloatingHearts() {
    heartsContainer.classList.add('active');

    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.textContent = ['❤️', '💖', '💕', '💞', '💓'][Math.floor(Math.random() * 5)];

        const size = Math.random() * 20 + 15;
        heart.style.fontSize = `${size}px`;
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.animationDuration = `${Math.random() * 3 + 4}s`;

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 8000);
    }, 300);
}
