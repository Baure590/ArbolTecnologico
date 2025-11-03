document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formulario");
    const mensajeFinal = document.getElementById("mensajeFinal");
  
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        mensajeFinal.textContent = "✅ ¡Gracias por tu mensaje! Te responderemos pronto.";
        mensajeFinal.style.color = "#82e0aa";
        form.reset();
      });
    }
  });
  