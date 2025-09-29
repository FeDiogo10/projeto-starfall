document.addEventListener("DOMContentLoaded", () => {
  // Seleciona todos os carrosséis da página
  const carrossels = document.querySelectorAll(".carrossel");

  carrossels.forEach(carrossel => {
    const slides = carrossel.querySelectorAll(".carousel-slide");
    const prev = carrossel.querySelector(".prev");
    const next = carrossel.querySelector(".next");
    let index = 0;

    function showSlide(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach(slide => slide.classList.remove("active"));
      slides[index].classList.add("active");
    }

    // Inicializa o carrossel
    showSlide(0);

    prev.addEventListener("click", () => showSlide(index - 1));
    next.addEventListener("click", () => showSlide(index + 1));

    // Troca automática a cada 5 segundos
    setInterval(() => showSlide(index + 1), 5000);
  });
});
