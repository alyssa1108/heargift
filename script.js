// LOGIN SYSTEM
document.getElementById("login-form").addEventListener("submit", function(event) {
  event.preventDefault();
  
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  
  if (username === "JoashManicum" && password === "07/10/02") {
    document.getElementById("login-page").style.display = "none";
    document.getElementById("gift-page").style.display = "block";
  } else {
    document.getElementById("error-message").textContent = "❌ Incorrect username or password!";
  }
});

// FALLING EMOJIS
function createEmoji() {
  const emoji = document.createElement("div");
  emoji.textContent = "💖"; // change to 🎶, 🌹, 😘, 💕 if you want
  emoji.style.position = "absolute";
  emoji.style.left = Math.random() * window.innerWidth + "px";
  emoji.style.top = "-50px";
  emoji.style.fontSize = "2em";
  emoji.style.animation = "fall 5s linear infinite";
  document.getElementById("emoji-container").appendChild(emoji);

  setTimeout(() => emoji.remove(), 5000);
}

setInterval(createEmoji, 500);

// CSS animation via JS
const style = document.createElement("style");
style.textContent = `
@keyframes fall {
  to {
    transform: translateY(${window.innerHeight + 100}px);
  }
}`;
document.head.appendChild(style);
