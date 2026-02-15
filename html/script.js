let noClickCount = 0;

function handleNo() {
    const img = document.getElementById('status-img');
    const title = document.getElementById('question-text');
    const btnGroup = document.getElementById('btn-group');

    noClickCount++;

    if (noClickCount === 1) {
        img.src = "https://media.giphy.com/media/OPU6pZ2CV8l0v5FqY2/giphy.gif";
        title.innerText = "Ну пожалуйста... Давай ещё раз? > <";
        btnGroup.innerHTML = 
            <button class="btn main-btn" onclick="resetPage()">Ещё раз..?</button>
        ;
    }
}

function resetPage() {
    location.reload();
}

function createHearts() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerText = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    heart.style.position = 'fixed';
    heart.style.top = '-20px';
    heart.style.zIndex = '-1';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    heart.style.opacity = '0.5';
    
    heart.animate([
        { transform: 'translateY(0)' },
        { transform: 'translateY(110vh)' }
    ], {
        duration: 3000 + Math.random() * 2000,
        easing: 'linear'
    });

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

if (window.location.pathname.includes('page3.html')) {
    setInterval(createHearts, 300);
}