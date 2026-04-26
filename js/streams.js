// ===== GAMING STREAMS DATA =====
const streams = [
    {
        id: 1,
        title: "Free Fire Tournament Finals",
        streamer: "ProGamer_PK",
        game: "Free Fire",
        viewers: "12.5K",
        videoId: "poeHeiynBgA",
        thumbnail: "https://img.youtube.com/vi/poeHeiynBgA/maxresdefault.jpg"
    },
    {
        id: 2,
        title: "PUBG Mobile Ranked Gameplay",
        streamer: "PKKing_Games",
        game: "PUBG Mobile",
        viewers: "8.2K",
        videoId: "cu5TKMpMSKs",
        thumbnail: "https://img.youtube.com/vi/cu5TKMpMSKs/maxresdefault.jpg"
    },
    {
        id: 3,
        title: "Valorant Competitive Match",
        streamer: "HeadshotMaster",
        game: "Valorant",
        viewers: "5.7K",
        videoId: "e_S9VvJM1PI",
        thumbnail: "https://img.youtube.com/vi/e_S9VvJM1PI/maxresdefault.jpg"
    },
    {
        id: 4,
        title: "COD Mobile Squad Game",
        streamer: "SquadLeader_99",
        game: "COD Mobile",
        viewers: "3.1K",
        videoId: "GFSeGMsHuMY",
        thumbnail: "https://img.youtube.com/vi/GFSeGMsHuMY/maxresdefault.jpg"
    },
    {
        id: 5,
        title: "Minecraft Survival Series",
        streamer: "CrafterPro",
        game: "Minecraft",
        viewers: "6.8K",
        videoId: "om43CzKJ3S4",
        thumbnail: "https://img.youtube.com/vi/om43CzKJ3S4/maxresdefault.jpg"
    },
    {
        id: 6,
        title: "FIFA 24 Ultimate Team",
        streamer: "FootballKing",
        game: "FIFA 24",
        viewers: "4.3K",
        videoId: "7hiCIjTyrTQ",
        thumbnail: "https://img.youtube.com/vi/7hiCIjTyrTQ/maxresdefault.jpg"
    }
];

// ===== STREAMS GRID LOAD KARNA =====
function loadStreams() {
    const grid = document.getElementById('streams-grid');
    
    if (!grid) return;

    grid.innerHTML = '';

    streams.forEach(stream => {
        const card = document.createElement('div');
        card.className = 'stream-card';
        card.innerHTML = `
            <img 
                class="stream-thumbnail" 
                src="${stream.thumbnail}" 
                alt="${stream.title}"
                onerror="this.src='https://via.placeholder.com/320x180/18181b/9147ff?text=LIVE'"
            >
            <div class="stream-info">
                <h4>
                    <span class="live-badge">LIVE</span>
                    ${stream.title}
                </h4>
                <p>${stream.streamer}</p>
                <p>${stream.game} • ${stream.viewers} viewers</p>
            </div>
        `;

        // Card click karo toh stream page pe jao
        card.addEventListener('click', () => {
            window.location.href = `stream.html?id=${stream.id}&video=${stream.videoId}`;
        });

        grid.appendChild(card);
    });
}

// ===== SIDEBAR STREAMERS LOAD KARNA =====
function loadSidebar() {
    const sidebar = document.getElementById('streamer-list');
    
    if (!sidebar) return;

    sidebar.innerHTML = '';

    streams.slice(0, 5).forEach(stream => {
        const item = document.createElement('div');
        item.className = 'sidebar-item';
        item.innerHTML = `
            <div class="sidebar-avatar">${stream.streamer.charAt(0)}</div>
            <div class="sidebar-info">
                <p class="sidebar-name">${stream.streamer}</p>
                <p class="sidebar-game">${stream.game}</p>
            </div>
            <span class="sidebar-viewers">${stream.viewers}</span>
        `;
        sidebar.appendChild(item);
    });
}

// ===== PAGE LOAD HONE PR CHALAO =====
document.addEventListener('DOMContentLoaded', () => {
    loadStreams();
    loadSidebar();
});