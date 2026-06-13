/**
 * VIVID PRISM - CORE LOGIC
 */

const Store = {
    posts: [],

    init() {
        this.loadPosts();
        this.render();
        this.attachListeners();
        this.initGSAP();
        this.showWelcomeSystem();
    },

    loadPosts() {
        const saved = localStorage.getItem('prism_posts');
        if (saved) {
            this.posts = JSON.parse(saved);
        } else {
            this.posts = [
                {
                    id: 1,
                    title: "Neon Dreams: The Void",
                    category: "Tech",
                    excerpt: "Exploring the aesthetic of virtual emptiness in high-frequency trading zones.",
                    content: "The neon glow of high-frequency trading terminals isn't just a byproduct—it's the heartbeat of modern finance. In this study, we look at the psychological impact of constant chromatic saturation in trading environments.",
                    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1000",
                    date: "14 Feb 2024",
                    author: "Prism Architect",
                    views: 450
                },
                {
                    id: 2,
                    title: "Cybernetic Botany",
                    category: "Bio",
                    excerpt: "Interfacing carbon-neutral silicon with local fungal networks for zero-energy computation.",
                    content: "Mycelium networks are the original decentralized internet. By bridging these networks with low-power silicon arrays, we are witnessing the birth of truly sustainable computation.",
                    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000",
                    date: "12 Feb 2024",
                    author: "Eco Operator",
                    views: 1240
                },
                {
                    id: 3,
                    title: "The Art of Hyper-Shift",
                    category: "Design",
                    excerpt: "Why the modern web is moving toward high-contrast, bento-box layouts.",
                    content: "Modular, high-contrast layouts are the response to information overload. By segmenting data into distinct, prismatic cells, we improve cognitive absorption and user satisfaction.",
                    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=1000",
                    date: "10 Feb 2024",
                    author: "Pixel Master",
                    views: 3100
                },
                {
                    id: 4,
                    title: "Deep Ethics of AI Empathy",
                    category: "Ethics",
                    excerpt: "Allocating rights to synthetic entities that exhibit emotional thermal noise.",
                    content: "When an AI exhibits emotional variance that isn't programmed, where does the machine end and the entity begin? This report challenges our current legal frameworks for synthetic rights.",
                    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
                    date: "08 Feb 2024",
                    author: "Ethos Prime",
                    views: 890
                },
                {
                    id: 5,
                    title: "Quantum Branding 101",
                    category: "Design",
                    excerpt: "Using probability-based color shifting for subconscious brand persistence.",
                    content: "Colors that change based on user interaction state create a dynamic 'memory imprint' that static logos simply cannot match. Welcome to the era of the liquid brand.",
                    image: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?auto=format&fit=crop&q=80&w=1000",
                    date: "05 Feb 2024",
                    author: "Vivid One",
                    views: 2200
                }
            ];
            localStorage.setItem('prism_posts', JSON.stringify(this.posts));
        }
    },

    render(filter = 'all') {
        const grid = document.getElementById('mainGrid');
        if (!grid) return;

        const filtered = filter === 'all'
            ? this.posts
            : this.posts.filter(p => p.category.toLowerCase() === filter.toLowerCase());

        grid.innerHTML = filtered.map(post => `
            <article class="card reveal">
                <img src="${post.image}" class="card-img" alt="${post.title}">
                <span class="tag">${post.category}</span>
                <h3 class="card-title">${post.title}</h3>
                <p style="color: var(--clr-muted); margin-bottom: 25px; font-size: 0.9rem;">${post.excerpt}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 20px;">
                    <a href="post.html?id=${post.id}" class="btn" style="padding: 10px 20px; font-size: 0.6rem;">Initialize Read</a>
                    <span style="font-size: 0.7rem; opacity: 0.5;">${post.views} VIEWS</span>
                </div>
            </article>
        `).join('');

        this.initGSAP();
        this.updateAuthUI();
    },

    updateAuthUI() {
        const container = document.getElementById('authContainer');
        if (!container) return;
        const user = JSON.parse(localStorage.getItem('nexus_current_user'));

        if (user) {
            container.innerHTML = `
                <a href="profile.html" style="text-decoration:none; color:white; font-weight:700;">${user.name.toUpperCase()}</a>
                <button onclick="Store.logout()" class="btn btn-outline" style="padding: 8px; margin-left: 15px;"><i class="fas fa-power-off"></i></button>
            `;
        } else {
            container.innerHTML = `<button onclick="Auth.showModal()" class="btn btn-outline" style="padding: 8px 20px; font-size: 0.7rem;">Enter Terminal</button>`;
        }
    },

    logout() {
        localStorage.removeItem('nexus_current_user');
        location.reload();
    },

    initGSAP() {
        gsap.registerPlugin(ScrollTrigger);

        gsap.to('.reveal', {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '#mainGrid',
                start: "top 80%"
            }
        });

        // Hero Parallax
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (document.querySelector('.hero h1')) {
                document.querySelector('.hero h1').style.transform = `translateY(${scrolled * 0.3}px)`;
            }
        });
    },

    attachListeners() {
        document.querySelectorAll('.filter-chip').forEach(chip => {
            chip.onclick = () => {
                document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                this.render(chip.dataset.filter);
            };
        });

        const searchTrigger = document.getElementById('searchTrigger');
        if (searchTrigger) {
            searchTrigger.onclick = () => {
                document.getElementById('searchOverlay').style.display = 'grid';
                document.getElementById('searchInput').focus();
            };
        }
    },

    showWelcomeSystem() {
        if (!localStorage.getItem('prism_visited')) {
            setTimeout(() => {
                const guide = document.createElement('div');
                guide.className = 'overlay';
                guide.id = 'guideOverlay';
                guide.style.display = 'grid';
                guide.innerHTML = `
                    <div class="modal-content" style="text-align:center;">
                        <h2 style="font-family:var(--font-head); font-size: 2rem; margin-bottom: 20px;">SYSTEM_MANUAL</h2>
                        <ul style="list-style:none; text-align:left; color:var(--clr-muted); margin-bottom: 40px; display:inline-block;">
                            <li style="margin-bottom:15px;"><span style="color:var(--clr-primary);">01.</span> Use the TOP NAVIGATION for system pages.</li>
                            <li style="margin-bottom:15px;"><span style="color:var(--clr-primary);">02.</span> Use the SEARCH ICON to scan the database.</li>
                            <li style="margin-bottom:15px;"><span style="color:var(--clr-primary);">03.</span> Register as an OPERATOR to publish your own intel.</li>
                        </ul>
                        <button class="btn" onclick="document.getElementById('guideOverlay').remove(); localStorage.setItem('prism_visited', true)">I UNDERSTAND</button>
                    </div>
                `;
                document.body.appendChild(guide);
            }, 1000);
        }
    },

    notify(msg) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed; bottom: 40px; right: 40px;
            background: var(--grad-prism); color: white; padding: 15px 30px;
            border-radius: 12px; font-weight: 700; z-index: 3000;
        `;
        toast.innerText = msg.toUpperCase();
        document.body.appendChild(toast);
        gsap.from(toast, { x: 100, opacity: 0 });
        setTimeout(() => {
            gsap.to(toast, { x: 100, opacity: 0, onComplete: () => toast.remove() });
        }, 3000);
    }
};

document.addEventListener('DOMContentLoaded', () => Store.init());
