// Traductions pour toutes les sections
const translations = {
    fr: {
        nav_accueil: "Accueil",
        nav_pays: "Pays",
        nav_services: "Services",
        nav_problemes: "Problèmes & Solutions",
        nav_contact: "Contact",
        nav_propos: "À propos",
        hero_title: "Bienvenue en Afrique de l'Est 🌍",
        hero_desc: "Votre guide fiable pour voyager et s'installer sereinement",
        hero_cta: "Découvrir nos solutions",
        section_country: "Choisissez votre destination",
        services_title: "Nos Services",
        service_logement: "Logement",
        service_transport: "Transport",
        service_restaurant: "Restaurants",
        service_securite: "Sécurité",
        service_shopping: "Shopping",
        service_change: "Change",
        form_service: "Service",
        form_country: "Pays",
        form_city: "Ville",
        form_city_placeholder: "Ex: Kampala",
        form_date: "Date",
        search_button: "🔍 Rechercher",
        service_options: ["Logement", "Transport", "Restaurant", "Activités"]
    },
    en: {
        nav_accueil: "Home",
        nav_pays: "Countries",
        nav_services: "Services",
        nav_problemes: "Problems & Solutions",
        nav_contact: "Contact",
        nav_propos: "About Us",
        hero_title: "Welcome to East Africa 🌍",
        hero_desc: "Your reliable guide to travel and settle safely",
        hero_cta: "Discover our solutions",
        section_country: "Choose your destination",
        services_title: "Our Services",
        service_logement: "Accommodation",
        service_transport: "Transport",
        service_restaurant: "Restaurants",
        service_securite: "Safety",
        service_shopping: "Shopping",
        service_change: "Currency Exchange",
        form_service: "Service",
        form_country: "Country",
        form_city: "City",
        form_city_placeholder: "Ex: Kampala",
        form_date: "Date",
        search_button: "🔍 Search",
        service_options: ["Accommodation", "Transport", "Restaurant", "Activities"]
    },
    sw: {
        nav_accueil: "Mwanzo",
        nav_pays: "Nchi",
        nav_services: "Huduma",
        nav_problemes: "Matatizo & Suluhisho",
        nav_contact: "Wasiliana",
        nav_propos: "Kuhusu Sisi",
        hero_title: "Karibu Afrika Mashariki 🌍",
        hero_desc: "Mwongozo wako wa kuaminika wa kusafiri na kuishi salama",
        hero_cta: "Gundua suluhisho zetu",
        section_country: "Chagua destination yako",
        services_title: "Huduma Zetu",
        service_logement: "Malazi",
        service_transport: "Usafirishaji",
        service_restaurant: "Mikahawa",
        service_securite: "Usalama",
        service_shopping: "Ununuzi",
        service_change: "Kubadilisha Pesa",
        form_service: "Huduma",
        form_country: "Nchi",
        form_city: "Jiji",
        form_city_placeholder: "Mfano: Kampala",
        form_date: "Tarehe",
        search_button: "🔍 Tafuta",
        service_options: ["Malazi", "Usafirishaji", "Mkahawa", "Shughuli"]
    }
};

// Fonction pour changer la langue
function setLanguage(lang) {
    // Traduction des éléments data-translate
    document.querySelectorAll("[data-translate]").forEach(el => {
        const key = el.getAttribute("data-translate");
        if(translations[lang][key]) el.innerText = translations[lang][key];
    });

    // Traduction du formulaire
    document.querySelector("label[for='service']").innerText = translations[lang].form_service;
    document.querySelector("label[for='country']").innerText = translations[lang].form_country;
    document.querySelector("label[for='city']").innerText = translations[lang].form_city;
    document.querySelector("#city").placeholder = translations[lang].form_city_placeholder;
    document.querySelector("label[for='date']").innerText = translations[lang].form_date;
    document.querySelector(".search-btn").innerText = translations[lang].search_button;

    // Options du select "Service"
    const serviceSelect = document.getElementById("service");
    serviceSelect.innerHTML = "";
    translations[lang].service_options.forEach(opt => {
        const option = document.createElement("option");
        option.value = opt;
        option.textContent = opt;
        serviceSelect.appendChild(option);
    });

    // Mise à jour du bouton actif
    document.querySelectorAll(".lang-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelector(.lang-btn[onclick="setLanguage('${lang}')"]).classList.add("active");
}

// Fonction placeholder pour le formulaire
function handleSearch(event) {
    event.preventDefault();
    alert("Form submitted! (fonctionnalité à implémenter)");
}

// Initialisation par défaut
setLanguage('fr');
const translations = { 
    fr: { /* ... toutes les traductions FR ... */ }, 
    en: { /* ... toutes les traductions EN ... */ }, 
    sw: { /* ... toutes les traductions SW ... */ }
};

function setLanguage(lang) {
    document.querySelectorAll("[data-translate]").forEach(el => {
        const key = el.getAttribute("data-translate");
        if(translations[lang][key]) el.innerText = translations[lang][key];
    });

    // Formulaire
    document.querySelector("label[for='service']").innerText = translations[lang].form_service;
    document.querySelector("label[for='country']").innerText = translations[lang].form_country;
    document.querySelector("label[for='city']").innerText = translations[lang].form_city;
    document.querySelector("#city").placeholder = translations[lang].form_city_placeholder;
    document.querySelector("label[for='date']").innerText = translations[lang].form_date;
    document.querySelector(".search-btn").innerText = translations[lang].search_button;

    const serviceSelect = document.getElementById("service");
    serviceSelect.innerHTML = "";
    translations[lang].service_options.forEach(opt => {
        const option = document.createElement("option");
        option.value = opt;
        option.textContent = opt;
        serviceSelect.appendChild(option);
    });

    // Bouton actif
    document.querySelectorAll(".lang-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelector(.lang-btn[onclick="setLanguage('${lang}')"]).classList.add("active");
}

// Initialisation par défaut
setLanguage('fr');