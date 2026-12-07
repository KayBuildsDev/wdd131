// Units: height & diameter in feet, wetMass in kg, thrust in pounds, payloadLEO in metric tons
const rockets = [
  // 1. R-7 / SOYUZ FAMILY
  {
    id: "soyuz",
    name: "R-7 / Soyuz",
    category: "legendary",
    image: "images/soyuz.webp",
    family: "R-7",
    builder: "OKB-1 / Progress Rocket Space Centre",
    country: "Soviet Union / Russia",
    status: "Flying",

    firstLaunch: 1957,
    lastLaunch: null,

    launches: 2028,
    successfulLaunches: 1905,
    crewedFlights: 165,
    astronautsCarried: 243,

    height: 152,
    diameter: 9.7,
    stages: 3,

    wetMass: 312000,
    thrust: 1020000,
    payloadLEO: 8.2, 
    propulsion:"RP-1 Kerosene / Liquid Oxygen",

    fact: "The R-7 family launched Sputnik, the first artificial satellite, and carried Yuri Gagarin, the first human into space.",
    note: "Launch and crew counts are best estimates because the Soviet Union kept many early launches secret, and sources count them differently.",
  },

  // 2. SATURN V
  {
    id: "saturn-v",
    name: "Saturn V",
    category: "legendary",
    image: "images/saturn_v.webp",
    family: "Saturn",
    builder: "NASA / Boeing / North American Aviation",
    country: "United States",
    status: "Retired",

    firstLaunch: 1967,
    lastLaunch: 1973,

    launches: 13,
    successfulLaunches: 13,
    crewedFlights: 10,
    astronautsCarried: 26,

    height: 363,
    diameter: 33,
    stages: 3,

    wetMass: 2800000,
    thrust: 7600000,
    payloadLEO: 118,

    propulsion:"RP-1 Kerosene / Liquid Oxygen, Liquid Hydrogen / Liquid Oxygen",

    fact: "Saturn V carried humans to the Moon and launched all six successful Apollo lunar landing missions.",
    
   },

  // 3. SPACE SHUTTLE
  {
    id: "space-shuttle",
    name: "Space Shuttle",
    category: "legendary",
    image: "images/space_shuttle.webp",
    family: "Space Transportation System",
    builder: "NASA / Rockwell International",
    country: "United States",
    status: "Retired",

    firstLaunch: 1981,
    lastLaunch: 2011,

    launches: 135,
    successfulLaunches: 133,
    crewedFlights: 135,
    astronautsCarried: 355,

    height: 184,
    diameter: null,
    stages: 2,

    wetMass: 2040000,
    thrust: 7145000,
    payloadLEO: 24.4,

    propulsion: "Solid Rocket Boosters, Liquid Hydrogen / Liquid Oxygen",

    fact: "The Space Shuttle was the first reusable orbital spacecraft and helped build the International Space Station.",
    
  },


  // 4. FALCON 9
  {
    id: "falcon-9",
    name: "Falcon 9",
    category: "legendary",
    image: "images/falcon_9.webp",
    family: "Falcon",
    builder: "SpaceX",
    country: "United States",
    status: "Flying",

    firstLaunch: 2010,
    lastLaunch: null,

    launches: 707,
    successfulLaunches: 704,
    crewedFlights: 22,
    astronautsCarried: 77,

    height: 230,
    diameter: 12.1,
    stages: 2,

    wetMass: 549054,
    thrust: 1700000,
    payloadLEO: 22.8,

    propulsion: "RP-1 Kerosene / Liquid Oxygen",

    fact: "Falcon 9 made rocket boosters reusable by landing them back on Earth so they could fly again.",
    
  },

  // 5. TITAN II GLV
  {
    id: "titan-ii",
    name: "Titan II GLV",
    category: "legendary",
    image: "images/titan_ii.webp",
    family: "Titan",
    builder: "Martin Marietta",
    country: "United States",
    status: "Retired",

    firstLaunch: 1964,
    lastLaunch: 1966,

    launches: 12,
    successfulLaunches: 12,
    crewedFlights: 10,
    astronautsCarried: 16,

    height: 90,
    diameter: 10,
    stages: 2,

    wetMass: 154000,
    thrust: 430000,
    payloadLEO: 3.6,

    propulsion: "Aerozine 50 / Nitrogen Tetroxide",

    fact: "Titan II carried Gemini astronauts who practiced spacewalking, docking spacecraft and other skills needed to reach the Moon.",
    
  },

// 6. SLS (Space Launch System)
{
  id: "sls",
  name: "Space Launch System (SLS)",
  category: "rising",
  image: "images/sls.webp",
  family: "Space Launch System",
  builder: "NASA / Boeing / Northrop Grumman / L3Harris",
  country: "United States",
  status: "Flying",

  firstLaunch: 2022,
  lastLaunch: null,

  launches: 2,
  successfulLaunches: 2,
  crewedFlights: 1,
  astronautsCarried: 4,

  height: 322.4,
  diameter: 27.6,
  stages: 2,


  wetMass: 2604000,
  thrust: 8800000,
  payloadLEO: 95,

  propulsion:"Liquid Hydrogen / Liquid Oxygen (RS-25 engines), Solid Rocket Propellant (Five-Segment Boosters), Liquid Hydrogen / Liquid Oxygen (ICPS Upper Stage)",

  fact: "SLS is powerful enough to send astronauts around the Moon, helping humanity prepare to return to the lunar surface.",

},

  // 7. ATLAS LV-3B
  {
    id: "atlas-lv3b",
    name: "Atlas LV-3B",
    category: "honorable",
    image: "images/atlas.webp",
    family: "Atlas",
    builder: "Convair",
    country: "United States",
    status: "Retired",

    firstLaunch: 1960,
    lastLaunch: 1963,

    launches: 9,
    successfulLaunches: 7,
    crewedFlights: 4,
    astronautsCarried: 4,

    height: 94,
    diameter: 10,
    stages: 1.5,

    wetMass: 120000,
    thrust: 341130,
    payloadLEO: 1.36,

    propulsion: "RP-1 Kerosene / Liquid Oxygen",

    fact: "Atlas launched John Glenn, making him the first American to orbit Earth.",

  },


  // 8. LONG MARCH 2F/G
  {
    id: "long-march-2f",
    name: "Long March 2F/G",
    category: "honorable",
    image: "images/long_march.webp",
    family: "Long March",
    builder: "China Academy of Launch Vehicle Technology",
    country: "China",
    status: "Flying",

    firstLaunch: 1999,
    lastLaunch: null,

    launches: 30,
    successfulLaunches: 30,
    crewedFlights: 18,
    astronautsCarried: 32,

    height: 191,
    diameter: 11.2,
    stages: 2,

    wetMass: 464000,
    thrust: 1000000,
    payloadLEO: 8.399,

    propulsion:"Unsymmetrical Dimethylhydrazine (UDMH), Nitrogen Tetroxide (N2O4)",

    fact: "Long March 2F carried China's first astronaut into space and helps transport astronauts to China's space station.",
    note: "Numbers are best estimates because China does not publish every detail about its launches.",
  },

  // 9. STARSHIP / SUPER HEAVY
  {
    id: "starship",
    name: "Starship / Super Heavy",
    category: "rising",
    image: "images/starship.webp",
    family: "Starship",
    builder: "SpaceX",
    country: "United States",
    status: "Development",

    firstLaunch: 2023,
    lastLaunch: null,

    launches: 15,
    successfulLaunches: 10,
    crewedFlights: 0,
    astronautsCarried: 0,

    height: 408,
    diameter: 29.5,
    stages: 2,

    wetMass: 5533000,
    thrust: 21600000,
    payloadLEO: 100,

    propulsion: "Liquid Methane (CH4) / Liquid Oxygen (LOX)",

    fact: "Starship is being developed to carry people and supplies to the Moon and eventually Mars.",
  }
];

// ----- Favorites -----
let favorites = JSON.parse(localStorage.getItem("favoriteRockets")) || [];

function saveFavorites() {
    localStorage.setItem("favoriteRockets", JSON.stringify(favorites));
}

// ----- Rocket Cards -----
function createRocketCard(rocket) {
    // Retired rockets show their last year; rockets still flying show "today"
    let years;
    if (rocket.lastLaunch === null) {
        years = `${rocket.firstLaunch} – today`;
    } else {
        years = `${rocket.firstLaunch} – ${rocket.lastLaunch}`;
    }

    // Only some rockets have a note, so only add it when there is one
    let noteHTML = ``;
    if (rocket.note) {
        noteHTML = `<p class="note">${rocket.note}</p>`;
    }

    const isFavorite = favorites.includes(rocket.id);
    return `
        <article class="rocket-card">
            <img src="${rocket.image}" alt="${rocket.name} rocket" width="300" height="400" loading="lazy">
            <h3>${rocket.name}</h3>
            <div class="card-row">
                <p class="status">${rocket.status}</p>
                <button class="fav-button" data-id="${rocket.id}" aria-pressed="${isFavorite}" aria-label="Save ${rocket.name} as a favorite">${isFavorite ? `★` : `☆`}</button>
            </div>
            <ul class="rocket-stats">
                <li><strong>Years flown:</strong> ${years}</li>
                <li><strong>Height:</strong> ${rocket.height.toLocaleString()} ft</li>
                <li><strong>Liftoff thrust:</strong> ${rocket.thrust.toLocaleString()} lbs</li>
                <li><strong>Payload to orbit:</strong> ${rocket.payloadLEO} metric tons</li>
                <li><strong>Launches:</strong> ${rocket.launches.toLocaleString()}</li>
            </ul>
            <p>${rocket.fact}</p>
            ${noteHTML}
        </article>`;
}

// ----- Put each group of cards in its section -----
function displayRockets(rocketList) {
    const categories = ["legendary", "honorable", "rising"];

    categories.forEach((category) => {
        const container = document.querySelector(`#${category}`);
        const group = rocketList.filter((rocket) => rocket.category === category);
                if (group.length === 0) {
            container.innerHTML = `<p>No rockets in this group match your choices.</p>`;
        } else {
            container.innerHTML = group.map(createRocketCard).join(``);
        }
    });
}

displayRockets(rockets);

// ----- Filter and sort controls -----
const statusFilter = document.querySelector("#statusFilter");
const countryFilter = document.querySelector("#countryFilter");
const sortBy = document.querySelector("#sortBy");
let showingFavorites = false;

function updateRockets() {
    let list = rockets;

    if (statusFilter.value !== "all") {
        list = list.filter((rocket) => rocket.status === statusFilter.value);
    }

    if (countryFilter.value !== "all") {
        list = list.filter((rocket) => rocket.country === countryFilter.value);
    }
    
    if (showingFavorites) {
        list = list.filter((rocket) => favorites.includes(rocket.id));
    }

    if (sortBy.value !== "default") {
        const key = sortBy.value;
        list = [...list].sort((a, b) => b[key] - a[key]);
    }

    displayRockets(list);
}

statusFilter.addEventListener("change", updateRockets);
countryFilter.addEventListener("change", updateRockets);
sortBy.addEventListener("change", updateRockets);


// ----- Save or unsave a rocket when its star button is clicked -----
document.querySelector("main").addEventListener("click", (event) => {
    if (!event.target.classList.contains("fav-button")) {
        return;
    }

    const id = event.target.dataset.id;

    if (favorites.includes(id)) {
        favorites = favorites.filter((favoriteId) => favoriteId !== id);
    } else {
        favorites.push(id);
    }

    saveFavorites();
    updateRockets();
});

// ----- Functionality for Show only favorites, or show all again -----
const showFavoritesButton = document.querySelector("#showFavorites");

showFavoritesButton.addEventListener("click", () => {
    showingFavorites = !showingFavorites;
    showFavoritesButton.setAttribute("aria-pressed", `${showingFavorites}`);
    showFavoritesButton.textContent = showingFavorites ? `Show all rockets` : `★ Show favorites`;
    updateRockets();
});
