/**
 * SOLAR BLAZE AUTH
 */

const Auth = {
    showModal(type = 'login') {
        const overlay = document.getElementById('authOverlay');
        const body = document.getElementById('authBody');
        const title = document.getElementById('modalTitle');

        overlay.style.display = 'grid';
        title.innerHTML = type === 'login' ? 'Welcome back<i>.</i>' : 'Create Account<i>.</i>';

        body.innerHTML = type === 'login' ? `
            <form onsubmit="Auth.handleLogin(event)">
                <input type="email" id="email" placeholder="e-mail address" required>
                <input type="password" id="pass" placeholder="your secret passphrase" required>
                <button type="submit" class="btn" style="width: 100%;">Authenticate</button>
                <p style="margin-top: 24px; font-size: 0.9rem; text-align: center; color: var(--text-muted);">New researcher? <a href="#" onclick="Auth.showModal('signup')" style="color: var(--accent);">Create an account</a></p>
            </form>
        ` : `
            <form onsubmit="Auth.handleSignup(event)">
                <input type="text" id="name" placeholder="full identity name" required>
                <input type="email" id="email" placeholder="e-mail address" required>
                <input type="password" id="pass" placeholder="create passphrase" required>
                <button type="submit" class="btn" style="width: 100%;">Initialize</button>
                <p style="margin-top: 24px; font-size: 0.9rem; text-align: center; color: var(--text-muted);">Already a member? <a href="#" onclick="Auth.showModal('login')" style="color: var(--accent);">Login here</a></p>
            </form>
        `;

        overlay.onclick = (e) => {
            if (e.target === overlay) overlay.style.display = 'none';
        }
    },

    handleLogin(e) {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem('nexus_users')) || [];
        const user = users.find(u => u.email === document.getElementById('email').value && u.password === document.getElementById('pass').value);

        if (user) {
            localStorage.setItem('nexus_current_user', JSON.stringify(user));
            if (window.Store) Store.notify('Session Activated');
            setTimeout(() => location.reload(), 800);
        } else {
            if (window.Store) Store.notify('Validation Failed');
        }
    },

    handleSignup(e) {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem('nexus_users')) || [];
        const email = document.getElementById('email').value;

        if (users.find(u => u.email === email)) {
            if (window.Store) Store.notify('Account exists');
            return;
        }

        const newUser = {
            id: Date.now(),
            name: document.getElementById('name').value,
            email: email,
            password: document.getElementById('pass').value
        };

        users.push(newUser);
        localStorage.setItem('nexus_users', JSON.stringify(users));
        localStorage.setItem('nexus_current_user', JSON.stringify(newUser));

        if (window.Store) Store.notify('Account Created');
        setTimeout(() => location.reload(), 800);
    }
};
