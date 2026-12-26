let cars = [];

const brandIcons = {
  BMW: "fa-road",
  Audi: "fa-ring",
  Hyundai: "fa-compact-disc",
  Jeep: "fa-mountain",
  Suzuki: "fa-gauge-high",
  Kia: "fa-circle-nodes",
  MG: "fa-motorcycle"
};

const warrantyData = [
  {brand:"BMW", duration:"5 years / 100,000 km", coverage:["Engine and transmission","Electrical components","Manufacturer roadside support"], conditions:"Transferable once; regular service records required."},
  {brand:"Audi", duration:"4 years / 80,000 km", coverage:["Powertrain","Factory-installed electronics","24/7 roadside assistance"], conditions:"Valid only with authorized service history."},
  {brand:"Hyundai", duration:"5 years / 100,000 km", coverage:["Engine and gearbox","Selected electronics","Corrosion protection"], conditions:"Commercial use exclusions may apply."},
  {brand:"Jeep", duration:"5 years / 100,000 km", coverage:["Engine and drivetrain","Factory components","Emergency roadside help"], conditions:"Off-road damage is subject to inspection."},
  {brand:"Suzuki", duration:"3 years / 60,000 km", coverage:["Engine","Transmission","Mechanical systems"], conditions:"Wear-and-tear items are not included."},
  {brand:"Kia", duration:"5 years / 100,000 km", coverage:["Powertrain","Battery for hybrid variants","Roadside support"], conditions:"Terms vary by model and registration date."},
  {brand:"MG", duration:"4 years / 100,000 km", coverage:["Powertrain","Factory parts","Electrical systems"], conditions:"Battery and consumables are model-specific."}
];

const galleryItems = [
  ["https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85","Luxury sports car"],
  ["https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=800&q=85","Premium showroom"],
  ["https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=800&q=85","Luxury sedan interior"],
  ["https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=85","SUV on the road"],
  ["https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85","Sports car"],
  ["https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=800&q=85","Vehicle service center"]
];

document.addEventListener("DOMContentLoaded", () => {
  setupLoader();
  setupVisitorCounter();
  setupLiveTicker();
  setupScrollBehavior();
  setupRevealAnimations();
  setupGallery();
  setupWarranty();
  setupBrands();
  setupPerformance();
  setupFinanceCalculator();
  setupContactForm();
  fetchCars();
});

function setupLoader() {
  window.addEventListener("load", () => {
    setTimeout(() => document.getElementById("pageLoader").classList.add("loaded"), 350);
  });
}

function setupVisitorCounter() {
  const key = "carrioVisitorCount";
  let count = parseInt(localStorage.getItem(key) || "1248", 10);
  const sessionKey = "carrioSessionCounted";
  if (!sessionStorage.getItem(sessionKey)) {
    count += 1;
    sessionStorage.setItem(sessionKey, "true");
    localStorage.setItem(key, String(count));
  }
  document.getElementById("visitorCount").textContent = count.toLocaleString();
}

function setupLiveTicker() {
  const textElement = document.getElementById("tickerText");
  const duplicate = document.getElementById("tickerTextDuplicate");
  let locationText = "Location: requesting permission...";

  function updateTickerLocation() {
    if (!("geolocation" in navigator)) {
      locationText = "Location unavailable";
      return;
    }
    navigator.geolocation.getCurrentPosition(
      position => {
        locationText = `Coordinates: ${position.coords.latitude.toFixed(3)}, ${position.coords.longitude.toFixed(3)}`;
      },
      () => { locationText = "Location unavailable"; },
      {enableHighAccuracy:false, timeout:10000, maximumAge:300000}
    );
  }

  if (navigator.permissions && navigator.permissions.query) {
    navigator.permissions.query({name:"geolocation"}).then(result => {
      if (result.state === "granted" || result.state === "prompt") updateTickerLocation();
      else locationText = "Location unavailable";
    }).catch(updateTickerLocation);
  } else {
    updateTickerLocation();
  }

  function updateClock() {
    const now = new Date();
    const date = now.toLocaleDateString("en-GB", {day:"2-digit", month:"long", year:"numeric"});
    const time = now.toLocaleTimeString("en-US", {hour:"2-digit", minute:"2-digit", second:"2-digit"});
    const text = `Today: ${date} | Time: ${time} | ${locationText}     `;
    textElement.textContent = text;
    duplicate.textContent = text;
  }
  updateClock();
  setInterval(updateClock, 1000);
  document.getElementById("copyrightYear").textContent = new Date().getFullYear();
}

function setupScrollBehavior() {
  const navLinks = [...document.querySelectorAll(".nav-link")];
  navLinks.forEach(link => link.addEventListener("click", () => {
    const menu = document.getElementById("navMenu");
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }));

  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => backToTop.classList.toggle("show", window.scrollY > 600));
  backToTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
}

function setupRevealAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:.12});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

async function fetchCars() {
  try {
    const response = await fetch("cars.json");
    if (!response.ok) throw new Error("Unable to load inventory");
    cars = await response.json();
  } catch (error) {
    console.error(error);
    document.getElementById("noCars").textContent = "Inventory could not be loaded.";
    document.getElementById("noCars").classList.remove("d-none");
  }
  populateFilters();
  renderCars(cars);
  renderPerformance("Luxury Cars");
}

function populateFilters() {
  const brands = [...new Set(cars.map(car => car.brand))];
  const fuels = [...new Set(cars.map(car => car.fuel))];
  const transmissions = [...new Set(cars.map(car => car.transmission))];
  document.getElementById("brandFilter").insertAdjacentHTML("beforeend", brands.map(b => `<option value="${b}">${b}</option>`).join(""));
  document.getElementById("fuelFilter").insertAdjacentHTML("beforeend", fuels.map(f => `<option value="${f}">${f}</option>`).join(""));
  document.getElementById("transmissionFilter").insertAdjacentHTML("beforeend", transmissions.map(t => `<option value="${t}">${t}</option>`).join(""));

  ["carSearch","brandFilter","priceFilter","fuelFilter","transmissionFilter"].forEach(id => {
    document.getElementById(id).addEventListener(id === "carSearch" ? "input" : "change", filterCars);
  });
}

function filterCars() {
  const search = document.getElementById("carSearch").value.trim().toLowerCase();
  const brand = document.getElementById("brandFilter").value;
  const fuel = document.getElementById("fuelFilter").value;
  const transmission = document.getElementById("transmissionFilter").value;
  const price = document.getElementById("priceFilter").value;

  const filtered = cars.filter(car => {
    const matchesSearch = `${car.brand} ${car.model}`.toLowerCase().includes(search);
    const matchesBrand = brand === "all" || car.brand === brand;
    const matchesFuel = fuel === "all" || car.fuel === fuel;
    const matchesTransmission = transmission === "all" || car.transmission === transmission;
    let matchesPrice = true;
    if (price !== "all") {
      const [min, max] = price.split("-").map(Number);
      matchesPrice = car.price >= min && car.price <= max;
    }
    return matchesSearch && matchesBrand && matchesFuel && matchesTransmission && matchesPrice;
  });
  renderCars(filtered);
}

function formatPrice(price) {
  return `Rs ${price.toLocaleString("en-PK")}`;
}

function renderCars(items) {
  const grid = document.getElementById("carsGrid");
  const noCars = document.getElementById("noCars");
  noCars.classList.toggle("d-none", items.length > 0);
  grid.innerHTML = items.map(car => `
    <div class="col-md-6 col-xl-4">
      <article class="car-card">
        <div class="car-image-wrap" role="button" tabindex="0" data-car-id="${car.id}" aria-label="View ${car.model} details">
          <img src="${car.image}" alt="${car.brand} ${car.model}" loading="lazy">
          <span class="car-brand">${car.brand}</span>
        </div>
        <div class="car-body">
          <h3>${car.model}</h3>
          <div class="car-meta">${car.year} · ${car.fuel} · ${car.transmission}</div>
          <div class="car-specs">
            <div><i class="fa-solid fa-gauge-high"></i>${car.horsepower}</div>
            <div><i class="fa-solid fa-gears"></i>${car.transmission}</div>
            <div><i class="fa-solid fa-gas-pump"></i>${car.engine}</div>
          </div>
          <div class="car-footer">
            <strong class="car-price">${formatPrice(car.price)}</strong>
            <button class="details-btn" type="button" data-car-id="${car.id}">View Details <i class="fa-solid fa-arrow-right"></i></button>
          </div>
        </div>
      </article>
    </div>`).join("");

  grid.querySelectorAll("[data-car-id]").forEach(element => {
    const open = () => openCarModal(Number(element.dataset.carId));
    element.addEventListener("click", open);
    if (element.classList.contains("car-image-wrap")) element.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") open();
    });
  });
}

function openCarModal(id) {
  const car = cars.find(item => item.id === id);
  if (!car) return;
  document.getElementById("carModalContent").innerHTML = `
    <div class="row g-0">
      <div class="col-lg-6"><img class="modal-car-image" src="${car.image}" alt="${car.brand} ${car.model}"></div>
      <div class="col-lg-6 modal-car-details">
        <p class="section-kicker">${car.brand}</p>
        <h2 id="carModalTitle">${car.model}</h2>
        <div class="modal-price">${formatPrice(car.price)}</div>
        <div class="modal-spec-grid">
          <div><strong>Model year</strong>${car.year}</div><div><strong>Engine</strong>${car.engine}</div>
          <div><strong>Horsepower</strong>${car.horsepower}</div><div><strong>Fuel</strong>${car.fuel}</div>
          <div><strong>Transmission</strong>${car.transmission}</div><div><strong>Mileage / Range</strong>${car.mileage}</div>
          <div><strong>Dealer location</strong>${car.dealer}</div><div><strong>Warranty</strong>${car.warranty}</div>
        </div>
        <div class="detail-list">
          <div><h3>Available colors</h3><ul>${car.colors.map(item => `<li>${item}</li>`).join("")}</ul></div>
          <div><h3>Interior features</h3><ul>${car.interior.map(item => `<li>${item}</li>`).join("")}</ul></div>
          <div><h3>Safety features</h3><ul>${car.safety.map(item => `<li>${item}</li>`).join("")}</ul></div>
        </div>
        <a href="#contact" class="btn btn-gold mt-3" data-bs-dismiss="modal">Contact Dealer</a>
      </div>
    </div>`;
  bootstrap.Modal.getOrCreateInstance(document.getElementById("carModal")).show();
}

function setupBrands() {
  const brands = ["BMW","Audi","Hyundai","Jeep","Suzuki","Kia","MG"];
  const grid = document.getElementById("brandsGrid");
  grid.innerHTML = brands.map(brand => `
    <div class="col-6 col-md-4 col-lg-3 col-xl-auto">
      <div class="brand-card" data-brand="${brand}">
        <div class="brand-logo"><i class="fa-solid ${brandIcons[brand]}"></i></div>
        <h3>${brand === "MG" ? "Morris Garage" : brand}</h3>
        <button type="button">View Cars <i class="fa-solid fa-arrow-right"></i></button>
      </div>
    </div>`).join("");
  grid.querySelectorAll(".brand-card").forEach(card => card.addEventListener("click", () => {
    const brand = card.dataset.brand;
    document.getElementById("brandFilter").value = brand;
    filterCars();
    document.getElementById("cars").scrollIntoView({behavior:"smooth"});
  }));
  document.getElementById("footerBrands").innerHTML = brands.map(brand =>
    `<a href="#cars" data-footer-brand="${brand}">${brand === "MG" ? "Morris Garage" : brand}</a>`
  ).join("");
  document.querySelectorAll("[data-footer-brand]").forEach(link => link.addEventListener("click", () => {
    setTimeout(() => { document.getElementById("brandFilter").value = link.dataset.footerBrand; filterCars(); }, 300);
  }));
}

function setupPerformance() {
  const categories = ["Luxury Cars","Sports Cars","SUV","Sedan","Hatchback","Family Cars","Electric / Hybrid Cars"];
  const tabs = document.getElementById("performanceTabs");
  tabs.innerHTML = categories.map((category, index) =>
    `<button class="performance-tab${index === 0 ? " active" : ""}" type="button" role="tab" data-category="${category}">${category}</button>`
  ).join("");
  tabs.querySelectorAll(".performance-tab").forEach(tab => tab.addEventListener("click", () => {
    tabs.querySelectorAll(".performance-tab").forEach(item => item.classList.remove("active"));
    tab.classList.add("active");
    renderPerformance(tab.dataset.category);
  }));
}

function renderPerformance(category) {
  if (!cars.length) return;
  const items = cars.filter(car => car.category.includes(category));
  document.getElementById("performanceGrid").innerHTML = items.map(car => `
    <div class="col-md-6 col-xl-4">
      <article class="car-card">
        <div class="car-image-wrap" data-performance-id="${car.id}" role="button" tabindex="0">
          <img src="${car.image}" alt="${car.model}" loading="lazy"><span class="car-brand">${category}</span>
        </div>
        <div class="car-body">
          <h3>${car.model}</h3><div class="car-meta">${car.brand} · ${car.year}</div>
          <div class="car-footer mt-3"><strong class="car-price">${formatPrice(car.price)}</strong>
            <button class="details-btn" type="button" data-performance-id="${car.id}">View Details</button>
          </div>
        </div>
      </article>
    </div>`).join("");
  document.querySelectorAll("[data-performance-id]").forEach(element => {
    const open = () => openCarModal(Number(element.dataset.performanceId));
    element.addEventListener("click", open);
  });
}

function setupWarranty() {
  document.getElementById("warrantyGrid").innerHTML = warrantyData.map((item, index) => `
    <div class="col-md-6 col-xl-4">
      <article class="warranty-card">
        <div class="warranty-icon"><i class="fa-solid fa-shield-halved"></i></div>
        <h3>${item.brand}</h3><div class="warranty-duration">${item.duration}</div>
        <ul>${item.coverage.map(detail => `<li>${detail}</li>`).join("")}</ul>
        <small class="d-block mb-3 text-secondary">${item.conditions}</small>
        <button type="button" data-warranty="${index}">Learn More <i class="fa-solid fa-arrow-right"></i></button>
      </article>
    </div>`).join("");
  document.querySelectorAll("[data-warranty]").forEach(button => button.addEventListener("click", () => {
    const item = warrantyData[Number(button.dataset.warranty)];
    alert(`${item.brand} Warranty\n\nDuration: ${item.duration}\n\nCoverage:\n• ${item.coverage.join("\n• ")}\n\nConditions: ${item.conditions}\n\nActual warranty terms are subject to the manufacturer's official policy.`);
  }));
}

function setupFinanceCalculator() {
  const priceInput = document.getElementById("financePrice");
  const downInput = document.getElementById("downPayment");
  const durationInput = document.getElementById("loanDuration");
  function calculate() {
    const price = Math.max(0, Number(priceInput.value) || 0);
    const down = Math.min(price, Math.max(0, Number(downInput.value) || 0));
    const months = Number(durationInput.value);
    const principal = price - down;
    const annualRate = 0.14;
    const monthlyRate = annualRate / 12;
    const monthly = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
    document.getElementById("durationLabel").textContent = `${months} months`;
    document.getElementById("monthlyEstimate").textContent = Number.isFinite(monthly) ? `Rs ${Math.round(monthly).toLocaleString("en-PK")}` : "Rs 0";
  }
  [priceInput, downInput, durationInput].forEach(input => input.addEventListener("input", calculate));
  calculate();
  document.getElementById("applyFinance").addEventListener("click", () => {
    document.getElementById("contact").scrollIntoView({behavior:"smooth"});
    document.getElementById("subject").value = "Finance application enquiry";
  });
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }
    document.getElementById("formSuccess").classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
  });
  ["fullName","email","phone","subject","message"].forEach(id => {
    document.getElementById(id).addEventListener("input", () => document.getElementById("formSuccess").classList.add("d-none"));
  });
}

function setupGallery() {
  document.getElementById("galleryGrid").innerHTML = galleryItems.map(([src, alt]) =>
    `<button class="gallery-item" type="button" data-gallery-src="${src}" data-gallery-alt="${alt}"><img src="${src}" alt="${alt}" loading="lazy"></button>`
  ).join("");
  document.querySelectorAll("[data-gallery-src]").forEach(item => item.addEventListener("click", () => {
    const image = document.getElementById("lightboxImage");
    image.src = item.dataset.gallerySrc;
    image.alt = item.dataset.galleryAlt;
    bootstrap.Modal.getOrCreateInstance(document.getElementById("lightboxModal")).show();
  }));
}
