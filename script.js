document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
    
    // Toggle mobile menu
    if (mobileMenuBtn && mobileNavOverlay) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileNavOverlay.classList.toggle('active');
            
            // Animate hamburger to X (simplified toggle)
            if (mobileNavOverlay.classList.contains('active')) {
                mobileMenuBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
            } else {
                mobileMenuBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
            }
        });
    }

    // Set active class on nav based on current URL
    const currentLocation = location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.main-nav a, .mobile-nav a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentLocation) {
            link.classList.add('active');
        }
    });
    
    // Modal logic
    const loginBtn = document.getElementById('login-btn');
    const modal = document.getElementById('login-modal');
    const closeBtn = document.querySelector('.close-btn');

    if (loginBtn && modal) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = 'flex';
            // slight delay to allow display block to take effect before opacity change for animation
            setTimeout(() => {
                modal.classList.add('active');
            }, 10);
        });

        const closeModal = () => {
            modal.classList.remove('active');
            setTimeout(() => {
                modal.style.display = 'none';
            }, 300); // match CSS transition duration
        };

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Search Logic
    const searchInput = document.getElementById('search-input');
    const searchBar = document.querySelector('.search-bar');
    
    // Create results container if it doesn't exist
    let resultsContainer = document.querySelector('.search-results');
    if (!resultsContainer && searchBar) {
        resultsContainer = document.createElement('div');
        resultsContainer.className = 'search-results';
        searchBar.appendChild(resultsContainer);
    }

    const mockData = [
        { name: 'Kylian Mbappé', meta: 'Real Madrid - Delantero', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Picture_with_Mbapp%C3%A9_%28cropped_and_rotated%29.jpg/500px-Picture_with_Mbapp%C3%A9_%28cropped_and_rotated%29.jpg', link: 'mercado.html' },
        { name: 'Erling Haaland', meta: 'Manchester City - Delantero', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Erling_Haaland_June_2025.jpg/500px-Erling_Haaland_June_2025.jpg', link: 'mercado.html' },
        { name: 'Jude Bellingham', meta: 'Real Madrid - Mediocampista', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Jude_Bellingham_-_240422_190551-2_%28cropped%29.jpg/500px-25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Jude_Bellingham_-_240422_190551-2_%28cropped%29.jpg', link: 'mercado.html' },
        { name: 'Lamine Yamal', meta: 'FC Barcelona - Extremo', img: 'https://tmssl.akamaized.net/images/foto/galerie/lamine-yamal-fc-barcelona-2024-1718103323-139366.jpg', link: 'mercado.html' },
        { name: 'Enzo Fernández', meta: 'Chelsea FC - Mediocampista', img: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Enzo_Fern%C3%A1ndez_2022.jpg', link: 'mercado.html' },
        { name: 'Real Madrid', meta: 'LaLiga - España', img: 'https://tmssl.akamaized.net/images/wappen/head/418.png', link: 'resultados.html' },
        { name: 'FC Barcelona', meta: 'LaLiga - España', img: 'https://tmssl.akamaized.net/images/wappen/head/131.png', link: 'resultados.html' },
        { name: 'Manchester City', meta: 'Premier League - Inglaterra', img: 'https://tmssl.akamaized.net/images/wappen/head/281.png', link: 'resultados.html' },
        { name: 'Arsenal', meta: 'Premier League - Inglaterra', img: 'https://tmssl.akamaized.net/images/wappen/head/11.png', link: 'resultados.html' },
        { name: 'Bayern Múnich', meta: 'Bundesliga - Alemania', img: 'https://tmssl.akamaized.net/images/wappen/head/27.png', link: 'resultados.html' },
        { name: 'PSG', meta: 'Ligue 1 - Francia', img: 'https://tmssl.akamaized.net/images/wappen/head/583.png', link: 'resultados.html' }
    ];

    if (searchInput && resultsContainer) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            
            if (query.length < 2) {
                resultsContainer.classList.remove('active');
                return;
            }

            const results = mockData.filter(item => 
                item.name.toLowerCase().includes(query) || 
                item.meta.toLowerCase().includes(query)
            );

            renderResults(results);
        });

        const renderResults = (results) => {
            resultsContainer.innerHTML = '';
            
            if (results.length === 0) {
                resultsContainer.innerHTML = '<div class="search-no-results">No se encontraron resultados</div>';
            } else {
                results.forEach(result => {
                    const item = document.createElement('div');
                    item.className = 'search-result-item';
                    item.innerHTML = `
                        <img src="${result.img}" alt="${result.name}">
                        <div class="search-result-info">
                            <span class="search-result-name">${result.name}</span>
                            <span class="search-result-meta">${result.meta}</span>
                        </div>
                    `;
                    item.addEventListener('click', () => {
                        window.location.href = result.link;
                    });
                    resultsContainer.appendChild(item);
                });
            }
            
            resultsContainer.classList.add('active');
        };

        // Close search results when clicking outside
        window.addEventListener('click', (e) => {
            if (!searchBar.contains(e.target)) {
                resultsContainer.classList.remove('active');
            }
        });

        // Page content filtering
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            
            // Filter player cards on index
            const cards = document.querySelectorAll('.player-card');
            cards.forEach(card => {
                const name = card.querySelector('h3')?.textContent.toLowerCase() || '';
                const team = card.querySelector('.team-info')?.textContent.toLowerCase() || '';
                if (name.includes(query) || team.includes(query)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });

            // Filter table rows on mercado
            const rows = document.querySelectorAll('.data-table tbody tr');
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                if (text.includes(query)) {
                    row.style.display = 'table-row';
                } else {
                    row.style.display = 'none';
                }
            });
            
            // Filter league panels on resultados
            const leagues = document.querySelectorAll('.league-panel');
            leagues.forEach(league => {
                const text = league.textContent.toLowerCase();
                if (text.includes(query)) {
                    league.style.display = 'block';
                } else {
                    league.style.display = 'none';
                }
            });

            // Filter channel cards on directo
            const channels = document.querySelectorAll('.channel-card');
            channels.forEach(channel => {
                const text = channel.textContent.toLowerCase();
                if (text.includes(query)) {
                    channel.style.display = 'block';
                } else {
                    channel.style.display = 'none';
                }
            });
        });
    }
});
