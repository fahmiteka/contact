window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

function typeWriter(text, element, speed) {
  let i = 0;
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

// When page loads, start typing the name
window.addEventListener("load", () => {
  document.body.classList.add("loaded");

  const nameElement = document.querySelector(".typewriter-name");
  typeWriter("Fahmi Teka ", nameElement, 200);
});
