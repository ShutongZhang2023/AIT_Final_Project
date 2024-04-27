/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/private/eachForum.js":
/*!**********************************!*\
  !*** ./src/private/eachForum.js ***!
  \**********************************/
/***/ (() => {

eval("async function handleSubmit(evt) {\r\n    evt.preventDefault();\r\n\r\n    const text = document.getElementById('textarea').value;\r\n    const param = window.location.search.split(\"=\");\r\n    const animeid = param[1];\r\n\r\n    if (text !== \"\") {\r\n        const data = {\r\n            id: animeid,\r\n            comment: text\r\n        };\r\n\r\n        const options = {\r\n            method: 'POST',\r\n            headers: {\r\n                'Content-Type': 'application/json'\r\n            },\r\n            body: JSON.stringify(data)\r\n        };\r\n\r\n\r\n        const res = await fetch('/api/addComment', options);\r\n        const result = await res.json();\r\n        if (result.error) {\r\n            console.log(\"error\");\r\n        } else {\r\n            window.location.href = `eachForum.html?animeId=${animeid}`;\r\n        }\r\n    } else {\r\n        console.log(\"there is no content in the box\");\r\n    }\r\n\r\n}\r\n\r\nasync function main() {\r\n    const params = window.location.search.split(\"=\");\r\n    const animeId = params[1];\r\n    const res = await fetch(`/api/anime/${animeId}`);\r\n    const animeDetails = await res.json();\r\n    if (animeDetails.error){\r\n        console.log(\"error\");\r\n    } else {\r\n        const title = document.querySelector(\"#title\");\r\n        const titleContent = document.createTextNode(animeDetails.data.name);\r\n        title.appendChild(titleContent);\r\n\r\n        const commentList = animeDetails.data.comments;\r\n        const divs = commentList.map(m => {\r\n            const animeBlock = document.createElement('div');\r\n            animeBlock.className = 'animeBlock';\r\n\r\n            const profileImgDiv = document.createElement('div');\r\n            profileImgDiv.className = 'profile-img';\r\n            const img = document.createElement('img');\r\n            img.src = \"../images/user.jpg\";\r\n            profileImgDiv.appendChild(img);\r\n\r\n\r\n            const textContainer = document.createElement('div');\r\n            textContainer.className = 'text-container';\r\n\r\n            const usernameDiv = document.createElement('div');\r\n            usernameDiv.className = 'username';\r\n            usernameDiv.textContent = m.user;\r\n\r\n            const commentDiv = document.createElement('div');\r\n            commentDiv.className = 'comment';\r\n            commentDiv.textContent = m.content;\r\n\r\n            textContainer.appendChild(usernameDiv);\r\n            textContainer.appendChild(commentDiv);\r\n            animeBlock.appendChild(profileImgDiv);\r\n            animeBlock.appendChild(textContainer);\r\n            return animeBlock;\r\n        });\r\n\r\n        const commentBlock = document.querySelector(\"#commentBlock\");\r\n        divs.forEach(div => {\r\n            commentBlock.appendChild(div);\r\n        });\r\n    }\r\n\r\n    //event handler\r\n    const toFollowing = document.querySelector(\"#followingList\");\r\n    const toForum = document.querySelector(\"#Forum\");\r\n    const submitBtn = document.querySelector(\"#submit\");\r\n\r\n    toFollowing.addEventListener('click', function () {\r\n        window.location.href = 'following.html';\r\n    });\r\n\r\n    toForum.addEventListener('click', function () {\r\n        window.location.href = 'forum.html';\r\n    });\r\n\r\n    submitBtn.addEventListener('click', handleSubmit);\r\n}\r\n\r\n\r\n\r\ndocument.addEventListener('DOMContentLoaded', main);\n\n//# sourceURL=webpack://final-project-shutongzhang2023/./src/private/eachForum.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/private/eachForum.js"]();
/******/ 	
/******/ })()
;