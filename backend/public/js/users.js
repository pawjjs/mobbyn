const usersDiv = document.getElementById("users");

async function loadUsers() {
    try {
        const res = await fetch('/api/users/usersDB');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        renderUsers(await res.json());
    } catch (err) {
        usersDiv.textContent = "Users not loaded";
        console.error(err);
    }
}

function renderUsers(users) {
    usersDiv.replaceChildren();

    if (users.length === 0) {
        usersDiv.textContent = 'No users';
        return;
    }

    for (const user of users) {
        const section = document.createElement('section');
        section.className = 'user';

        const name = document.createElement('h3');
        name.textContent = user.username;

        const data = document.createElement('dl');
        for (const [key, value] of Object.entries(user)) {
            const dt = document.createElement('dt');
            dt.textContent = key;
            const dd = document.createElement('dd');
            dd.textContent = value;
            data.append(dt, dd);
        }

        const add_btn = document.createElement('button')
        add_btn.className = 'add_btn'
        add_btn.textContent = '+'
        add_btn.addEventListener('click', () => changePoints(user.id, 10));

        const sub_btn = document.createElement('button')
        sub_btn.className = 'sub_btn'
        sub_btn.textContent = '-'
        sub_btn.addEventListener('click', () => changePoints(user.id, -10));
        
        section.append(name, data, add_btn, sub_btn);
        usersDiv.appendChild(section);
    }
}

async function changePoints(userId, value) {
        try {
         const res = await fetch(`/api/users/${userId}/points`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ value }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        await loadUsers();
    } catch (err) {
        console.error('discard failed:', err);
    }
}

loadUsers();