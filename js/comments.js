/**
 * NexusBlog Comment System
 * Handles interactions, storage, and dynamic rendering for comments.
 */

class CommentSystem {
    constructor(postId) {
        this.postId = postId;
        this.storageKey = `nexus_comments_${this.postId}`;
        this.comments = this.loadComments();
        this.form = document.getElementById('commentForm');
        this.list = document.getElementById('commentList');

        this.init();
    }

    init() {
        if (!this.form || !this.list) return;

        this.render();
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    loadComments() {
        const saved = localStorage.getItem(this.storageKey);
        return saved ? JSON.parse(saved) : [
            {
                id: Date.now() - 100000,
                name: "FutureThinker",
                text: "This is exactly what I was looking for! The implications for global scaling are massive.",
                date: "2 hours ago",
                likes: 5
            }
        ];
    }

    saveComments() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.comments));
    }

    handleSubmit(e) {
        e.preventDefault();
        const nameInput = document.getElementById('commentName');
        const textInput = document.getElementById('commentText');

        const newComment = {
            id: Date.now(),
            name: nameInput.value,
            text: textInput.value,
            date: "Just now",
            likes: 0
        };

        this.comments.unshift(newComment);
        this.saveComments();
        this.render();

        // Reset form
        this.form.reset();

        // Animation
        const firstItem = this.list.firstElementChild;
        gsap.from(firstItem, { opacity: 0, x: -20, duration: 0.5 });
    }

    likeComment(id) {
        const comment = this.comments.find(c => c.id === id);
        if (comment) {
            comment.likes++;
            this.saveComments();
            this.render();
        }
    }

    deleteComment(id) {
        this.comments = this.comments.filter(c => c.id !== id);
        this.saveComments();
        this.render();
    }

    render() {
        if (this.comments.length === 0) {
            this.list.innerHTML = `<p style="text-align: center; color: var(--text-muted);">No comments yet. Be the first to share your thoughts!</p>`;
            return;
        }

        this.list.innerHTML = this.comments.map(c => `
            <div class="comment-item">
                <div class="comment-avatar">${c.name.charAt(0).toUpperCase()}</div>
                <div class="comment-body">
                    <div class="comment-meta">
                        <span class="comment-author">${c.name}</span>
                        <span class="comment-date">${c.date}</span>
                    </div>
                    <p>${c.text}</p>
                    <div class="comment-actions">
                        <button onclick="commentsApp.likeComment(${c.id})">
                            <i class="far fa-thumbs-up"></i> ${c.likes} Likes
                        </button>
                        <button onclick="commentsApp.deleteComment(${c.id})">
                            <i class="far fa-trash-alt"></i> Delete
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Initialize Comment System
let commentsApp;
document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const postId = params.get('id') || 'home';
    commentsApp = new CommentSystem(postId);
});
