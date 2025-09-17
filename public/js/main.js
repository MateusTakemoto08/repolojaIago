async function loadBanners() {
    const res = await fetch('/api/banners');
    const banners = await res.json();
    const row = document.getElementById('banners-row');
    row.innerHTML = '';

    banners.forEach(b => {
        row.innerHTML += `
            <div class="col-12 mb-3">
                <a href="${b.link || '#'}" target="_blank">
                    <img src="${b.image}" class="img-fluid rounded shadow" alt="${b.alt || ''}">
                </a>
            </div>
        `;
    });
}

// Carregar banners + produtos
document.addEventListener('DOMContentLoaded', () => {
    loadBanners();
    loadProducts(); // sua função existente de produtos
});

async function loadProducts() {
    const res = await fetch('/api/products');
    const products = await res.json();

    const container = document.getElementById('product-list');
    container.innerHTML = '';

    // Agrupa produtos por marca
    const brands = [...new Set(products.map(p => p.brand))];

    brands.forEach(brand => {
        const brandSection = document.createElement('div');
        brandSection.innerHTML = `<h3 class="mt-4 mb-3">${brand}</h3>`;
        container.appendChild(brandSection);

        const row = document.createElement('div');
        row.className = 'row g-4';

        products.filter(p => p.brand === brand).forEach(p => {
            const col = document.createElement('div');
            col.className = 'col-md-4';

            col.innerHTML = `
                <div class="card h-100" onclick="window.open('${p.groupLink}', '_blank')">
                    <img src="${p.image}" class="card-img-top" alt="${p.name}">
                    <div class="card-body text-center">
                        <h5 class="card-title">${p.name}</h5>
                        <p class="card-text">${p.price}</p>
                        <a href="${p.whatsapp}" target="_blank" class="btn btn-success">Contate-me</a>
                    </div>
                </div>
            `;
            row.appendChild(col);
        });

        container.appendChild(row);
    });
    
}

loadProducts();
