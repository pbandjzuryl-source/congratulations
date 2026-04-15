window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loading").style.display = "none";
    document.getElementById("accept").classList.remove("hidden");
  }, 3000);
});

function startExperience() {
  const accept = document.getElementById("accept");
  const main = document.getElementById("main");

  // fade out accept
  accept.classList.add("fade");

  setTimeout(() => {
    accept.style.display = "none";

    // show main with fade in
    main.classList.remove("hidden");
    main.classList.add("fade");

    setTimeout(() => {
      main.classList.add("show");
    }, 50);

    // play music
    const music = document.getElementById("bg-music");
    if (music) music.play().catch(() => {});

    startTyping();

  }, 600);
}
// 🌸 floating petals
function createPetals() {
  for (let i = 0; i < 20; i++) {
    const p = document.createElement("div");
    p.classList.add("petal");

    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(p);

    setTimeout(() => p.remove(), 8000);
  }
}

// ✍️ KEEP YOUR ORIGINAL LETTER (NO EDIT)
function startTyping() {
  const el = document.getElementById("typed-text");
  const text = el.innerText;
  el.innerHTML = "";

  let i = 0;

  function type() {
    if (i < text.length) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, 35);
    }
  }

  type();
}