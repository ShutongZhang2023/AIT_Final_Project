document.addEventListener('DOMContentLoaded', main);

async function main() {
    const createBtn = document.querySelector('#create');
    createBtn.addEventListener('click', handleShowForm);
    const showBtn = document.querySelector('#show');
    showBtn.addEventListener('click', handleShowAll);

    const toFollowing = document.querySelector("#followingList");
    const toForum = document.querySelector("#Forum");

    toFollowing.addEventListener('click', function () {
        window.location.href = 'following.html';
    });

    toForum.addEventListener('click', function () {
        window.location.href = 'forum.html';
    });

    //loading data
    const table = document.querySelector("#allAnime");
    const res = await fetch('/api/addAnime');
    const animes = await res.json();
    const divs = animes.map(m => {
        const animeBlock = document.createElement('div');
        animeBlock.className = "animeSearch";
        animeBlock.id = m.id;

        const div = document.createElement('div');
        div.textContent = `${m.name}`;
        const button = document.createElement('button');
        const content = document.createTextNode("Add");
        button.appendChild(content);
        button.addEventListener("click", handleAppend);

        animeBlock.appendChild(div);
        animeBlock.appendChild(button);

        return animeBlock;
    })
    divs.forEach(div => {
        table.appendChild(div);
    });
}

function handleShowForm(evt){
    const form = document.querySelector("#formToCreate");
    form.style.display = "block";
    const submit = document.querySelector("#formSubmit");
    submit.addEventListener('click', handleAdd);
}

function handleShowAll(evt){
    const table = document.querySelector("#allAnime");
    table.style.display = "block";
}

async function handleAdd(evt){
    evt.preventDefault();

    const name = document.getElementById('name').value;
    const startingTime = document.getElementById('starting-time').value;
    const day = document.getElementById('update-date').value;
    const episodesNum = parseInt(document.getElementById('total-episodes').value, 10);
    const cover = document.getElementById('cover').value;

    if (!name || !startingTime || !day || episodesNum === null || !cover) {
        const alert = document.createElement('div');
        alert.className = "standard";
        const alertContent = document.createTextNode("Information Missing");
        alert.appendChild(alertContent);
        const body = document.querySelector("body");
        body.appendChild(alert);
        return;
    }

    const animeData = {
        name: name,
        startingTime: new Date(startingTime),
        day: day,
        episodesNum: episodesNum,
        imageUrl: cover
    };

    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(animeData)
    };


    const res = await fetch('/api/addAnime', options);
    const result = await res.json();
    if (result.data) {
        //删除form中的数据
        const form = document.querySelector("#formToCreate");
        form.style.display = "none";
        document.getElementById('animeForm').reset();

        const alert = document.createElement('div');
        alert.className = "standard";
        const alertContent = document.createTextNode("Successfully added anime!!!");
        alert.appendChild(alertContent);
        const body = document.querySelector("body");
        body.appendChild(alert);

        //修改all anime
        const animeBlock = document.createElement('div');
        animeBlock.className = "animeSearch";
        const div = document.createElement('div');
        div.textContent = name;
        const button = document.createElement('button');
        const content = document.createTextNode("Add");
        button.appendChild(content);
        animeBlock.appendChild(div);
        animeBlock.appendChild(button);
        const table = document.querySelector("#allAnime");
        table.appendChild(animeBlock);
    } else {
        console.log('data was not saved')
    }
}

//handle append anime to user's database
async function handleAppend(evt){
    const animeId = this.parentNode.id;
    const animeData = {
        id: animeId
    };

    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(animeData)
    };

    const res = await fetch('/api/addAnimeToUser', options);
    const result = await res.json();
    let content = "";
    if(result.error){
        content = "Could not saved.";
    } else {
        if(result.data === "saved"){
            content = "Have added this anime to your following list";
        } else {
            content = "This anime is already in your following list";
        }
    }
    const alert = document.createElement('div');
    alert.className = "standard";
    const alertContent = document.createTextNode(content);
    alert.appendChild(alertContent);
    const body = document.querySelector("body");
    body.appendChild(alert);
}