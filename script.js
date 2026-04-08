const starsRoot = document.getElementById("stars");

if (starsRoot) {
  const totalStars = 90;

  for (let index = 0; index < totalStars; index += 1) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    star.style.animationDuration = `${2 + Math.random() * 3}s`;
    star.style.opacity = `${0.3 + Math.random() * 0.7}`;
    star.style.transform = `scale(${0.6 + Math.random()})`;
    starsRoot.appendChild(star);
  }
}
