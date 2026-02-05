// Fireworks effect when button is clicked
document.getElementById("wishButton").addEventListener("click", function () {
  // Hide candles (blow them out)
  const flames = document.querySelectorAll(".flame");
  flames.forEach((flame) => {
    flame.style.animation = "blowOut 0.5s ease-out forwards";
  });

  // Add blow out animation
  const style = document.createElement("style");
  style.textContent = `
        @keyframes blowOut {
            0% {
                opacity: 1;
                transform: translateX(-50%) scaleY(1);
            }
            50% {
                transform: translateX(-50%) scaleY(1.3) scaleX(1.5);
            }
            100% {
                opacity: 0;
                transform: translateX(-50%) scaleY(0);
            }
        }
    `;
  document.head.appendChild(style);

  // Create fireworks
  setTimeout(() => {
    createFireworks();

    // Change button text
    this.textContent = "🎉 Selamat Ulang Tahun! 🎉";
    this.style.background = "linear-gradient(135deg, #f093fb, #f5576c)";
  }, 500);
});

function createFireworks() {
  const fireworksContainer = document.getElementById("fireworks");
  const colors = [
    "#ff6b9d",
    "#667eea",
    "#f5576c",
    "#ffeaa7",
    "#a29bfe",
    "#fdcb6e",
  ];

  // Create multiple fireworks
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight * 0.5;

      // Create particles for each firework
      for (let j = 0; j < 30; j++) {
        const firework = document.createElement("div");
        firework.className = "firework";
        firework.style.left = x + "px";
        firework.style.top = y + "px";
        firework.style.background =
          colors[Math.floor(Math.random() * colors.length)];

        const angle = (Math.PI * 2 * j) / 30;
        const velocity = 50 + Math.random() * 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        firework.style.setProperty("--tx", tx + "px");
        firework.style.setProperty("--ty", ty + "px");

        fireworksContainer.appendChild(firework);

        // Remove firework after animation
        setTimeout(() => {
          firework.remove();
        }, 1000);
      }
    }, i * 300);
  }
}

// Add floating hearts continuously
setInterval(() => {
  const heartContainer = document.querySelector(".heart-container");
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.style.left = Math.random() * 100 + "%";
  heartContainer.appendChild(heart);

  // Remove heart after animation
  setTimeout(() => {
    heart.remove();
  }, 6000);
}, 2000);

// Add sparkle effect on mouse move
document.addEventListener("mousemove", (e) => {
  if (Math.random() > 0.9) {
    const sparkle = document.createElement("div");
    sparkle.style.position = "fixed";
    sparkle.style.left = e.clientX + "px";
    sparkle.style.top = e.clientY + "px";
    sparkle.style.width = "5px";
    sparkle.style.height = "5px";
    sparkle.style.background = "white";
    sparkle.style.borderRadius = "50%";
    sparkle.style.pointerEvents = "none";
    sparkle.style.zIndex = "1000";
    sparkle.style.animation = "sparkle 0.6s ease-out forwards";

    document.body.appendChild(sparkle);

    setTimeout(() => {
      sparkle.remove();
    }, 600);
  }
});

// Add sparkle animation
const sparkleStyle = document.createElement("style");
sparkleStyle.textContent = `
    @keyframes sparkle {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(3);
            opacity: 0;
        }
    }
`;
document.head.appendChild(sparkleStyle);

// Auto-play background music (optional - commented out by default)
// Uncomment if you want to add background music
/*
window.addEventListener('load', () => {
    const audio = new Audio('path-to-your-music.mp3');
    audio.loop = true;
    audio.volume = 0.3;
    
    // Play on first user interaction
    document.addEventListener('click', () => {
        audio.play();
    }, { once: true });
});
*/
