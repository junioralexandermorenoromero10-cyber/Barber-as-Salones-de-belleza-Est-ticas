const CONFIG = {
  name: "Bruma Studio",
  tagline: "Un buen corte cambia el día. Ven por el tuyo.",
  category: "BARBERÍA · BOGOTÁ",
  whatsapp: "57313451050",
  address: "Cra. 13 # 63-28, Chapinero, Bogotá",
  hours: "Lun–Sáb · 9:00 a.m. – 8:00 p.m.",
  photos: {
    hero: {
      src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1600&q=80",
      alt: "Barbero trabajando con precisión en un corte"
    },
    studio: [
      {
        src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1000&q=78",
        alt: "Interior acogedor de una barbería"
      },
      {
        src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=640&q=78",
        alt: "Herramientas de barbería preparadas para un corte"
      }
    ]
  },
  services: [
    { id: "corte-clasico", name: "Corte Clásico", description: "Corte a tu medida, lavado y acabado.", duration: 30, price: 20000 },
    { id: "corte-barba", name: "Corte + Barba", description: "Un look completo, pulido y con estilo.", duration: 45, price: 35000 },
    { id: "perfilado-barba", name: "Perfilado de Barba", description: "Diseño, toalla caliente y acabado preciso.", duration: 25, price: 18000 },
    { id: "ritual-vip", name: "Ritual VIP", description: "Corte, barba y un momento para desconectar.", duration: 60, price: 55000 }
  ],
  professionals: [
    {
      name: "Andrés",
      specialty: "Cortes clásicos · Degradados",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=76"
    },
    {
      name: "Mateo",
      specialty: "Barba · Diseño de perfil",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=76"
    },
    {
      name: "Santiago",
      specialty: "Corte moderno · Ritual VIP",
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=76"
    }
  ],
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
  document.querySelectorAll("[data-business-mark]").forEach((element) => {
    element.textContent = CONFIG.name.trim().charAt(0).toUpperCase();
  });
  document.querySelector("#current-year").textContent = new Date().getFullYear();

  const heroPhoto = document.querySelector('[data-photo="hero"]');
  heroPhoto.src = CONFIG.photos.hero.src;
  heroPhoto.alt = CONFIG.photos.hero.alt;

  CONFIG.photos.studio.forEach((photo, index) => {
    const image = document.querySelector(`[data-photo="studio-${index}"]`);
    if (!image) return;
    image.src = photo.src;
    image.alt = photo.alt;
  });
}

function renderServices() {
  CONFIG.services.forEach((service, index) => {
    const card = document.createElement("article");
    card.className = "service-card";
    card.dataset.serviceId = service.id;
    const number = document.createElement("div");
    number.className = "service-card__number";
    const indexLabel = document.createElement("span");
    indexLabel.textContent = `${String(index + 1).padStart(2, "0")} / SERVICIO`;
    const duration = document.createElement("span");
    duration.textContent = `${service.duration} min`;
    number.append(indexLabel, duration);

    const heading = document.createElement("h3");
    heading.textContent = service.name;
    const description = document.createElement("p");
    description.className = "service-card__description";
    description.textContent = service.description;

    const bottom = document.createElement("div");
    bottom.className = "service-card__bottom";
    const price = document.createElement("span");
    price.className = "service-card__price";
    price.textContent = formatPrice(service.price);
    const button = document.createElement("button");
    button.className = "service-card__button";
    button.type = "button";
    button.dataset.selectService = service.id;
    button.setAttribute("aria-pressed", "false");
    button.textContent = "Seleccionar";
    bottom.append(price, button);
    card.append(number, heading, description, bottom);
    serviceList.append(card);

    const option = document.createElement("option");
    option.value = service.id;
    option.textContent = `${service.name} · ${formatPrice(service.price)}`;
    serviceSelect.append(option);
  });

  CONFIG.professionals.forEach((professional) => {
    const option = document.createElement("option");
    option.value = professional.name;
    option.textContent = professional.name;
    professionalSelect.append(option);
  });

  CONFIG.appointmentTimes.forEach((time) => {
    const option = document.createElement("option");
    option.value = time;
    option.textContent = time;
    timeSelect.append(option);
  });
}

function renderProfessionals() {
  const professionalList = document.querySelector("#professional-list");

  CONFIG.professionals.forEach((professional, index) => {
    const card = document.createElement("article");
    card.className = "professional-card";

    const portrait = document.createElement("div");
    portrait.className = "professional-card__portrait";
    const image = document.createElement("img");
    image.src = professional.photo;
    image.alt = `Retrato de ${professional.name}`;
    image.loading = "lazy";
    image.decoding = "async";
    portrait.append(image);

    const details = document.createElement("div");
    details.className = "professional-card__details";
    const number = document.createElement("span");
    number.className = "professional-card__number";
    number.textContent = `PROFESIONAL 0${index + 1}`;
    const name = document.createElement("h3");
    name.textContent = professional.name;
    const specialty = document.createElement("p");
    specialty.textContent = professional.specialty;
    const action = document.createElement("span");
    action.className = "professional-card__action";
    action.textContent = "Elegir profesional ↗";
    details.append(number, name, specialty, action);
    card.append(portrait, details);

    card.addEventListener("click", () => {
      professionalSelect.value = professional.name;
      scrollToBooking();
    });
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Elegir a ${professional.name}`);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        card.click();
      }
    });
    professionalList.append(card);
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

function scrollToBooking() {
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  document.querySelector("#reserva").scrollIntoView({ behavior });
}

serviceList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-select-service]");
  if (!button) return;
  selectService(button.dataset.selectService);
  scrollToBooking();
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

function initializePageMotion() {
  document.documentElement.classList.add("motion-ready");

  if (!("IntersectionObserver" in window)) {
    document.querySelector("[data-photo-moment]")?.classList.add("is-visible");
    const quickBook = document.querySelector("#quick-book");
    if (quickBook) {
      quickBook.classList.add("is-visible");
      quickBook.setAttribute("aria-hidden", "false");
      quickBook.tabIndex = 0;
    }
    return;
  }

  const photoMoment = document.querySelector("[data-photo-moment]");
  if (photoMoment && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    photoMoment.classList.add("photo-moment--waiting");
    const momentObserver = new IntersectionObserver((entries, observer) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        photoMoment.classList.add("is-visible");
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    momentObserver.observe(photoMoment);
  } else {
    photoMoment?.classList.add("is-visible");
  }

  const quickBook = document.querySelector("#quick-book");
  const heroAction = document.querySelector(".hero__actions");
  const bookingCard = document.querySelector(".booking-card");
  if (!quickBook || !heroAction || !bookingCard) return;

  let heroActionVisible = true;
  let bookingCardVisible = false;
  const updateQuickBook = () => {
    const isVisible = !heroActionVisible && !bookingCardVisible;
    quickBook.classList.toggle("is-visible", isVisible);
    quickBook.setAttribute("aria-hidden", String(!isVisible));
    quickBook.tabIndex = isVisible ? 0 : -1;
  };
  const actionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.target === heroAction) heroActionVisible = entry.isIntersecting;
      if (entry.target === bookingCard) bookingCardVisible = entry.isIntersecting;
    });
    updateQuickBook();
  }, { threshold: 0.05 });
  actionObserver.observe(heroAction);
  actionObserver.observe(bookingCard);
}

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
renderProfessionals();
initializePageMotion();
