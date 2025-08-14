const face = document.getElementById("face");
const message = document.getElementById("message");
const explosion = document.getElementById("explosion");
let clickCount = 0;

function createExplosion(emoji, count) {
    for (let i = 0; i < count; i++) {
        const span = document.createElement("span");
        span.textContent = emoji;
        span.classList.add("emoji");

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 200 + 50;
        span.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
        span.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
        span.style.setProperty("--rot", `${Math.random() * 360}deg`);

        span.style.left = face.offsetLeft + face.offsetWidth / 2 + "px";
        span.style.top = face.offsetTop + face.offsetHeight / 2 + "px";

        explosion.appendChild(span);

        setTimeout(() => span.remove(), 1000);
    }
}

function ravanaMode() {
    document.body.style.backgroundColor = "#ffcccc";
    explosion.innerHTML = "";
    const ravanaDiv = document.createElement("div");
    ravanaDiv.classList.add("ravana");

    const headCount = 10;

    // Create 10 angry faces in a straight horizontal line
    for (let i = 0; i < headCount; i++) {
        const head = document.createElement("span");
        head.textContent = "😡";
        head.classList.add("head");
        ravanaDiv.appendChild(head);
    }

    explosion.appendChild(ravanaDiv);

    // After 1.5 seconds, merge into big angry face with fire
    setTimeout(() => {
        explosion.innerHTML = "";
        const bigAngry = document.createElement("div");
        bigAngry.textContent = "😡";
        bigAngry.classList.add("big-angry");

        // Add fire emoji
        const fire = document.createElement("div");
        fire.textContent = "🔥";
        fire.classList.add("fire");
        bigAngry.appendChild(fire);

        explosion.appendChild(bigAngry);

        // Remove big angry after 4 seconds
        setTimeout(() => {
            explosion.innerHTML = "";
            document.body.style.backgroundColor = "#f0f0f0";
        }, 4000);
    }, 1500);
}

face.addEventListener("click", () => {
    clickCount++;

    if (clickCount === 5) {
        message.textContent = "🔥 Ravana Mode Activated!";
        ravanaMode();
        clickCount = 0;
        return;
    }

    if (face.classList.contains("smile")) {
        face.textContent = "😢";
        face.classList.remove("smile");
        face.classList.add("cry");
        document.body.style.backgroundColor = "#cce7ff";
        createExplosion("😢", 15);
        message.textContent = "Boohoo! Click again!";
    } else if (face.classList.contains("cry")) {
        face.textContent = "😊";
        face.classList.remove("cry");
        face.classList.add("smile");
        document.body.style.backgroundColor = "#d4ffd4";
        createExplosion("😊", 15);
        message.textContent = "Haha! Click again!";
    } else {
        face.textContent = "😊";
        face.className = "smile";
        document.body.style.backgroundColor = "#f0f0f0";
    }
});
