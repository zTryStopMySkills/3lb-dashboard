// 3LB Dashboard - JavaScript

// Datos de ejemplo (reemplazar con datos reales)
const stats = {
    spotify: '2.4K',
    youtube: '856',
    instagram: '1.2K',
    beatstars: '12'
};

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    loadStats();
    loadArtists();
});

// Cargar estadísticas
function loadStats() {
    animateValue('spotify-followers', stats.spotify);
    animateValue('youtube-subs', stats.youtube);
    animateValue('ig-followers', stats.instagram);
    animateValue('beatstars-sales', stats.beatstars);
}

// Animación de contadores
function animateValue(id, endValue) {
    const element = document.getElementById(id);
    if (!element) return;
    
    // Simular animación
    element.textContent = endValue;
    element.style.opacity = '0';
    
    setTimeout(() => {
        element.style.transition = 'opacity 0.5s ease';
        element.style.opacity = '1';
    }, 100);
}

// Copiar contenido al portapapeles
function copyContent(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const text = element.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        showToast('¡Copiado al portapapeles!');
    }).catch(() => {
        // Fallback para navegadores antiguos
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showToast('¡Copiado al portapapeles!');
    });
}

// Copiar todos los links
function copyAllLinks() {
    const links = `🎵 3LB Beats - Links

🎧 Beatstars: https://www.beatstars.com/ivan3lb
🎵 Spotify: https://open.spotify.com/intl-es/artist/61dzhZvMGAAfW9UGnOg7xC
🍎 Apple Music: https://music.apple.com/es/artist/3lb-beats/1845952400
📺 YouTube: https://www.youtube.com/channel/UCZiKNGqkzxYu8nHpp-Hyg0Q
🎧 Audiomack: https://audiomack.com/3lb-beats`;
    
    navigator.clipboard.writeText(links).then(() => {
        showToast('¡Todos los links copiados!');
    });
}

// Mostrar tabs
function showTab(tabName) {
    // Ocultar todos los tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => {
        tab.classList.add('hidden');
    });
    
    // Desactivar todos los botones
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Mostrar tab seleccionado
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.remove('hidden');
    }
    
    // Activar botón
    const clickedBtn = event.target.closest('.tab-btn');
    if (clickedBtn) {
        clickedBtn.classList.add('active');
    }
}

// Toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Gestión de artistas
let artists = JSON.parse(localStorage.getItem('3lb-artists')) || [];

function addArtist() {
    const nameInput = document.getElementById('artist-name');
    const handleInput = document.getElementById('artist-handle');
    const platformInput = document.getElementById('artist-platform');
    
    const name = nameInput.value.trim();
    const handle = handleInput.value.trim();
    const platform = platformInput.value;
    
    if (!name || !handle) {
        showToast('Por favor completa todos los campos');
        return;
    }
    
    const artist = {
        id: Date.now(),
        name,
        handle,
        platform,
        date: new Date().toLocaleDateString('es-ES'),
        status: '⏳ Pendiente'
    };
    
    artists.push(artist);
    localStorage.setItem('3lb-artists', JSON.stringify(artists));
    
    // Limpiar inputs
    nameInput.value = '';
    handleInput.value = '';
    
    loadArtists();
    showToast('Artista añadido');
}

function loadArtists() {
    const listContainer = document.getElementById('artists-list');
    const progressFill = document.getElementById('outreach-progress');
    const progressText = document.getElementById('outreach-text');
    
    // Actualizar progreso
    const monthlyGoal = 20;
    const progress = Math.min((artists.length / monthlyGoal) * 100, 100);
    progressFill.style.width = progress + '%';
    progressText.textContent = `${artists.length} / ${monthlyGoal} artistas este mes`;
    
    if (artists.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-users"></i>
                <p>No hay artistas añadidos aún</p>
                <span>Empieza añadiendo tu primer contacto arriba</span>
            </div>
        `;
        return;
    }
    
    listContainer.innerHTML = artists.map(artist => `
        <div class="artist-item" data-id="${artist.id}">
            <div class="artist-info">
                <span class="artist-name">${artist.name}</span>
                <span class="artist-meta">${artist.platform} · ${artist.handle} · ${artist.date}</span>
            </div>
            <select class="artist-status" onchange="updateStatus(${artist.id}, this.value)">
                <option value="⏳ Pendiente" ${artist.status === '⏳ Pendiente' ? 'selected' : ''}>⏳ Pendiente</option>
                <option value="👀 Seguido" ${artist.status === '👀 Seguido' ? 'selected' : ''}>👀 Seguido</option>
                <option value="💬 Interactuado" ${artist.status === '💬 Interactuado' ? 'selected' : ''}>💬 Interactuado</option>
                <option value="📩 DM Enviado" ${artist.status === '📩 DM Enviado' ? 'selected' : ''}>📩 DM Enviado</option>
                <option value="✅ Respondió" ${artist.status === '✅ Respondió' ? 'selected' : ''}>✅ Respondió</option>
                <option value="🎵 Beats Enviados" ${artist.status === '🎵 Beats Enviados' ? 'selected' : ''}>🎵 Beats Enviados</option>
                <option value="🤝 Colab Activa" ${artist.status === '🤝 Colab Activa' ? 'selected' : ''}>🤝 Colab Activa</option>
                <option value="❌ No Interesado" ${artist.status === '❌ No Interesado' ? 'selected' : ''}>❌ No Interesado</option>
            </select>
            <button class="btn-copy" onclick="deleteArtist(${artist.id})" style="margin-left: 0.5rem;">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
}

function updateStatus(id, status) {
    const artist = artists.find(a => a.id === id);
    if (artist) {
        artist.status = status;
        localStorage.setItem('3lb-artists', JSON.stringify(artists));
        showToast('Estado actualizado');
    }
}

function deleteArtist(id) {
    artists = artists.filter(a => a.id !== id);
    localStorage.setItem('3lb-artists', JSON.stringify(artists));
    loadArtists();
    showToast('Artista eliminado');
}

// Exportar datos
function exportData() {
    const data = {
        artists,
        exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '3lb-outreach-data.json';
    a.click();
    URL.revokeObjectURL(url);
}

// Atajos de teclado
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + C para copiar último contenido
    if ((e.ctrlKey || e.metaKey) && e.key === 'c' && window.getSelection().toString() === '') {
        e.preventDefault();
        showToast('Usa los botones "Copiar" para copiar contenido');
    }
});
