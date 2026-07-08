const STORAGE_KEY = "mural-juca-hotspots-v1";
const URL_KEY = "mural-juca-public-url";
const ID_KEY = "mural-juca-id";

const defaultPeople = [
  {
    id: "charles-chaplin",
    name: "Charles Chaplin",
    category: "Cine",
    bio: "Actor, director y compositor británico. Su personaje Charlot convirtió el humor físico en una mirada crítica sobre la pobreza, el trabajo y la desigualdad.",
    x: 9.4,
    y: 16.4
  },
  {
    id: "che-guevara",
    name: "Ernesto Che Guevara",
    category: "Historia latinoamericana",
    bio: "Médico, guerrillero y figura central de la Revolución Cubana. Su imagen quedó asociada a luchas políticas y debates sobre justicia social en América Latina.",
    x: 38.5,
    y: 10.5
  },
  {
    id: "mahatma-gandhi",
    name: "Mahatma Gandhi",
    category: "Derechos civiles",
    bio: "Líder del movimiento de independencia de la India. Defendió la resistencia no violenta como herramienta política y ética.",
    x: 16.2,
    y: 63.5
  },
  {
    id: "frida-kahlo",
    name: "Frida Kahlo",
    category: "Arte",
    bio: "Pintora mexicana reconocida por sus autorretratos y por una obra atravesada por identidad, dolor, política y cultura popular.",
    x: 35.0,
    y: 70.4
  },
  {
    id: "albert-einstein",
    name: "Albert Einstein",
    category: "Ciencia",
    bio: "Físico teórico que transformó la comprensión del espacio, el tiempo y la energía. Su teoría de la relatividad marcó la ciencia del siglo XX.",
    x: 51.2,
    y: 67.6
  },
  {
    id: "karl-marx",
    name: "Karl Marx",
    category: "Pensamiento político",
    bio: "Filósofo, economista y periodista. Analizó el capitalismo y su obra influyó en movimientos políticos, sindicales e intelectuales de todo el mundo.",
    x: 70.0,
    y: 50.5
  },
  {
    id: "eva-peron",
    name: "Eva Perón",
    category: "Historia argentina",
    bio: "Dirigente política argentina. Impulsó derechos sociales y laborales, y fue una figura clave en la incorporación política de sectores populares.",
    x: 76.0,
    y: 78.2
  },
  {
    id: "mafalda",
    name: "Mafalda",
    category: "Cultura popular",
    bio: "Personaje creado por Quino. Desde la historieta cuestionó la injusticia, la guerra, la política y el mundo adulto con humor e inteligencia.",
    x: 83.4,
    y: 91.4
  },
  {
    id: "mercedes-sosa",
    name: "Mercedes Sosa",
    category: "Música",
    bio: "Cantante argentina conocida como la voz de América Latina. Su repertorio acercó folklore, poesía y compromiso social a varias generaciones.",
    x: 75.4,
    y: 35.4
  },
  {
    id: "rodolfo-walsh",
    name: "Rodolfo Walsh",
    category: "Periodismo",
    bio: "Escritor y periodista argentino. Su obra unió investigación, literatura y denuncia política, especialmente frente a la violencia estatal.",
    x: 65.9,
    y: 66.1
  },
  {
    id: "julio-cortazar",
    name: "Julio Cortázar",
    category: "Literatura",
    bio: "Escritor argentino, autor de Rayuela y cuentos fundamentales. Renovó la narrativa en español con juego, experimentación y sensibilidad política.",
    x: 48.0,
    y: 15.6
  },
  {
    id: "maria-elena-walsh",
    name: "María Elena Walsh",
    category: "Literatura y música",
    bio: "Poeta, compositora y escritora argentina. Su obra para infancias y adultos combinó imaginación, humor y crítica social.",
    x: 88.8,
    y: 64.8
  }
];

const stage = document.getElementById("muralStage");
const hotspotsEl = document.getElementById("hotspots");
const drawer = document.getElementById("drawer");
const personCategory = document.getElementById("personCategory");
const personName = document.getElementById("personName");
const personBio = document.getElementById("personBio");
const closeDrawer = document.getElementById("closeDrawer");
const editToggle = document.getElementById("editToggle");
const qrToggle = document.getElementById("qrToggle");
const qrPanel = document.getElementById("qrPanel");
const qrImage = document.getElementById("qrImage");
const publicUrl = document.getElementById("publicUrl");
const saveUrl = document.getElementById("saveUrl");
const copyLink = document.getElementById("copyLink");
const activeUrl = document.getElementById("activeUrl");
const editorPanel = document.getElementById("editorPanel");
const form = document.getElementById("personForm");
const personId = document.getElementById("personId");
const nameInput = document.getElementById("nameInput");
const categoryInput = document.getElementById("categoryInput");
const bioInput = document.getElementById("bioInput");
const xInput = document.getElementById("xInput");
const yInput = document.getElementById("yInput");
const deletePoint = document.getElementById("deletePoint");

let people = loadPeople();
let editing = false;
let selectedId = people[0]?.id || "";

ensureUniqueUrl();
renderHotspots();
updateQr();
fillForm(selectedId);

function loadPeople() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return defaultPeople;
  try {
    return JSON.parse(saved);
  } catch {
    return defaultPeople;
  }
}

function savePeople() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(people));
}

function ensureUniqueUrl() {
  let id = new URLSearchParams(window.location.search).get("mural");
  if (!id) {
    id = localStorage.getItem(ID_KEY) || crypto.randomUUID();
    localStorage.setItem(ID_KEY, id);
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("mural", id);
    history.replaceState(null, "", nextUrl);
  }
}

function getShareUrl() {
  const saved = localStorage.getItem(URL_KEY);
  if (saved) {
    const url = new URL(saved);
    const id = new URLSearchParams(window.location.search).get("mural") || localStorage.getItem(ID_KEY);
    url.searchParams.set("mural", id);
    return url.toString();
  }
  return window.location.href;
}

function updateQr() {
  const shareUrl = getShareUrl();
  activeUrl.textContent = shareUrl;
  publicUrl.value = localStorage.getItem(URL_KEY) || "";
  qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=360x360&data=${encodeURIComponent(shareUrl)}`;
}

function renderHotspots() {
  hotspotsEl.innerHTML = "";
  people.forEach((person, index) => {
    const button = document.createElement("button");
    button.className = "hotspot";
    button.type = "button";
    button.style.left = `${person.x}%`;
    button.style.top = `${person.y}%`;
    button.textContent = index + 1;
    button.setAttribute("aria-label", `Ver información de ${person.name}`);
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      selectPerson(person.id);
    });
    hotspotsEl.appendChild(button);
  });
}

function selectPerson(id) {
  const person = people.find((item) => item.id === id);
  if (!person) return;
  selectedId = id;
  personCategory.textContent = person.category || "Persona del mural";
  personName.textContent = person.name;
  personBio.textContent = person.bio;
  drawer.hidden = false;
  fillForm(id);
}

function fillForm(id) {
  const person = people.find((item) => item.id === id);
  if (!person) return;
  personId.value = person.id;
  nameInput.value = person.name;
  categoryInput.value = person.category || "";
  bioInput.value = person.bio;
  xInput.value = person.x;
  yInput.value = person.y;
}

editToggle.addEventListener("click", () => {
  editing = !editing;
  document.body.classList.toggle("editing", editing);
  editorPanel.hidden = !editing;
  editToggle.textContent = editing ? "Salir de edición" : "Editar puntos";
});

qrToggle.addEventListener("click", () => {
  qrPanel.hidden = !qrPanel.hidden;
});

closeDrawer.addEventListener("click", () => {
  drawer.hidden = true;
});

stage.addEventListener("click", (event) => {
  if (!editing) return;
  const rect = stage.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;
  const id = `persona-${Date.now()}`;
  const person = {
    id,
    name: "Nueva persona",
    category: "Categoría",
    bio: "Escribí una descripción breve.",
    x: Number(x.toFixed(1)),
    y: Number(y.toFixed(1))
  };
  people.push(person);
  savePeople();
  renderHotspots();
  selectPerson(id);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const index = people.findIndex((item) => item.id === personId.value);
  if (index === -1) return;
  people[index] = {
    id: personId.value,
    name: nameInput.value.trim(),
    category: categoryInput.value.trim(),
    bio: bioInput.value.trim(),
    x: Number(xInput.value),
    y: Number(yInput.value)
  };
  savePeople();
  renderHotspots();
  selectPerson(personId.value);
});

deletePoint.addEventListener("click", () => {
  if (!personId.value) return;
  people = people.filter((item) => item.id !== personId.value);
  savePeople();
  renderHotspots();
  selectPerson(people[0]?.id);
});

saveUrl.addEventListener("click", () => {
  const value = publicUrl.value.trim();
  if (value) {
    localStorage.setItem(URL_KEY, value);
  } else {
    localStorage.removeItem(URL_KEY);
  }
  updateQr();
});

copyLink.addEventListener("click", async () => {
  await navigator.clipboard.writeText(getShareUrl());
  copyLink.textContent = "Copiado";
  setTimeout(() => {
    copyLink.textContent = "Copiar enlace";
  }, 1200);
});
