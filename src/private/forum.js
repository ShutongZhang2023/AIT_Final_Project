document.addEventListener('DOMContentLoaded', main);

async function main() {
    //loading data
    const table = document.querySelector("#animeTableBody");
    const res = await fetch('/api/addAnime');
    const animes = await res.json();
    
    const divs = animes.map(m => {
        const animeBlock = document.createElement('tr');

        const name = document.createElement('td');
        name.textContent = `${m.name}`;
        const buttonBlock = document.createElement('td');
        const btn = document.createElement('button');
        btn.classList.add("btn", "float-right");
        btn.textContent = "Go to Forum";
        btn.id = m.id;
        btn.addEventListener("click", handleForum);
        buttonBlock.appendChild(btn);

        animeBlock.appendChild(name);
        animeBlock.appendChild(buttonBlock);
        return animeBlock;
    });

    divs.forEach(div => {
        table.appendChild(div);
    });

    const toFollowing = document.querySelector("#followingList");
    const toForum = document.querySelector("#Forum");

    toFollowing.addEventListener('click', function () {
        window.location.href = 'following.html';
    });

    toForum.addEventListener('click', function () {
        window.location.href = 'forum.html';
    });
}

async function handleForum(evt){
    const animeId = this.id;
    window.location.href = `/eachforum.html?animeId=${animeId}`;
}