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

/***/ "./src/public/login.js":
/*!*****************************!*\
  !*** ./src/public/login.js ***!
  \*****************************/
/***/ (() => {

eval("\r\n\r\nasync function loginHandler(evt){\r\n    evt.preventDefault();\r\n    const userName = document.querySelector(\"#username\").value;\r\n    const passWord = document.querySelector(\"#password\").value;\r\n    if (userName.length < 1 || passWord.length < 1) {\r\n        const warning = document.querySelector(\".alert-warning\");\r\n        warning.style.display = \"block\";\r\n\r\n        setTimeout(() => {\r\n            warning.style.display = \"none\";\r\n        }, 3000);\r\n    } else {\r\n        //判断登录\r\n        const userData = {\r\n            username: userName,\r\n            password: passWord\r\n        };\r\n\r\n        const options = {\r\n            method: 'POST',\r\n            headers: {\r\n                'Content-Type': 'application/json'\r\n            },\r\n            body: JSON.stringify(userData)\r\n        };\r\n\r\n\r\n        const res = await fetch('/api/login', options);\r\n        const result = await res.json();\r\n        if (result.message === \"USER REGISTERED\") {\r\n            window.location.href = result.redirectUrl;\r\n        } else {\r\n            const danger = document.querySelector(\".alert-danger\");\r\n            danger.style.display = \"block\";\r\n            const content = document.createTextNode(result.message);\r\n            danger.appendChild(content);\r\n            setTimeout(() => {\r\n                danger.style.display = \"none\";\r\n            }, 3000);\r\n        }\r\n    }\r\n}\r\n\r\nasync function registerHandler(evt) {\r\n    evt.preventDefault();\r\n    const userName = document.querySelector(\"#username\").value;\r\n    const passWord = document.querySelector(\"#password\").value;\r\n    //如果两个输入框任意一个没有内容\r\n    if (userName.length < 1 || passWord.length < 1) {\r\n        const warning = document.querySelector(\".alert-warning\");\r\n        warning.style.display = \"block\";\r\n        setTimeout(() => {\r\n            warning.style.display = \"none\";\r\n        }, 3000);\r\n    } else {\r\n        const userData = {\r\n            username: userName,\r\n            password: passWord\r\n        };\r\n\r\n        const options = {\r\n            method: 'POST',\r\n            headers: {\r\n                'Content-Type': 'application/json'\r\n            },\r\n            body: JSON.stringify(userData)\r\n        };\r\n\r\n\r\n        const res = await fetch('/api/register', options);\r\n        const result = await res.json();\r\n        if (result.message === \"USER REGISTERED\") {\r\n            window.location.href = result.redirectUrl;\r\n        } else {\r\n            const danger = document.querySelector(\".alert-danger\");\r\n            danger.style.display = \"block\";\r\n            const content = document.createTextNode(result.message);\r\n            danger.appendChild(content);\r\n            setTimeout(() => {\r\n                danger.style.display = \"none\";\r\n            }, 3000);\r\n        }\r\n    }\r\n}\r\n\r\n\r\nasync function main() {\r\n    document.querySelector(\"#loginBtn\").addEventListener(\"click\", loginHandler);\r\n    document.querySelector(\"#registerBtn\").addEventListener(\"click\", registerHandler);\r\n}\r\n\r\ndocument.addEventListener('DOMContentLoaded', main);\n\n//# sourceURL=webpack://final-project-shutongzhang2023/./src/public/login.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/public/login.js"]();
/******/ 	
/******/ })()
;