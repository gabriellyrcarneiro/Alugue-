const neighborhoods = [
  {
    name: "Alto do Cruzeiro",
    cue: "acessos locais, ruas residenciais e vista mais alta da cidade",
  },
  {
    name: "Asa Branca",
    cue: "rotina de bairro, comércios de apoio e caminhos para a área central",
  },
  {
    name: "Barra de Dois Irmãos",
    cue: "perfil mais tranquilo, espaços abertos e circulação para comunidades vizinhas",
  },
  {
    name: "Belém",
    cue: "ruas conhecidas, pequenos serviços e facilidade para chegar ao Centro",
  },
  {
    name: "Centro",
    cue: "feira, bancos, escolas, transporte e serviços essenciais por perto",
  },
  {
    name: "Chã Alegre",
    cue: "ambiente residencial, movimento moderado e acesso a vias de Paudalho",
  },
  {
    name: "Chã de Conselho",
    cue: "perfil familiar, ruas de moradia e boa conexão com localidades próximas",
  },
  {
    name: "Chã de Cruz",
    cue: "comunidade tradicional, pontos de apoio e rotina tranquila",
  },
  {
    name: "Chã de Pinheiro",
    cue: "moradia sossegada, áreas verdes no entorno e acesso para deslocamentos diários",
  },
  {
    name: "Desterro",
    cue: "ruas residenciais, vizinhança calma e serviços básicos no entorno",
  },
  {
    name: "Distrito Nova Guadalajara",
    cue: "perfil de distrito, casas mais amplas e boa opção para famílias",
  },
  {
    name: "Guadalajara",
    cue: "bairro estruturado, comércio local e boa circulação para trabalho e estudo",
  },
  {
    name: "Mussurepe",
    cue: "rotina reservada, espaço para quintal e clima de localidade interiorana",
  },
  {
    name: "Primavera",
    cue: "ruas movimentadas, acesso prático e opções para quem quer morar perto de tudo",
  },
  {
    name: "Rosarinho",
    cue: "moradia familiar, serviços próximos e deslocamento simples para o Centro",
  },
  {
    name: "Santa Mônica",
    cue: "área residencial, ruas de convivência e boa opção para casal ou família",
  },
  {
    name: "Santa Tereza",
    cue: "bairro conhecido, apoio de comércio local e rotas para outras áreas da cidade",
  },
  {
    name: "Tancredo Neves",
    cue: "facilidade para serviços, escolas e rotina urbana de Paudalho",
  },
  {
    name: "Vila Chã de Cruz",
    cue: "localidade compacta, vizinhança próxima e atmosfera de vila",
  },
  {
    name: "Centro / Geral",
    cue: "região geral do município, com acesso flexível a serviços e deslocamentos",
  },
];

const imagePool = [
  "assets/house-1.png",
  "assets/house-2.png",
  "assets/house-3.png",
  "assets/house-4.png",
  "assets/house-5.png",
  "assets/house-6.png",
  "assets/house-7.png",
  "assets/house-8.png",
];

const titles = [
  "Casa Varanda Boa",
  "Casa Jardim Claro",
  "Casa Familiar",
  "Casa Sol da Manhã",
  "Casa Quintal Livre",
  "Casa Rua Tranquila",
  "Casa Patio Aberto",
  "Casa Aconchego",
];

const amenityCycle = [
  ["Quintal", "Área de serviço", "Varanda"],
  ["Garagem", "Cozinha ampla", "Rua calma"],
  ["Aceita pet", "Sala arejada", "Perto de escola"],
  ["Portão individual", "Lavanderia", "Perto de comércio"],
  ["Quintal", "Garagem", "Espaço para rede"],
  ["Área coberta", "Aceita pet", "Banheiro social"],
];

const PRICE_MIN = 650;
const PRICE_MAX = 1000;
const priceSteps = Array.from(
  { length: (PRICE_MAX - PRICE_MIN) / 50 + 1 },
  (_, index) => PRICE_MIN + index * 50
);

const properties = neighborhoods.flatMap((neighborhood, neighborhoodIndex) => {
  return [0, 1].map((variant) => {
    const sequence = neighborhoodIndex * 2 + variant + 1;
    const bedrooms = variant === 0 ? 2 + (neighborhoodIndex % 2) : 1 + ((neighborhoodIndex + 2) % 4);
    const bathrooms = bedrooms >= 4 ? 2 : 1 + ((neighborhoodIndex + variant) % 2);
    const garage = (neighborhoodIndex + variant) % 3 === 0 ? 2 : (neighborhoodIndex + variant) % 2;
    const area = 54 + bedrooms * 18 + (neighborhoodIndex % 5) * 7 + variant * 9;
    const price = priceSteps[(sequence - 1) % priceSteps.length];
    const amenities = amenityCycle[(neighborhoodIndex + variant) % amenityCycle.length];
    const hasYard = amenities.includes("Quintal") || variant === 1;
    const petFriendly = amenities.includes("Aceita pet") || neighborhoodIndex % 4 === 0;

    return {
      id: `md-${String(sequence).padStart(2, "0")}`,
      code: `MD${String(sequence).padStart(3, "0")}`,
      title: `${titles[(neighborhoodIndex + variant) % titles.length]} ${variant + 1}`,
      neighborhood: neighborhood.name,
      locality: neighborhood.cue,
      price,
      bedrooms,
      bathrooms,
      garage,
      area,
      hasYard,
      petFriendly,
      image: imagePool[(neighborhoodIndex + variant) % imagePool.length],
      amenities: buildAmenities(amenities, garage, hasYard, petFriendly),
      description:
        variant === 0
          ? `Casa arejada em ${neighborhood.name}, indicada para quem quer uma rotina prática com ${neighborhood.cue}. Ambientes bem distribuídos, área de serviço reservada e fachada de fácil manutenção.`
          : `Opção confortável em ${neighborhood.name}, boa para família que busca ${neighborhood.cue}. Planta simples de circular, cozinha funcional e espaço externo para o dia a dia.`,
    };
  });
});

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

const state = {
  search: "",
  neighborhood: "todos",
  maxPrice: PRICE_MAX,
  minBedrooms: "todos",
  garage: false,
  yard: false,
  pet: false,
  sort: "recomendadas",
};

const elements = {
  grid: document.querySelector("#property-grid"),
  neighborhoodFilter: document.querySelector("#neighborhood-filter"),
  priceFilter: document.querySelector("#price-filter"),
  priceValue: document.querySelector("#price-value"),
  bedroomFilter: document.querySelector("#bedroom-filter"),
  garageFilter: document.querySelector("#garage-filter"),
  yardFilter: document.querySelector("#yard-filter"),
  petFilter: document.querySelector("#pet-filter"),
  sortFilter: document.querySelector("#sort-filter"),
  resetFilters: document.querySelector("#reset-filters"),
  searchInput: document.querySelector("#search-input"),
  quickSearch: document.querySelector("#quick-search"),
  resultCount: document.querySelector("#result-count"),
  activeFilterText: document.querySelector("#active-filter-text"),
  totalHomes: document.querySelector("#total-homes"),
  averagePrice: document.querySelector("#average-price"),
  favoriteCount: document.querySelector("#favorite-count"),
  neighborhoodList: document.querySelector("#neighborhood-list"),
  propertyModal: document.querySelector("#property-modal"),
  modalBody: document.querySelector("#modal-body"),
  closeModal: document.querySelector(".close-modal"),
  shortlistModal: document.querySelector("#shortlist-modal"),
  shortlistBody: document.querySelector("#shortlist-body"),
  closeShortlist: document.querySelector(".close-shortlist"),
  openShortlist: document.querySelector("#open-shortlist"),
  contactSettings: document.querySelector("#contact-settings"),
  ownerPhone: document.querySelector("#owner-phone"),
  phoneStatus: document.querySelector("#phone-status"),
  toast: document.querySelector("#toast"),
};

let favorites = loadFavorites();
let toastTimer = 0;

initialize();

function initialize() {
  populateNeighborhoodFilter();
  renderNeighborhoods();
  renderStats();
  restoreOwnerPhone();
  bindEvents();
  renderProperties();
}

function buildAmenities(seed, garage, hasYard, petFriendly) {
  const amenities = new Set(seed);
  if (garage > 0) amenities.add("Garagem");
  if (hasYard) amenities.add("Quintal");
  if (petFriendly) amenities.add("Aceita pet");
  return Array.from(amenities).slice(0, 5);
}

function populateNeighborhoodFilter() {
  neighborhoods.forEach(({ name }) => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    elements.neighborhoodFilter.appendChild(option);
  });
}

function bindEvents() {
  elements.quickSearch.addEventListener("submit", (event) => {
    event.preventDefault();
    state.search = elements.searchInput.value.trim();
    renderProperties();
    document.querySelector("#imoveis").scrollIntoView({ behavior: "smooth" });
  });

  elements.searchInput.addEventListener("input", () => {
    state.search = elements.searchInput.value.trim();
    renderProperties();
  });

  elements.neighborhoodFilter.addEventListener("change", () => {
    state.neighborhood = elements.neighborhoodFilter.value;
    renderProperties();
  });

  elements.priceFilter.addEventListener("input", () => {
    state.maxPrice = Number(elements.priceFilter.value);
    renderProperties();
  });

  elements.bedroomFilter.addEventListener("change", (event) => {
    if (event.target.name === "bedrooms") {
      state.minBedrooms = event.target.value;
      renderProperties();
    }
  });

  elements.garageFilter.addEventListener("change", () => {
    state.garage = elements.garageFilter.checked;
    renderProperties();
  });

  elements.yardFilter.addEventListener("change", () => {
    state.yard = elements.yardFilter.checked;
    renderProperties();
  });

  elements.petFilter.addEventListener("change", () => {
    state.pet = elements.petFilter.checked;
    renderProperties();
  });

  elements.sortFilter.addEventListener("change", () => {
    state.sort = elements.sortFilter.value;
    renderProperties();
  });

  elements.resetFilters.addEventListener("click", resetFilters);

  elements.grid.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const property = findProperty(button.dataset.id);
    if (!property) return;

    if (button.dataset.action === "details") {
      openPropertyModal(property);
    }

    if (button.dataset.action === "favorite") {
      toggleFavorite(property.id);
    }

    if (button.dataset.action === "contact") {
      startContact(property);
    }
  });

  elements.closeModal.addEventListener("click", () => elements.propertyModal.close());
  elements.propertyModal.addEventListener("click", closeDialogOnBackdrop);
  elements.propertyModal.addEventListener("close", syncModalState);

  elements.openShortlist.addEventListener("click", openShortlistModal);
  elements.closeShortlist.addEventListener("click", () => elements.shortlistModal.close());
  elements.shortlistModal.addEventListener("click", closeDialogOnBackdrop);
  elements.shortlistModal.addEventListener("close", syncModalState);
  elements.shortlistBody.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const property = findProperty(button.dataset.id);
    if (button.dataset.action === "details" && property) openPropertyModal(property);
    if (button.dataset.action === "remove") toggleFavorite(button.dataset.id);
  });

  elements.contactSettings.addEventListener("submit", (event) => {
    event.preventDefault();
    const phone = elements.ownerPhone.value.replace(/\D/g, "");
    localStorage.setItem("mariaDeusaPhone", phone);
    updatePhoneStatus(phone ? "Número salvo para abrir o WhatsApp." : "Número removido.");
  });
}

function resetFilters() {
  state.search = "";
  state.neighborhood = "todos";
  state.maxPrice = PRICE_MAX;
  state.minBedrooms = "todos";
  state.garage = false;
  state.yard = false;
  state.pet = false;
  state.sort = "recomendadas";

  elements.searchInput.value = "";
  elements.neighborhoodFilter.value = "todos";
  elements.priceFilter.value = String(PRICE_MAX);
  elements.garageFilter.checked = false;
  elements.yardFilter.checked = false;
  elements.petFilter.checked = false;
  elements.sortFilter.value = "recomendadas";
  document.querySelector('input[name="bedrooms"][value="todos"]').checked = true;

  renderProperties();
}

function renderStats() {
  const average =
    properties.reduce((total, property) => total + property.price, 0) / properties.length;
  elements.totalHomes.textContent = String(properties.length);
  elements.averagePrice.textContent = currency.format(average);
  renderFavoriteCount();
}

function renderFavoriteCount() {
  elements.favoriteCount.textContent = String(favorites.length);
}

function renderNeighborhoods() {
  elements.neighborhoodList.innerHTML = neighborhoods
    .map(({ name, cue }) => {
      const homes = properties.filter((property) => property.neighborhood === name);
      const minPrice = Math.min(...homes.map((home) => home.price));
      return `
        <article class="neighborhood-item">
          <strong>${name}</strong>
          <span>2 casas a partir de ${currency.format(minPrice)}. ${capitalize(cue)}.</span>
        </article>
      `;
    })
    .join("");
}

function renderProperties() {
  elements.priceValue.textContent = currency.format(state.maxPrice);
  const filtered = getFilteredProperties();
  elements.resultCount.textContent = String(filtered.length);
  elements.activeFilterText.textContent = buildActiveText(filtered.length);

  if (!filtered.length) {
    elements.grid.innerHTML = `
      <div class="empty-state">
        <h3>Nenhuma casa encontrada</h3>
        <p>Tente diminuir os filtros ou buscar por outro bairro de Paudalho.</p>
      </div>
    `;
    return;
  }

  elements.grid.innerHTML = filtered.map(renderPropertyCard).join("");
}

function getFilteredProperties() {
  const query = normalize(state.search);
  const minBedrooms = state.minBedrooms === "todos" ? 0 : Number(state.minBedrooms);

  const filtered = properties.filter((property) => {
    const searchable = normalize(
      `${property.title} ${property.neighborhood} ${property.description} ${property.amenities.join(" ")}`
    );
    return (
      (!query || searchable.includes(query)) &&
      (state.neighborhood === "todos" || property.neighborhood === state.neighborhood) &&
      property.price <= state.maxPrice &&
      property.bedrooms >= minBedrooms &&
      (!state.garage || property.garage > 0) &&
      (!state.yard || property.hasYard) &&
      (!state.pet || property.petFriendly)
    );
  });

  return sortProperties(filtered);
}

function sortProperties(list) {
  const sorted = [...list];
  if (state.sort === "menor-preco") sorted.sort((a, b) => a.price - b.price);
  if (state.sort === "maior-preco") sorted.sort((a, b) => b.price - a.price);
  if (state.sort === "maior-area") sorted.sort((a, b) => b.area - a.area);
  if (state.sort === "recomendadas") {
    sorted.sort((a, b) => {
      const scoreA = Number(a.garage > 0) + Number(a.hasYard) + Number(a.petFriendly);
      const scoreB = Number(b.garage > 0) + Number(b.hasYard) + Number(b.petFriendly);
      return scoreB - scoreA || a.price - b.price;
    });
  }
  return sorted;
}

function renderPropertyCard(property) {
  const favorite = favorites.includes(property.id);
  return `
    <article class="property-card">
      <div class="property-media">
        <img
          src="${property.image}"
          alt="Fachada representativa de ${property.title} em ${property.neighborhood}"
          loading="lazy"
          onerror="this.style.display='none'"
        />
        <div class="badge-row">
          <span class="badge">${property.code}</span>
          <span class="price-pill">${currency.format(property.price)}/mês</span>
        </div>
      </div>
      <div class="property-body">
        <div class="property-title-row">
          <h3>${property.title}</h3>
          <button
            class="icon-button favorite-button ${favorite ? "is-active" : ""}"
            type="button"
            data-action="favorite"
            data-id="${property.id}"
            aria-label="${favorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}"
          >
            ${favorite ? "♥" : "♡"}
          </button>
        </div>
        <p class="location-line">${property.neighborhood}, Paudalho - PE</p>
        <p class="property-description">${property.description}</p>
        ${renderFeatureList(property)}
        <div class="tag-list">${property.amenities.map((item) => `<span>${item}</span>`).join("")}</div>
        <div class="card-actions">
          <button class="button button-secondary" type="button" data-action="details" data-id="${property.id}">
            Detalhes
          </button>
          <button class="button button-dark" type="button" data-action="contact" data-id="${property.id}">
            Tenho interesse
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderFeatureList(property) {
  return `
    <ul class="feature-list" aria-label="Características principais">
      <li><strong>${property.bedrooms}</strong><span>quartos</span></li>
      <li><strong>${property.bathrooms}</strong><span>banh.</span></li>
      <li><strong>${property.garage}</strong><span>vagas</span></li>
      <li><strong>${property.area}m²</strong><span>área</span></li>
    </ul>
  `;
}

function buildActiveText(count) {
  const parts = [];
  if (state.search) parts.push(`busca "${state.search}"`);
  if (state.neighborhood !== "todos") parts.push(state.neighborhood);
  if (state.maxPrice < PRICE_MAX) parts.push(`até ${currency.format(state.maxPrice)}`);
  if (state.minBedrooms !== "todos") parts.push(`${state.minBedrooms}+ quartos`);
  if (state.garage) parts.push("com garagem");
  if (state.yard) parts.push("com quintal");
  if (state.pet) parts.push("aceita pet");

  if (!parts.length) return "Mostrando todas as opções em Paudalho.";
  return `${count} resultado(s) para ${parts.join(", ")}.`;
}

function openPropertyModal(property) {
  elements.modalBody.innerHTML = `
    <div class="modal-layout">
      <div class="modal-image">
        <img
          src="${property.image}"
          alt="Imagem representativa de ${property.title}"
          onerror="this.style.display='none'"
        />
      </div>
      <div class="modal-info">
        <div>
          <p class="eyebrow">${property.code}</p>
          <h2 id="modal-title">${property.title}</h2>
          <div class="modal-price">${currency.format(property.price)}/mês</div>
        </div>
        <p>${property.description}</p>
        <ul class="detail-list">
          <li><span>Bairro</span><strong>${property.neighborhood}</strong></li>
          <li><span>Localidade</span><strong>${property.locality}</strong></li>
          <li><span>Quartos</span><strong>${property.bedrooms}</strong></li>
          <li><span>Banheiros</span><strong>${property.bathrooms}</strong></li>
          <li><span>Garagem</span><strong>${property.garage} vaga(s)</strong></li>
          <li><span>Área</span><strong>${property.area}m²</strong></li>
          <li><span>Pet</span><strong>${property.petFriendly ? "Aceita" : "Consultar"}</strong></li>
        </ul>
        <div class="tag-list">${property.amenities.map((item) => `<span>${item}</span>`).join("")}</div>
        <button class="button button-dark" type="button" onclick="startContactById('${property.id}')">
          Falar com Maria Deusa
        </button>
      </div>
    </div>
  `;
  showDialog(elements.propertyModal);
}

function openShortlistModal() {
  renderShortlist();
  showDialog(elements.shortlistModal);
}

function renderShortlist() {
  const favoriteHomes = favorites.map(findProperty).filter(Boolean);

  if (!favoriteHomes.length) {
    elements.shortlistBody.innerHTML = `
      <div class="empty-state">
        <h3>Nenhuma favorita ainda</h3>
        <p>Marque o coração nos imóveis para comparar suas melhores opções.</p>
      </div>
    `;
    return;
  }

  elements.shortlistBody.innerHTML = `
    <div class="shortlist-list">
      ${favoriteHomes
        .map(
          (property) => `
            <article class="shortlist-item">
              <img src="${property.image}" alt="${property.title}" onerror="this.style.display='none'" />
              <div>
                <h3>${property.title}</h3>
                <p>${property.neighborhood} • ${currency.format(property.price)}/mês • ${property.bedrooms} quartos</p>
              </div>
              <div class="card-actions">
                <button class="button button-secondary" type="button" data-action="details" data-id="${property.id}">Detalhes</button>
                <button class="button button-dark" type="button" data-action="remove" data-id="${property.id}">Remover</button>
              </div>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function toggleFavorite(propertyId) {
  if (favorites.includes(propertyId)) {
    favorites = favorites.filter((id) => id !== propertyId);
    showToast("Casa removida das favoritas.");
  } else {
    favorites = [...favorites, propertyId];
    showToast("Casa adicionada às favoritas.");
  }

  localStorage.setItem("mariaDeusaFavorites", JSON.stringify(favorites));
  renderFavoriteCount();
  renderProperties();
  if (elements.shortlistModal.open) renderShortlist();
}

function startContactById(propertyId) {
  const property = findProperty(propertyId);
  if (property) startContact(property);
}

function startContact(property) {
  const message = `Olá, Maria Deusa! Tenho interesse na ${property.title} (${property.code}), em ${property.neighborhood}, Paudalho - PE, pelo valor de ${currency.format(property.price)}/mês. Gostaria de saber disponibilidade e marcar uma visita.`;
  const phone = localStorage.getItem("mariaDeusaPhone") || "";
  const normalizedPhone = normalizePhone(phone);

  if (normalizedPhone.length >= 12) {
    window.open(`https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`, "_blank");
    showToast("Abrindo conversa no WhatsApp.");
    return;
  }

  copyText(message);
  showToast("Mensagem copiada. Salve o WhatsApp de Maria Deusa para abrir direto.");
}

function normalizePhone(phone) {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "";
  return digits.startsWith("55") ? digits : `55${digits}`;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    document.body.removeChild(helper);
  }
}

function restoreOwnerPhone() {
  const phone = localStorage.getItem("mariaDeusaPhone") || "";
  elements.ownerPhone.value = phone;
  if (phone) updatePhoneStatus("Número salvo para abrir o WhatsApp.");
}

function updatePhoneStatus(message) {
  elements.phoneStatus.textContent = message;
  showToast(message);
}

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem("mariaDeusaFavorites") || "[]");
    return Array.isArray(saved) ? saved.filter((id) => properties.some((item) => item.id === id)) : [];
  } catch {
    return [];
  }
}

function findProperty(propertyId) {
  return properties.find((property) => property.id === propertyId);
}

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function showDialog(dialog) {
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
    document.body.classList.add("modal-open");
  }
}

function closeDialogOnBackdrop(event) {
  if (event.target === event.currentTarget) {
    event.currentTarget.close();
  }
}

function syncModalState() {
  if (!elements.propertyModal.open && !elements.shortlistModal.open) {
    document.body.classList.remove("modal-open");
  }
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 2800);
}

window.startContactById = startContactById;
