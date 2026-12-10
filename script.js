// Referencias a elementos que se usan en varias funciones.
const menuToggle = document.querySelector("#menu-toggle");
const navList = document.querySelector("#nav-list");
const navLinks = document.querySelectorAll(".nav-link");

// Menú hamburguesa para dispositivos móviles.
menuToggle.addEventListener("click", () => {
  const isOpen = navList.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Cierra el menú al seleccionar una opción.
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navList.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Resalta la sección que está visible en pantalla.
const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, {
  rootMargin: "-35% 0px -55% 0px",
  threshold: 0
});

sections.forEach((section) => sectionObserver.observe(section));

// Expande la información breve de cada actividad física.
const detailButtons = document.querySelectorAll(".details-button");

detailButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const info = button.nextElementSibling;
    const isOpen = info.classList.toggle("open");

    button.setAttribute("aria-expanded", String(isOpen));
    button.textContent = isOpen ? "Mostrar menos" : "Ampliar información";
  });
});

// Calculadora de índice de masa corporal.
const bmiForm = document.querySelector("#bmi-form");
const weightInput = document.querySelector("#weight");
const heightInput = document.querySelector("#height");
const bmiResult = document.querySelector("#bmi-result");
const clearBmiButton = document.querySelector("#clear-bmi");

bmiForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const weight = Number(weightInput.value);
  const heightCm = Number(heightInput.value);

  // Las condiciones permiten validar los datos antes de realizar el cálculo.
  if (!weightInput.value || !heightInput.value) {
    bmiResult.innerHTML = "Ingresa tu peso y tu estatura.";
    return;
  }

  if (weight <= 0 || heightCm <= 0) {
    bmiResult.innerHTML = "El peso y la estatura deben ser mayores que cero.";
    return;
  }

  if (weight > 500 || heightCm > 300) {
    bmiResult.innerHTML = "Ingresa valores realistas para continuar.";
    return;
  }

  const heightMeters = heightCm / 100;
  const bmi = weight / (heightMeters * heightMeters);
  let category = "";

  if (bmi < 18.5) {
    category = "peso bajo";
  } else if (bmi < 25) {
    category = "peso saludable";
  } else if (bmi < 30) {
    category = "sobrepeso";
  } else {
    category = "obesidad";
  }

  bmiResult.innerHTML = `Tu IMC es <strong>${bmi.toFixed(2)}</strong> (${category}).`;
});

clearBmiButton.addEventListener("click", () => {
  bmiForm.reset();
  bmiResult.textContent = "El resultado aparecerá aquí.";
  weightInput.focus();
});

// Cronómetro con minutos, segundos y centésimas.
let elapsedMilliseconds = 0;
let timerStartTime = 0;
let timerInterval = null;

const timerDisplay = document.querySelector("#timer-display");
const startButton = document.querySelector("#start-timer");
const pauseButton = document.querySelector("#pause-timer");
const resetButton = document.querySelector("#reset-timer");

function updateTimer() {
  const currentTime = Date.now();
  elapsedMilliseconds = currentTime - timerStartTime;

  const centiseconds = Math.floor((elapsedMilliseconds % 1000) / 10);
  const totalSeconds = Math.floor(elapsedMilliseconds / 1000);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);

  timerDisplay.textContent =
    `${String(minutes).padStart(2, "0")}:` +
    `${String(seconds).padStart(2, "0")}.` +
    `${String(centiseconds).padStart(2, "0")}`;
}

startButton.addEventListener("click", () => {
  if (timerInterval !== null) {
    return;
  }

  timerStartTime = Date.now() - elapsedMilliseconds;
  timerInterval = setInterval(updateTimer, 10);
  startButton.disabled = true;
  pauseButton.disabled = false;
});

pauseButton.addEventListener("click", () => {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  startButton.disabled = false;
  pauseButton.disabled = true;
});

resetButton.addEventListener("click", () => {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  elapsedMilliseconds = 0;
  timerDisplay.textContent = "00:00.00";
  startButton.disabled = false;
  pauseButton.disabled = false;
});

// Arreglo de frases motivacionales y selección aleatoria.
const motivationalPhrases = [
  "Muévete con propósito y disfruta cada avance.",
  "El esfuerzo constante construye resultados extraordinarios.",
  "Tu única competencia real es superar a quien fuiste ayer.",
  "La disciplina transforma metas en hábitos.",
  "El deporte fortalece el cuerpo y también la mente.",
  "No necesitas ser perfecto; necesitas seguir moviéndote."
];

const quoteText = document.querySelector("#quote-text");
const generateQuoteButton = document.querySelector("#generate-quote");

function showRandomPhrase() {
  const randomIndex = Math.floor(Math.random() * motivationalPhrases.length);
  quoteText.textContent = motivationalPhrases[randomIndex];
}

generateQuoteButton.addEventListener("click", showRandomPhrase);

// Permite cerrar el menú cuando la pantalla cambia de tamaño.
window.addEventListener("resize", () => {
  if (window.innerWidth > 980) {
    navList.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});
