/**
 * NexusBlog Live Search
 * Filters posts in real-time based on title and content.
 */

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const postsGrid = document.getElementById('postsGrid');

    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        performSearch(query);
    });

    function performSearch(query) {
        if (!postsGrid) return;

        if (query === "") {
            renderPosts('all');
            return;
        }

        const filtered = blogPosts.filter(post =>
            post.title.toLowerCase().includes(query) ||
            post.excerpt.toLowerCase().includes(query) ||
            post.category.toLowerCase().includes(query)
        );

        if (filtered.length > 0) {
            renderFilteredPosts(filtered, query);
        } else {
            postsGrid.innerHTML = `
                <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                    <i class="fas fa-search-minus" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
                    <h3>No insights found for "${query}"</h3>
                    <p>Try different keywords or explore our categories.</p>
                </div>
            `;
        }
    }

    function highlightText(text, query) {
        if (!query) return text;
        const re = new RegExp(`(${query})`, 'gi');
        return text.replace(re, '<mark class="highlight">$1</mark>');
    }

    function renderFilteredPosts(posts, query) {
        postsGrid.innerHTML = posts.map(post => {
            const isLiked = auth.isLoggedIn() && post.likedBy && post.likedBy.includes(auth.currentUser.email);
            return `
            <article class="post-card glass-card reveal active">
                <div class="post-img-wrapper">
                    <img src="${post.image}" alt="${post.title}" loading="lazy">
                    <span class="post-category">${post.category}</span>
                    <button class="post-like-btn ${isLiked ? 'active' : ''}" onclick="event.preventDefault(); handleLike(${post.id})">
                        <i class="${isLiked ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
                <div class="post-info">
                    <div class="post-meta">
                        <span><i class="far fa-calendar"></i> ${post.date}</span>
                        <span><i class="far fa-eye"></i> ${post.views || 0}</span>
                    </div>
                    <a href="post.html?id=${post.id}"><h3>${highlightText(post.title, query)}</h3></a>
                    <p class="post-excerpt">${highlightText(post.excerpt, query)}</p>
                    <div class="post-footer">
                        <div class="author">
                            <img src="${post.authorImg}" alt="${post.author}" class="author-img">
                            <span class="author-name">${post.author}</span>
                        </div>
                        <div class="post-stats">
                            <span><i class="fas fa-heart" style="color: #ff4757;"></i> ${post.likes || 0}</span>
                        </div>
                    </div>
                </div>
            </article>
        `}).join('');
    }
});
