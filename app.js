const CONFIG = {
  name: "Bruma Studio",
  tagline: "Un buen corte cambia el día. Ven por el tuyo.",
  whatsapp: "57313451050",
  address: "Cra. 13 # 63-28, Chapinero, Bogotá",
  hours: "Lun–Sáb · 9:00 a.m. – 8:00 p.m.",
  services: [
    { id: "corte-clasico", name: "Corte Clásico", description: "Corte a tu medida, lavado y acabado.", duration: 30, price: 20000 },
    { id: "corte-barba", name: "Corte + Barba", description: "Un look completo, pulido y con estilo.", duration: 45, price: 35000 },
    { id: "perfilado-barba", name: "Perfilado de Barba", description: "Diseño, toalla caliente y acabado preciso.", duration: 25, price: 18000 },
    { id: "ritual-vip", name: "Ritual VIP", description: "Corte, barba y un momento para desconectar.", duration: 60, price: 55000 }
  ],
  professionals: ["Andrés", "Mateo", "Santiago"],
  appointmentTimes: [
    "9:00 a. m.", "10:00 a. m.", "11:00 a. m.", "12:00 p. m.",
    "1:00 p. m.", "2:00 p. m.", "3:00 p. m.", "4:00 p. m.",
    "5:00 p. m.", "6:00 p. m.", "7:00 p. m."
  ]
};

const serviceList = document.querySelector("#service-list");
const serviceSelect = document.querySelector("#service");
const professionalSelect = document.querySelector("#professional");
const timeSelect = document.querySelector("#time");
const bookingForm = document.querySelector("#booking-form");
const dateInput = document.querySelector("#date");
const formMessage = document.querySelector("#form-message");

const formatPrice = (price) => new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0
}).format(price);

function setBusinessDetails() {
  document.title = `${CONFIG.name} — Barbería & cuidado personal`;
  document.querySelectorAll("[data-business]").forEach((element) => {
    const key = element.dataset.business;
    if (Object.prototype.hasOwnProperty.call(CONFIG, key)) {
      element.textContent = CONFIG[key];
    }
  });
  document.querySelector("#current-year").textContent = new Date().getFullYear();
}

function renderServices() {
  CONFIG.services.forEach((service, index) => {
    const card = document.createElement("article");
    card.className = "service-card";
    card.dataset.serviceId = service.id;
    card.innerHTML = `
      <div class="service-card__number"><span>0${index + 1} / SERVICIO</span><span>${service.duration} min</span></div>
      <h3>${service.name}</h3>
      <p class="service-card__description">${service.description}</p>
      <div class="service-card__bottom">
        <span class="service-card__price">${formatPrice(service.price)}</span>
        <button class="service-card__button" type="button" data-select-service="${service.id}" aria-pressed="false">Seleccionar</button>
      </div>
    `;
    serviceList.append(card);

    const option = document.createElement("option");
    option.value = service.id;
    option.textContent = `${service.name} · ${formatPrice(service.price)}`;
    serviceSelect.append(option);
  });

  CONFIG.professionals.forEach((name) => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    professionalSelect.append(option);
  });

  CONFIG.appointmentTimes.forEach((time) => {
    const option = document.createElement("option");
    option.value = time;
    option.textContent = time;
    timeSelect.append(option);
  });
}

function selectService(serviceId) {
  serviceSelect.value = serviceId;
  serviceList.querySelectorAll(".service-card").forEach((card) => {
    const isSelected = card.dataset.serviceId === serviceId;
    card.classList.toggle("is-selected", isSelected);
    card.querySelector("button").setAttribute("aria-pressed", String(isSelected));
    card.querySelector("button").textContent = isSelected ? "Seleccionado" : "Seleccionar";
  });
}

serviceList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-select-service]");
  if (!button) return;
  selectService(button.dataset.selectService);
  document.querySelector("#reserva").scrollIntoView({ behavior: "smooth" });
});

serviceSelect.addEventListener("change", () => {
  if (serviceSelect.value) selectService(serviceSelect.value);
  else selectService("");
});

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

dateInput.min = localDateString(new Date());

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";

  if (!bookingForm.reportValidity()) return;

  const selectedService = CONFIG.services.find((service) => service.id === serviceSelect.value);
  if (!selectedService) {
    formMessage.textContent = "Selecciona un servicio para continuar.";
    serviceSelect.focus();
    return;
  }

  const date = new Date(`${dateInput.value}T12:00:00`);
  const formattedDate = new Intl.DateTimeFormat("es-CO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
  const clientName = document.querySelector("#client-name").value.trim();
  if (!clientName) {
    formMessage.textContent = "Escribe tu nombre para continuar.";
    document.querySelector("#client-name").focus();
    return;
  }

  const message = [
    `¡Hola, ${CONFIG.name}! Quiero agendar una cita.`,
    "",
    `*Nombre:* ${clientName}`,
    `*Servicio:* ${selectedService.name} (${selectedService.duration} min)`,
    `*Precio:* ${formatPrice(selectedService.price)}`,
    `*Profesional:* ${professionalSelect.value}`,
    `*Fecha:* ${formattedDate}`,
    `*Hora aproximada:* ${timeSelect.value}`,
    "",
    "¿Me confirman disponibilidad? ¡Gracias!"
  ].join("\n");
  const whatsappUrl = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

setBusinessDetails();
renderServices();
