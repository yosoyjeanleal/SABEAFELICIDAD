document.addEventListener('DOMContentLoaded', () => {
    // --- Lógica del Menú Móvil ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
    }

    // Cierra el menú al hacer clic en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });
});

// --- Lógica del Carrito de Compras ---
let cart = [];
let total = 0;

// Abrir y cerrar el panel del carrito
function toggleCart() {
    const panel = document.getElementById('cart-panel');
    panel.classList.toggle('active');
}

// Añadir producto al carrito con efecto visual
function addToCart(name, price) {
    cart.push({ name, price });
    
    // Actualizar la interfaz
    updateCartUI();
    
    // Opcional: Abrir el carrito automáticamente al agregar (mejor experiencia)
    const panel = document.getElementById('cart-panel');
    if (!panel.classList.contains('active')) {
        toggleCart();
    }
}

// Actualizar la lista de productos y el total
function updateCartUI() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    const badge = document.getElementById('cart-badge');
    
    // Limpiar contenedor antes de rellenar
    container.innerHTML = '';
    total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        
        // Creamos el elemento del item con un botón para eliminar (X)
        const itemDiv = document.createElement('div');
        itemDiv.style.cssText = "display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid #f0f0f0; padding-bottom:8px; font-size: 0.95rem;";
        
        itemDiv.innerHTML = `
            <div style="display:flex; flex-direction:column;">
                <span style="font-weight:600; color: #5A4242;">${item.name}</span>
                <span style="color: #F06CB4; font-weight:bold;">$${item.price.toFixed(2)}</span>
            </div>
            <button onclick="removeFromCart(${index})" style="background:none; border:none; color:#aaa; cursor:pointer; font-size:1.2rem;">&times;</button>
        `;
        container.appendChild(itemDiv);
    });

    // Actualizar valores en el HTML
    totalEl.innerText = `$${total.toFixed(2)}`;
    if (badge) badge.innerText = cart.length;
}

// Función para eliminar un producto del carrito
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// --- Envío a WhatsApp ---
function sendToWhatsApp() {
    if (cart.length === 0) {
        alert("¡Tu carrito está vacío! Elige un dulce primero 🍰");
        return;
    }

    const phone = "584268092177"; // Tu número con código de país
    let message = "🍩 *NUEVO PEDIDO - Dulces Sueños*%0A";
    message += "----------------------------------%0A";
    
    cart.forEach((item, i) => {
        message += `*${i + 1}.* ${item.name} - $${item.price.toFixed(2)}%0A`;
    });

    message += "----------------------------------%0A";
    message += `💰 *TOTAL A PAGAR: $${total.toFixed(2)}*%0A%0A`;
    message += "✨ ¡Hola! Me gustaría confirmar mi pedido. ¿Cuál es el siguiente paso?";
    
    // Abrir WhatsApp en una nueva pestaña
    const whatsappUrl = `https://wa.me/${phone}?text=${message}`;
    window.open(whatsappUrl, '_blank');
}