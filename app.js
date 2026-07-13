// ===== KEYWORD DATABASE (28 Categories x 20 Keywords) =====
const keywordDB = {
    nature: [
        "Mountain sunrise", "Ocean waves", "Forest path", "Autumn leaves", "Waterfall",
        "Rolling hills", "Misty valley", "Desert dunes", "Tropical beach", "Wildflower meadow",
        "Snowy peaks", "Lake reflection", "Canyon sunset", "Northern lights aurora", "Lavender field",
        "Redwood forest", "Cliff edge ocean view", "River through forest", "Foggy morning landscape", "Cherry blossom trees"
    ],
    space: [
        "Milky Way galaxy", "Nebula clouds", "Planet rings Saturn", "Astronaut floating", "Solar eclipse",
        "Star trail night sky", "Black hole", "Deep space cosmos", "Moon surface", "Rocket launch",
        "Aurora borealis from space", "Earth from orbit", "Comet tail", "Supernova explosion", "Constellation map",
        "Sci-fi space station", "Galaxy spiral arms", "Interstellar travel", "Mars landscape", "Meteor shower"
    ],
    abstract: [
        "Fluid gradient", "Geometric shapes", "Liquid marble", "Neon lines", "Color splash",
        "Smoke swirl", "Fractal pattern", "Holographic surface", "Glitch art", "Wave distortion",
        "3D geometric", "Color mesh gradient", "Ink in water", "Light refraction prism", "Abstract topology",
        "Floating spheres", "Digital noise texture", "Iridescent surface", "Vortex spiral", "Low-poly terrain"
    ],
    city: [
        "Neon city night", "Skyline sunset", "Rainy street reflections", "Cyberpunk alley", "Bridge at golden hour",
        "Aerial city view", "Rooftop view", "Tokyo neon signs", "NYC skyline", "Foggy cityscape",
        "Architecture symmetry", "Abandoned building", "Urban night lights", "Highway light trails", "Futuristic city",
        "Old town cobblestone", "Skyscraper perspective", "Subway tunnel", "City in rain", "Downtown twilight"
    ],
    ocean: [
        "Turquoise ocean aerial", "Wave crashing shore", "Underwater coral reef", "Sunset over ocean", "Palm tree silhouette",
        "Deep blue sea", "Tropical island", "Beach sand texture", "Tide pool", "Bioluminescent waves",
        "Sailing boat horizon", "Surfing wave barrel", "Coastal cliff", "Seashells on sand", "Maldives overwater",
        "Hawaiian beach sunset", "Ocean horizon line", "Crystal clear water", "Lighthouse storm", "Whale underwater"
    ],
    floral: [
        "Rose close-up", "Cherry blossom branch", "Sunflower field", "Tropical leaves", "Peony bouquet",
        "Dried flowers arrangement", "Wildflowers meadow", "Lotus on water", "Succulent plant", "Lavender row",
        "Eucalyptus branch", "Dahlia petals", "Magnolia bloom", "Monstera leaf", "Cactus desert",
        "Flower flat lay", "Botanical illustration", "Orchid exotic", "Tulip garden", "Hanging ivy"
    ],
    animals: [
        "Wolf howling moon", "Eagle in flight", "Lion portrait", "Underwater sea turtle", "Butterfly wings macro",
        "Fox in snow", "Deer in forest", "Hummingbird flower", "Owl at night", "Jellyfish glowing",
        "Tiger close-up", "Polar bear ice", "Whale breaching", "Cat aesthetic", "Dog portrait",
        "Koi fish pond", "Peacock feathers", "Horse running", "Panda bamboo", "Dolphin jumping"
    ],
    dark: [
        "Pure black minimal", "Dark floral", "Neon glow dark", "Dark water reflection", "Smoke on black",
        "Black marble texture", "Dark forest mist", "Moon dark sky", "Dark abstract shapes", "Red on black contrast",
        "Dark mountain silhouette", "Black rose", "Deep ocean dark", "Dark crystal", "Gothic architecture dark",
        "Dark sky stars", "Ember sparks dark", "Dark gradient mesh", "Noir cityscape", "Dark botanical"
    ],
    aesthetic: [
        "Pastel sky clouds", "Soft gradient sunset", "Dreamy bokeh", "Cotton candy sky", "Aesthetic room setup",
        "Vintage film grain", "Cloud aesthetic", "Soft pink marble", "Peach tone gradient", "Retro cassette tape",
        "Polaroid style", "Minimalist line art", "Lo-fi aesthetic", "Vaporwave sunset", "Pastel geometric",
        "Lavender aesthetic", "Beige neutral tone", "Muted earth tones", "Cream abstract", "Soft light portrait"
    ],
    fantasy: [
        "Floating islands", "Crystal cave", "Enchanted forest", "Dragon in clouds", "Underwater city",
        "Dreamscape portal", "Magical aurora", "Fairy lights forest", "Giant moon landscape", "Surreal staircase",
        "Mirror lake fantasy", "Glowing mushrooms", "Castle in clouds", "Phoenix rising", "Ethereal angel wings",
        "Mystical fog forest", "Bioluminescent garden", "Time warp tunnel", "Ancient temple ruins", "Parallel universe"
    ],
    cars: [
        "Sports car neon", "Classic muscle car", "Supercar aerial view", "Car in rain", "JDM car night",
        "Motorcycle highway", "Vintage car sunset", "F1 racing", "Drift smoke", "Lamborghini dark",
        "Porsche 911 classic", "Tesla cybertruck", "Off-road adventure", "Car interior luxury", "Speed motion blur",
        "Garage moody", "Car headlights rain", "Retro car diner", "Car on mountain road", "Electric car futuristic"
    ],
    gaming: [
        "Anime sunset scenery", "Gaming setup RGB", "Pixel art retro", "Cyberpunk character", "Anime cherry blossom",
        "Controller neon", "RPG fantasy world", "Studio Ghibli landscape", "Anime rain window", "Retro arcade",
        "Lofi anime girl", "Mecha robot", "Anime night sky", "Game over screen", "Zelda landscape",
        "Samurai anime", "Neon gaming aesthetic", "Anime ocean view", "Dragon ball energy", "Spirited Away scene"
    ],
    minimalist: [
        "Single line art", "Solid color block", "Simple gradient", "White space minimal", "Geometric minimal shape",
        "Mono color texture", "Thin border frame", "Negative space", "Minimal mountain outline", "Simple wave line",
        "One object centered", "Flat color circle", "Minimal sunset", "Clean typography", "Dot grid pattern",
        "Two-tone split", "Minimal leaf", "Shadow play minimal", "Paper texture plain", "Subtle noise gradient"
    ],
    sunset: [
        "Golden hour beach", "Purple sunset clouds", "Mountain sunrise glow", "Ocean horizon sunset", "Desert sunset cactus",
        "City sunset silhouette", "Lake sunset mirror", "Dramatic cloud sunset", "Pink sky sunrise", "Sunset through trees",
        "Sunset over field", "Warm gradient sky", "Sun rays through clouds", "Tropical sunset palm", "Winter sunrise frost",
        "Sunset airplane window", "Hilltop sunset view", "Sunset reflection water", "Double exposure sunset", "Misty morning sunrise"
    ],
    gradient: [
        "Purple blue gradient", "Warm sunset gradient", "Neon pink cyan", "Soft pastel blend", "Dark gradient mesh",
        "Aurora color blend", "Rainbow spectrum", "Duotone contrast", "Metallic gold gradient", "Holographic rainbow",
        "Deep ocean blue gradient", "Warm amber orange", "Emerald green dark", "Rose gold pink", "Ice blue white",
        "Coral to peach", "Midnight purple black", "Teal aqua blend", "Fire red orange", "Cotton candy pink blue"
    ],
    seasonal: [
        "Christmas lights bokeh", "Halloween dark pumpkin", "Autumn foliage path", "Spring cherry blossom", "Winter snow cabin",
        "Valentines heart", "Fourth of July fireworks", "Thanksgiving fall leaves", "Easter pastel", "New Year fireworks",
        "Summer beach vibes", "Rainy day window", "Cozy autumn mug", "Snowfall night", "Spring flowers bloom",
        "Fall harvest", "Winter mountain lodge", "Summer sunset pool", "Spooky forest Halloween", "Candy cane Christmas"
    ],
    food: [
        "Coffee latte art", "Iced coffee aesthetic", "Matcha green drink", "Fruit flat lay", "Croissant morning light",
        "Sushi close-up", "Pizza melted cheese", "Smoothie bowl colorful", "Wine glass sunset", "Cocktail neon bar",
        "Coffee beans texture", "Donut sprinkles", "Avocado toast", "Cake slice close-up", "Hot chocolate marshmallow",
        "Burger gourmet", "Pancakes stack maple syrup", "Ice cream cone summer", "Espresso steam", "Boba tea aesthetic"
    ],
    sports: [
        "Basketball court aerial", "Football stadium lights", "Surfing big wave", "Skateboard half-pipe", "Running track sunset",
        "Boxing gloves close-up", "Soccer ball field", "Snowboarding powder", "Tennis court lines", "Swimming pool underwater",
        "Gym motivation dark", "Cycling mountain road", "Golf course sunrise", "Baseball diamond", "Rock climbing cliff",
        "Yoga pose sunset", "CrossFit intensity", "Martial arts action", "Skiing fresh powder", "Motorsport racing speed"
    ],
    movies: [
        "Superhero silhouette city", "Cinematic movie poster style", "Sci-fi spaceship corridor", "Batman dark rooftop", "Spider-web neon glow",
        "Iron Man suit glow", "Star Wars lightsaber", "Avengers epic battle", "Villain dark throne", "Dystopian future city",
        "Wizard magic spell", "Samurai warrior rain", "Pirate ship storm", "Zombie apocalypse dark", "Robot mecha cockpit",
        "Time travel portal", "Alien planet landscape", "Western cowboy sunset", "Viking warrior fire", "Ninja stealth dark"
    ],
    music: [
        "Guitar neon glow", "Headphones music wave", "Vinyl record spinning", "Piano keys close-up", "Concert crowd lights",
        "DJ turntable", "Music notes floating", "Microphone stage spotlight", "Equalizer bars neon", "Cassette tape retro",
        "Electric guitar fire", "Drum set dramatic light", "Saxophone jazz mood", "Music studio setup", "Soundwave visualization",
        "Festival crowd aerial", "Boombox retro 80s", "Spotify aesthetic dark", "Album cover art style", "Singing in rain"
    ],
    motivation: [
        "Dark background bold typography", "Sunrise motivational", "Mountain peak achievement", "Lion strength quote", "Ocean calm quote",
        "Minimal text black white", "Neon sign motivation", "Hustle grind aesthetic", "Stoic wisdom dark", "Forest path journey",
        "Stars dream big", "Fire passion burn", "Compass direction quote", "Crown success", "Eagle freedom soar",
        "Warrior mindset dark", "Abstract bold text", "City lights ambition", "Discipline beats talent", "Growth mindset nature"
    ],
    macro: [
        "Water droplets macro", "Leaf veins close-up", "Soap bubble rainbow", "Ice crystal formation", "Feather detail macro",
        "Fabric texture weave", "Wood grain pattern", "Rust metal texture", "Cracked earth desert", "Sand ripple pattern",
        "Frost on glass", "Oil in water colors", "Spider web dew drops", "Honey drip golden", "Rock layers geological",
        "Paper texture rough", "Marble veins natural", "Moss on stone", "Coral reef macro", "Mineral crystal cave"
    ],
    retro: [
        "Y2K chrome text", "Holographic gradient", "Retro TV static", "VHS glitch aesthetic", "80s neon grid",
        "Synthwave sunset", "Retrowave car", "Pixel art 8-bit", "Floppy disk retro", "Windows 95 aesthetic",
        "Old computer screen", "Arcade machine glow", "Vaporwave statue", "Cassette futurism", "Retro diner neon",
        "Polaroid film border", "CRT monitor glow", "90s pattern colorful", "Dial-up internet aesthetic", "Retro space poster"
    ],
    darkacademia: [
        "Old library bookshelves", "Candlelight study desk", "Vintage typewriter", "Ancient manuscript", "Gothic university hall",
        "Rain on window pane", "Leather bound books", "Autumn campus walk", "Classical sculpture bust", "Antique globe map",
        "Dark wood paneling", "Quill and ink", "Stone archway corridor", "Foggy castle grounds", "Vintage clock tower",
        "Chess pieces dramatic", "Stained glass window", "Old photograph sepia", "Violin on velvet", "Espresso and books"
    ],
    cottagecore: [
        "Wildflower garden path", "Cottage stone house", "Mushrooms forest floor", "Freshly baked bread", "Linen curtain sunlight",
        "Tea cup window rain", "Dried herbs hanging", "Candle warm glow", "Knitted blanket cozy", "Bee on lavender",
        "Countryside rolling hills", "Wooden cabin interior", "Handwritten letter", "Jam jars kitchen shelf", "Butterfly garden",
        "Picnic basket meadow", "Cat sleeping windowsill", "Autumn harvest basket", "Fairy garden miniature", "Morning dew grass"
    ],
    technology: [
        "Circuit board macro", "Code on dark screen", "AI neural network", "Hologram interface", "Robot face close-up",
        "Data stream matrix", "Server room blue", "VR headset glow", "Quantum computer", "Blockchain visualization",
        "Drone aerial view", "Smart city network", "Futuristic HUD display", "Chip processor macro", "Binary code rain",
        "Cybernetic eye", "Space station interior", "Laser grid tunnel", "Digital brain glow", "Nano technology abstract"
    ],
    travel: [
        "Hot air balloon sunrise", "Airplane window clouds", "Mountain camping tent", "Winding road adventure", "Train tracks perspective",
        "Backpack mountain summit", "Passport stamps vintage", "Map compass adventure", "Northern lights cabin", "Island aerial paradise",
        "Venice canal boat", "Japanese temple autumn", "Iceland waterfall", "Safari jeep savanna", "Lighthouse coastal cliff",
        "Desert road infinity", "Hammock beach palm", "Cable car mountain", "Ancient ruins explore", "Kayak crystal lake"
    ],
    art: [
        "Oil painting landscape", "Watercolor galaxy", "Pop art comic", "Street art graffiti", "Japanese ukiyo-e wave",
        "Digital portrait neon", "Sketch pencil drawing", "Stained glass mosaic", "Impressionist garden", "Cubist portrait",
        "Art deco gold pattern", "Renaissance angel", "Modern sculpture", "Ink brush stroke", "Pixel art landscape",
        "Collage mixed media", "Mandala intricate", "Calligraphy elegant", "Blueprint architectural", "Charcoal figure drawing"
    ]
};

// ===== STYLE DESCRIPTIONS =====
const styleDescriptions = {
    "realistic": "ultra realistic photography, high resolution, sharp details, natural lighting",
    "dark-moody": "dark and moody atmosphere, deep shadows, dramatic contrast, low-key lighting",
    "cinematic": "cinematic composition, movie-like color grading, widescreen feel, dramatic lighting",
    "fine-art": "fine art photography, museum quality, artistic composition, elegant tones",
    "ethereal": "ethereal and dreamy, soft glow, magical atmosphere, heavenly light",
    "aerial": "aerial drone shot, bird's eye view, top-down perspective, vast scale",
    "long-exposure": "long exposure photography, silky smooth water, light trails, motion blur",
    "analog-film": "analog film photography, grain texture, Kodak Portra colors, vintage tone",
    "minimalist": "minimalist composition, clean lines, simple elements, negative space",
    "black-white": "black and white photography, high contrast, monochrome, dramatic tones",
    "golden-hour": "golden hour lighting, warm tones, soft shadows, sunset glow",
    "astrophotography": "astrophotography, night sky, star-filled, long exposure stars, cosmic",
    "infrared": "infrared photography, false color, surreal red tones, otherworldly",
    "watercolor": "watercolor painting style, soft edges, flowing colors, artistic",
    "oil-painting": "oil painting style, rich textures, brush strokes visible, classical art",
    "surreal": "surreal and dreamlike, impossible geometry, mind-bending, Salvador Dali inspired",
    "3d-render": "3D render, octane render, ray tracing, volumetric lighting, CGI quality",
    "neon": "neon glow lighting, vibrant colors, glowing edges, cyberpunk atmosphere",
    "retro-vintage": "retro vintage style, faded colors, 70s aesthetic, nostalgic warm tones",
    "dreamy": "dreamy soft focus, pastel tones, gentle bokeh, romantic atmosphere"
};

// ===== STATE =====
let selectedCategory = 'all';
let selectedStyle = 'realistic';
let selectedCount = 10;

// ===== DOM ELEMENTS =====
const categoryGrid = document.getElementById('categoryGrid');
const keywordSelect = document.getElementById('keywordSelect');
const styleGrid = document.getElementById('styleGrid');
const countGrid = document.getElementById('countGrid');
const customCountWrap = document.getElementById('customCountWrap');
const customCountInput = document.getElementById('customCountInput');
const customKeyword = document.getElementById('customKeyword');
const btnGenerate = document.getElementById('btnGenerate');
const btnCopy = document.getElementById('btnCopy');
const btnRandomKeyword = document.getElementById('btnRandomKeyword');
const randomResult = document.getElementById('randomResult');
const outputBox = document.getElementById('outputBox');
const toast = document.getElementById('toast');

// ===== CATEGORY SELECTION =====
categoryGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-btn');
    if (!btn) return;

    categoryGrid.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedCategory = btn.dataset.category;
    updateKeywordDropdown();
});

// ===== KEYWORD DROPDOWN UPDATE =====
function updateKeywordDropdown() {
    keywordSelect.innerHTML = '<option value="">-- เลือก Keyword --</option>';

    let keywords = [];
    if (selectedCategory === 'all') {
        // Show all keywords grouped
        Object.keys(keywordDB).forEach(cat => {
            keywordDB[cat].forEach(kw => {
                keywords.push(kw);
            });
        });
        // Remove duplicates and sort
        keywords = [...new Set(keywords)].sort();
    } else {
        keywords = keywordDB[selectedCategory] || [];
    }

    keywords.forEach(kw => {
        const option = document.createElement('option');
        option.value = kw;
        option.textContent = kw;
        keywordSelect.appendChild(option);
    });
}

// ===== RANDOM KEYWORD =====
btnRandomKeyword.addEventListener('click', randomizeKeyword);

function randomizeKeyword() {
    let pool = [];
    if (selectedCategory === 'all') {
        Object.values(keywordDB).forEach(arr => {
            pool = pool.concat(arr);
        });
    } else {
        pool = keywordDB[selectedCategory] ? [...keywordDB[selectedCategory]] : [];
    }

    if (pool.length === 0) return;

    // Pick random keyword
    const randomIndex = Math.floor(Math.random() * pool.length);
    const keyword = pool[randomIndex];

    // Set dropdown to this keyword
    keywordSelect.value = keyword;

    // Show random result display
    randomResult.innerHTML = `<span class="random-label">🎲 สุ่มได้:</span><span class="random-keyword">${keyword}</span>`;
    randomResult.classList.add('show');

    // Add a little animation
    randomResult.style.animation = 'none';
    randomResult.offsetHeight; // trigger reflow
    randomResult.style.animation = 'fadeIn 0.3s ease';
}

// ===== STYLE SELECTION =====
styleGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.style-btn');
    if (!btn) return;

    styleGrid.querySelectorAll('.style-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedStyle = btn.dataset.style;
});

// ===== COUNT SELECTION =====
countGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.count-btn');
    if (!btn) return;

    countGrid.querySelectorAll('.count-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (btn.dataset.count === 'custom') {
        customCountWrap.style.display = 'block';
        customCountInput.focus();
    } else {
        customCountWrap.style.display = 'none';
        selectedCount = parseInt(btn.dataset.count);
    }
});

customCountInput.addEventListener('input', () => {
    const val = parseInt(customCountInput.value);
    if (val > 0 && val <= 100) {
        selectedCount = val;
    }
});

// ===== STYLE NAMES (readable) =====
const styleNames = {
    "realistic": "realistic",
    "dark-moody": "dark and moody",
    "cinematic": "cinematic",
    "fine-art": "fine art",
    "ethereal": "ethereal",
    "aerial": "aerial drone",
    "long-exposure": "long exposure",
    "analog-film": "analog film",
    "minimalist": "minimalist",
    "black-white": "black and white",
    "golden-hour": "golden hour",
    "astrophotography": "astrophotography",
    "infrared": "infrared",
    "watercolor": "watercolor painting",
    "oil-painting": "oil painting",
    "surreal": "surreal",
    "3d-render": "3D render",
    "neon": "neon glow",
    "retro-vintage": "retro vintage",
    "dreamy": "dreamy soft focus"
};

// ===== GENERATE PROMPT =====
btnGenerate.addEventListener('click', generatePrompt);

function generatePrompt() {
    // Determine count
    const activeCountBtn = countGrid.querySelector('.count-btn.active');
    if (activeCountBtn && activeCountBtn.dataset.count === 'custom') {
        const val = parseInt(customCountInput.value);
        if (!val || val < 1) {
            selectedCount = 10;
        } else {
            selectedCount = Math.min(val, 100);
        }
    }

    // Get keywords pool
    let pool = [];
    if (selectedCategory === 'all') {
        Object.values(keywordDB).forEach(arr => {
            pool = pool.concat(arr);
        });
    } else {
        pool = keywordDB[selectedCategory] ? [...keywordDB[selectedCategory]] : [];
    }

    // Determine keyword to use
    const selectedKeyword = keywordSelect.value;
    const customKw = customKeyword.value.trim();

    // Choose keyword: priority = custom > dropdown > random from pool
    let keyword = '';
    if (customKw) {
        keyword = customKw;
    } else if (selectedKeyword) {
        keyword = selectedKeyword;
    } else {
        // Pick random from pool
        const shuffled = shuffleArray([...pool]);
        keyword = shuffled[0] || 'beautiful landscape';
    }

    // Get style name
    const styleName = styleNames[selectedStyle] || "realistic";

    // Build the full prompt template
    const fullPrompt = buildFullPrompt(keyword, styleName, selectedCount);

    // Display output
    displayOutput(fullPrompt);
}

function buildFullPrompt(keyword, styleName, count) {
    const prompt = `Please create ${count} ${styleName} style iPhone wallpaper images based on the following keyword:
Keyword: ${keyword}
Image requirements:

${capitalize(styleName)} style
No people in the image
No text, letters, logos, or watermarks in the image
Suitable for use as an iPhone wallpaper
Vertical composition, optimized for phone screens
Use a visual tone and aesthetic that appeals to a US audience
Each image must be clearly different from the others
Avoid repeating the same angle, background, lighting, or composition
Make the images look natural, beautiful, clean, and high-quality
In addition, please create only one overall English caption for the entire image set.
Caption requirements:

Written in natural US English
Suitable for social media
Include emojis
Match the overall mood of the image set
Include 5 relevant hashtags
Hashtags should be appropriate for a US audience`;

    return prompt;
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function displayOutput(text) {
    outputBox.innerHTML = '';
    outputBox.textContent = text;
}

function getCategoryName() {
    const btn = categoryGrid.querySelector('.cat-btn.active');
    return btn ? btn.textContent.trim() : 'All';
}

function getStyleName() {
    const btn = styleGrid.querySelector('.style-btn.active');
    return btn ? btn.textContent.trim() : 'Realistic';
}

// ===== COPY TO CLIPBOARD =====
btnCopy.addEventListener('click', copyToClipboard);

function copyToClipboard() {
    const text = outputBox.innerText;
    if (!text || text === 'ข้อความจะแสดงที่นี่...') {
        return;
    }

    navigator.clipboard.writeText(text).then(() => {
        showToast();
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showToast();
    });
}

// ===== TOAST NOTIFICATION =====
function showToast() {
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// ===== UTILITY FUNCTIONS =====
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// ===== INITIALIZATION =====
updateKeywordDropdown();
