async function handleDelete() {
    const thisParent = this.parentNode;
    const bigParent = thisParent.parentNode;
    const animeId = thisParent.parentNode.id;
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

    const res = await fetch('/api/deleteAnime', options);
    const result = await res.json();
    if (result.error) {
        console.log("Failed to delete");
    } else {
        bigParent.style.display = "none";
    }
}

async function main() {
    //loading data
    const res = await fetch('/api/getUserInfo');
    const animes = await res.json();
    if (animes.data){
        const divs = animes.data.map(m => {
            const animeBlock = document.createElement('div');
            animeBlock.className = "eachAnime";
            animeBlock.id = m.id;

            const title = document.createElement('div');
            title.classList.add('centered', 'mt-2', 'mb-2');
            const h4 = document.createElement('h5');
            h4.textContent = `${m.name}`;
            title.appendChild(h4);
            animeBlock.appendChild(title);

            const imageBlock = document.createElement('div');
            imageBlock.classList.add('centered');
            const image = document.createElement('img');
            if (m.imageUrl) {
                image.src = `${m.imageUrl}`;
            } else {
                image.src = "../images/notfind.png";
            }
            image.alt = 'No image';
            image.className = "anime-image";
            imageBlock.appendChild(image);
            animeBlock.appendChild(imageBlock);

            const begin = document.createElement('div');
            begin.className = "m-2";
            const date = m.startingTime.split('T')[0];
            begin.textContent = `Beginning date: ${date}`;
            animeBlock.appendChild(begin);

            const Update = document.createElement('div');
            Update.textContent = `Update time: ${m.day}`;
            Update.className = "m-2";
            animeBlock.appendChild(Update);

            const episodes = document.createElement('div');
            episodes.className = "m-2";
            episodes.textContent = `Total episodes: ${m.episodesNum}`;
            animeBlock.appendChild(episodes);

            const btnFroumBlock = document.createElement('div');
            btnFroumBlock.classList.add('centered', 'mt-2', 'mb-2');
            const froumBtn = document.createElement('button');
            froumBtn.className = "btn";
            const froum = document.createTextNode("Go to Forum");
            froumBtn.appendChild(froum);
            btnFroumBlock.appendChild(froumBtn);
            animeBlock.appendChild(btnFroumBlock);

            const btnDeleteBlock = document.createElement('div');
            btnDeleteBlock.classList.add('centered', 'mt-2', 'mb-2');
            const deleteBtn = document.createElement('button');
            deleteBtn.className = "btn";
            const deleteContent = document.createTextNode("Delete");
            deleteBtn.appendChild(deleteContent);
            deleteBtn.addEventListener('click', handleDelete);
            btnDeleteBlock.appendChild(deleteBtn);
            animeBlock.appendChild(btnDeleteBlock);

            return animeBlock;
        });
        const allAnime = document.querySelector(".animeBlock");
        divs.forEach(div => {
            allAnime.appendChild(div);
        });
    } else {
        console.log(animes.error);
    }

    //跳转
    const toFollowing = document.querySelector("#followingList");
    const toForum = document.querySelector("#Forum");
    const toAddForm = document.querySelector("#toAddForm");

    toFollowing.addEventListener('click', function () {
        window.location.href = 'following.html';
    });

    toForum.addEventListener('click', function () {
        window.location.href = 'forum.html';
    });

    toAddForm.addEventListener('click', function () {
        window.location.href = 'following-add.html';
    });
}

document.addEventListener('DOMContentLoaded', main);