document.addEventListener('DOMContentLoaded', main);

async function main() {
    const params = window.location.search.split("=");
    const animeId = params[1];
    const res = await fetch(`/api/anime/${animeId}`);
    const animeDetails = await res.json();
    if (animeDetails.error){
        console.log("error");
    } else {
        const title = document.querySelector("#title");
        const titleContent = document.createTextNode(animeDetails.data.name);
        title.appendChild(titleContent);

        const commentList = animeDetails.data.comments;
        const divs = commentList.map(m => {
            const animeBlock = document.createElement('div');
            animeBlock.className = 'animeBlock';

            const profileImgDiv = document.createElement('div');
            profileImgDiv.className = 'profile-img';
            const img = document.createElement('img');
            img.src = 'user.jpg';
            profileImgDiv.appendChild(img);


            const textContainer = document.createElement('div');
            textContainer.className = 'text-container';

            const usernameDiv = document.createElement('div');
            usernameDiv.className = 'username';
            usernameDiv.textContent = m.user;

            const commentDiv = document.createElement('div');
            commentDiv.className = 'comment';
            commentDiv.textContent = m.content;

            textContainer.appendChild(usernameDiv);
            textContainer.appendChild(commentDiv);
            animeBlock.appendChild(profileImgDiv);
            animeBlock.appendChild(textContainer);
            return animeBlock;
        })

        const commentBlock = document.querySelector("#commentBlock");
        console.log(commentBlock)
        divs.forEach(div => {
            commentBlock.appendChild(div);
        });
    }

    //event handler
    const toFollowing = document.querySelector("#followingList");
    const toForum = document.querySelector("#Forum");
    const submitBtn = document.querySelector("#submit");

    toFollowing.addEventListener('click', function () {
        window.location.href = 'following.html';
    });

    toForum.addEventListener('click', function () {
        window.location.href = 'forum.html';
    });

    submitBtn.addEventListener('click', handleSubmit);
}

async function handleSubmit(evt){
    evt.preventDefault();

    const text = document.getElementById('textarea').value;
    const param = window.location.search.split("=");
    const animeid = param[1];
    
    if (text != ""){
        const data = {
            id: animeid,
            comment: text
        };

        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        };


        const res = await fetch('/api/addComment', options);
        const result = await res.json();
        if (result.error) {
            console.log("error");
        } else {
            window.location.href = `eachForum.html?animeId=${animeid}`;
        }
    } else {
        console.log("there is no content in the box")
    }
    
}