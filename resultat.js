// ========================================
// PAGE RÉSULTATS - JavaScript
// ========================================

console.log('📄 Page résultats chargée');

// Mettre à jour l'affichage du prix
const priceRange = document.getElementById('price-range');
const priceValue = document.getElementById('price-value');

if (priceRange && priceValue) {
    priceRange.addEventListener('input', function() {
        priceValue.textContent = this.value;
    });
}

// Appliquer les filtres
document.querySelector('.apply-filters-btn')?.addEventListener('click', function() {
    alert('🔍 Filtres appliqués ! (Fonctionnalité à venir)');
    console.log('Filtres appliqués');
});

// Tri des résultats
document.querySelector('.sort-select')?.addEventListener('change', function() {
    alert('🔄 Tri par: ' + this.value);
    console.log('Tri:', this.value);
});
// ============ GESTION DE LA RECHERCHE ============
function handleSearch(event) {
    event.preventDefault();
    
    const service = document.getElementById('service').value;
    const country = document.getElementById('country').value;
    const city = document.getElementById('city').value;
    const date = document.getElementById('date').value;
    
    // Validation
    if (!city || city.trim() === '') {
        alert('⚠ Veuillez entrer une ville');
        document.getElementById('city').focus();
        return false;
    }
    
    if (!date) {
        alert('⚠ Veuillez sélectionner une date');
        document.getElementById('date').focus();
        return false;
    }
    
    console.log('Recherche:', service, country, city, date);
    
    // Afficher un loader
    showLoader();
    
    // Simuler un chargement de 1.5 secondes
    setTimeout(function() {
        hideLoader();
        
        // REDIRIGER VERS LA PAGE DE RÉSULTATS avec les paramètres
        const params = new URLSearchParams({
            service: service,
            pays: country,
            ville: city,
            date: date
        });
        
        // Redirection vers la page résultats
        window.location.href = 'pages/resultats.html?' + params.toString();
    }, 1500);
    
    return false;
}

// ============ LOADER ============
function showLoader() {
    if (document.getElementById('loader')) return;
    
    const loader = document.createElement('div');
    loader.id = 'loader';
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        flex-direction: column;
        gap: 20px;
    `;
    
    loader.innerHTML = `
        <div style="color: white; font-size: 3rem; animation: bounce 1s infinite;">🔍</div>
        <div style="color: white; font-size: 1.5rem; font-weight: bold;">Recherche en cours...</div>
        <div style="width: 50px; height: 50px; border: 5px solid #ffd700; border-top: 5px solid transparent; border-radius: 50%; animation: spin 1s linear infinite;"></div>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(loader);
}

function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.remove();
    }
}