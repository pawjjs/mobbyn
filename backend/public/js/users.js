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

        section.append(name, data);
        usersDiv.appendChild(section);
    }
}

loadUsers();