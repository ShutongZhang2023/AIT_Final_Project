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

/***/ "./src/private/forum.js":
/*!******************************!*\
  !*** ./src/private/forum.js ***!
  \******************************/
/***/ (() => {

eval("async function handleForum() {\r\n    const animeId = this.id;\r\n    window.location.href = `eachForum.html?animeId=${animeId}`;\r\n}\r\nasync function main() {\r\n    //loading data\r\n    const table = document.querySelector(\"#animeTableBody\");\r\n    const res = await fetch('/api/addAnime');\r\n    const animes = await res.json();\r\n    \r\n    const divs = animes.map(m => {\r\n        const animeBlock = document.createElement('tr');\r\n\r\n        const name = document.createElement('td');\r\n        name.textContent = `${m.name}`;\r\n        const buttonBlock = document.createElement('td');\r\n        const btn = document.createElement('button');\r\n        btn.classList.add(\"btn\", \"float-right\");\r\n        btn.textContent = \"Go to Forum\";\r\n        btn.id = m.id;\r\n        btn.addEventListener(\"click\", handleForum);\r\n        buttonBlock.appendChild(btn);\r\n\r\n        animeBlock.appendChild(name);\r\n        animeBlock.appendChild(buttonBlock);\r\n        return animeBlock;\r\n    });\r\n\r\n    divs.forEach(div => {\r\n        table.appendChild(div);\r\n    });\r\n\r\n    const toFollowing = document.querySelector(\"#followingList\");\r\n    const toForum = document.querySelector(\"#Forum\");\r\n\r\n    toFollowing.addEventListener('click', function () {\r\n        window.location.href = 'following.html';\r\n    });\r\n\r\n    toForum.addEventListener('click', function () {\r\n        window.location.href = 'forum.html';\r\n    });\r\n}\r\n\r\ndocument.addEventListener('DOMContentLoaded', main);\r\n\r\n\n\n//# sourceURL=webpack://final-project-shutongzhang2023/./src/private/forum.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/private/forum.js"]();
/******/ 	
/******/ })()
;