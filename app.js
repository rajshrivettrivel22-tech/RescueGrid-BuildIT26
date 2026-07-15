// Mock Telemetry Database Infrastructure Seeds
const databaseSeedAlerts = [
    { id: 1, type: 'Medical', location: 'Sector 4-Alpha', message: 'Atmospheric processing station offline. Backup power failed.', timestamp: '2 min ago' },
    { id: 2, type: 'Rescue', location: 'Outpost 12', message: 'Structural collapse detected near regional transceiver arrays.', timestamp: '10 min ago' }
];

const databaseSeedFeed = [
    { id: 3, author: 'SYS_OP', tag: 'info', text: 'Triangulation array baseline online. Running on emergency backup power lines.', time: 'Just Now' },
    { id: 4, author: 'Scout-3', tag: 'supply', text: 'Hydration rations verified clean at localized sector water grid wells.', time: '1 hour ago' },];

// Persistent Reactive State Engine
let alertDatastore = JSON.parse(localStorage.getItem('rg_alerts')) || databaseSeedAlerts;
let bulletinDatastore = JSON.parse(localStorage.getItem('rg_bulletins')) || databaseSeedFeed;

document.addEventListener('DOMContentLoaded', () => {
    initMatrixRainBackground();
    renderAlertDataStream();
    renderBulletinDataStream();
    initMapRadarComponent();
    recalculateDashboardState();
    triggerTypewriterTerminalStatus();

    // Event Injections
    document.getElementById('fast-sos-form').addEventListener('submit', dispatchFastSOSPacket);
    document.getElementById('detailed-sos-form').addEventListener('submit', dispatchDetailedSOSPacket);
    document.getElementById('bulletin-form').addEventListener('submit', deployBulletinPacket);
});

// High Performance Matrix Digital Stream Canvas Renderer
function initMatrixRainBackground() {
    const canvas = document.getElementById('matrix-canvas');
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const binaryHexGraphemes = '01ABCDEFUXZ▶❖📡⚡🚨🌐';
    const glyphs = binaryHexGraphemes.split('');
    const fontSize = 14;
    const columns = canvas.width / fontSize;

    const drops = [];
    for (let x = 0; x < columns; x++) drops[x] = 1;

    function draw() {
        ctx.fillStyle = 'rgba(2, 5, 10, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#00d2ff';
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = glyphs[Math.floor(Math.random() * glyphs.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    setInterval(draw, 33);
}

// Seamless View Switching Routing Layer
function switchTab(targetTabName) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    
    document.getElementById(`${targetTabName}-tab`).classList.add('active');
    event.currentTarget.classList.add('active');

    const headings = {
        'dashboard': 'Core Dashboard Panel',
        'sos': 'SOS Dispatch Matrix',
        'feed': 'Decoded Broadcast Bulletin',
        'map': 'Spatial Node Triangulation Radar'
    };
    document.getElementById('page-title').innerText = headings[targetTabName] || 'RescueGrid';
}

// Dynamic Render Loops
function renderAlertDataStream() {
    const list = document.getElementById('live-alert-list');
    list.innerHTML = '';
    
    if (!alertDatastore.length) {
        list.innerHTML = '<p class="empty-state">No frequencies intercepted via local transceivers.</p>';
        return;
    }

    alertDatastore.forEach(data => {
        list.innerHTML += `
            <div class="alert-item">
                <div class="alert-item-header">
                    <span class="text-red font-bold">${data.type.toUpperCase()}</span>
                    <span style="color:var(--text-secondary);">${data.timestamp}</span>
                </div>
                <div style="margin-top: 8px;">
                    <h4 class="text-blue">VECTOR // ${data.location}</h4>
                    <p style="margin-top: 4px; font-size: 0.85rem; color:var(--text-primary);">${data.message}</p>
                </div>
            </div>
        `;
    });
}

function renderBulletinDataStream() {
    const feed = document.getElementById('bulletin-feed');
    feed.innerHTML = '';
    
    if (!bulletinDatastore.length) {
        feed.innerHTML = '<p class="empty-state">Bulletin feed empty. Broadcast logs to initialize node pipelines.</p>';
        return;
    }

    bulletinDatastore.forEach(data => {
        feed.innerHTML += `
            <div class="feed-item ${data.tag}">
                <div class="feed-header">
                    <span class="text-blue">NODE SOURCE // ${data.author.toUpperCase()}</span>
                    <span class="badge">${data.tag}</span>
                </div>
                <p style="margin-top: 6px; font-size: 0.85rem;">${data.text}</p>
                <small style="color:var(--text-secondary); display:block; margin-top: 6px; font-size: 0.7rem;">TRANS_TIME // ${data.time}</small>
            </div>
        `;
    });
}

// Full Stack Persistence Pipeline Injections
function dispatchFastSOSPacket(e) {
    e.preventDefault();
    const loc = document.getElementById('fast-loc').value;
    const type = document.getElementById('fast-type').value;

    const payload = {
        id: Date.now(),
        type: type,
        location: loc,
        message: 'Automated telemetry beacon broadcast initialized by end terminal vector.',
        timestamp: 'Just Now'
    };

    alertDatastore.unshift(payload);
    localStorage.setItem('rg_alerts', JSON.stringify(alertDatastore));
    document.getElementById('fast-sos-form').reset();
    
    renderAlertDataStream();
    recalculateDashboardState();
    dispatchToastNotification('BEACON DISPATCH SUCCESSFUL');
}

function dispatchDetailedSOSPacket(e) {
    e.preventDefault();
    const name = document.getElementById('sos-name').value;
    const cat = document.getElementById('sos-category').value;
    const loc = document.getElementById('sos-location').value;
    const desc = document.getElementById('sos-details').value;

    const payload = {
        id: Date.now(),
        type: cat,
        location: loc,
        message: `Node Callsign [${name}]: ${desc}`,
        timestamp: 'Just Now'
    };

    alertDatastore.unshift(payload);
    localStorage.setItem('rg_alerts', JSON.stringify(alertDatastore));
    document.getElementById('detailed-sos-form').reset();
    
    renderAlertDataStream();
    recalculateDashboardState();
    switchTab('dashboard');
    dispatchToastNotification('COMPLEX TELEMETRY ROUTED');
}

function deployBulletinPacket(e) {
    e.preventDefault();
    const author = document.getElementById('bulletin-author').value;
    const tag = document.getElementById('bulletin-tag').value;
    const text = document.getElementById('bulletin-text').value;

    const payload = {
        id: Date.now(),
        author: author,
        tag: tag,
        text: text,
        time: 'Just Now'
    };

    bulletinDatastore.unshift(payload);
    localStorage.setItem('rg_bulletins', JSON.stringify(bulletinDatastore));
    document.getElementById('bulletin-form').reset();
    
    renderBulletinDataStream();
    dispatchToastNotification('DATA METADATA HUB INJECTED');
}

function recalculateDashboardState() {
    document.getElementById('alert-count').innerText = alertDatastore.length;
    document.getElementById('med-count').innerText = alertDatastore.filter(a => a.type === 'Medical').length;
    document.getElementById('res-count').innerText = alertDatastore.filter(a => a.type !== 'Medical').length;
}

// UI/UX Map Detail Interactivity Panel Switch
function initMapRadarComponent() {
    const markers = document.querySelectorAll('.map-marker');
    const box = document.getElementById('map-details-box');
    const title = document.getElementById('map-zone-title');
    const desc = document.getElementById('map-zone-desc');

    markers.forEach(marker => {
        marker.addEventListener('click', () => {
            box.classList.remove('hidden');
            title.innerText = marker.getAttribute('data-title');
            desc.innerText = marker.getAttribute('data-info');
        });
    });
}

function triggerTypewriterTerminalStatus() {
    const el = document.getElementById('terminal-status');
    const text = 'LOCAL QUANTUM MESH PIPELINE ACTIVE';
    el.innerText = '';
    let i = 0;
    function type() {
        if(i < text.length) {
            el.innerText += text.charAt(i);
            i++;
            setTimeout(type, 60);
        }
    }
    type();
}

// Dynamic Toast UI Notification
function dispatchToastNotification(msg) {
    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.bottom = '24px';
    toast.style.right = '24px';
    toast.style.background = 'var(--neon-blue)';
    toast.style.color = '#000';
    toast.style.padding = '0.75rem 1.5rem';
    toast.style.fontWeight = 'bold';
    toast.style.borderRadius = '4px';
    toast.style.zIndex = '10000';
    toast.style.boxShadow = '0 0 12px var(--neon-blue)';
    toast.innerText = `[SYS]: ${msg}`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}