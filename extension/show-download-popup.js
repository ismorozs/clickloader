/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../webextension-messages/dist/webextension-messages.js"
/*!**************************************************************!*\
  !*** ../webextension-messages/dist/webextension-messages.js ***!
  \**************************************************************/
(module) {

(function webpackUniversalModuleDefinition(root, factory) {
	if(true)
		module.exports = factory();
	else // removed by dead control flow
{}
})(this, () => {
return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/webextension-polyfill/dist/browser-polyfill.min.js"
/*!*************************************************************************!*\
  !*** ./node_modules/webextension-polyfill/dist/browser-polyfill.min.js ***!
  \*************************************************************************/
(module, exports) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;(function(a,b){if(true)!(__WEBPACK_AMD_DEFINE_ARRAY__ = [module], __WEBPACK_AMD_DEFINE_FACTORY__ = (b),
		__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
		(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
		__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));else // removed by dead control flow
// removed by dead control flow
{ var c; }})("undefined"==typeof globalThis?"undefined"==typeof self?this:self:globalThis,function(a){"use strict";if(!(globalThis.chrome&&globalThis.chrome.runtime&&globalThis.chrome.runtime.id))throw new Error("This script should only be loaded in a browser extension.");if(!(globalThis.browser&&globalThis.browser.runtime&&globalThis.browser.runtime.id)){a.exports=(a=>{const b={alarms:{clear:{minArgs:0,maxArgs:1},clearAll:{minArgs:0,maxArgs:0},get:{minArgs:0,maxArgs:1},getAll:{minArgs:0,maxArgs:0}},bookmarks:{create:{minArgs:1,maxArgs:1},get:{minArgs:1,maxArgs:1},getChildren:{minArgs:1,maxArgs:1},getRecent:{minArgs:1,maxArgs:1},getSubTree:{minArgs:1,maxArgs:1},getTree:{minArgs:0,maxArgs:0},move:{minArgs:2,maxArgs:2},remove:{minArgs:1,maxArgs:1},removeTree:{minArgs:1,maxArgs:1},search:{minArgs:1,maxArgs:1},update:{minArgs:2,maxArgs:2}},browserAction:{disable:{minArgs:0,maxArgs:1,fallbackToNoCallback:!0},enable:{minArgs:0,maxArgs:1,fallbackToNoCallback:!0},getBadgeBackgroundColor:{minArgs:1,maxArgs:1},getBadgeText:{minArgs:1,maxArgs:1},getPopup:{minArgs:1,maxArgs:1},getTitle:{minArgs:1,maxArgs:1},openPopup:{minArgs:0,maxArgs:0},setBadgeBackgroundColor:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},setBadgeText:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},setIcon:{minArgs:1,maxArgs:1},setPopup:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},setTitle:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0}},browsingData:{remove:{minArgs:2,maxArgs:2},removeCache:{minArgs:1,maxArgs:1},removeCookies:{minArgs:1,maxArgs:1},removeDownloads:{minArgs:1,maxArgs:1},removeFormData:{minArgs:1,maxArgs:1},removeHistory:{minArgs:1,maxArgs:1},removeLocalStorage:{minArgs:1,maxArgs:1},removePasswords:{minArgs:1,maxArgs:1},removePluginData:{minArgs:1,maxArgs:1},settings:{minArgs:0,maxArgs:0}},commands:{getAll:{minArgs:0,maxArgs:0}},contextMenus:{remove:{minArgs:1,maxArgs:1},removeAll:{minArgs:0,maxArgs:0},update:{minArgs:2,maxArgs:2}},cookies:{get:{minArgs:1,maxArgs:1},getAll:{minArgs:1,maxArgs:1},getAllCookieStores:{minArgs:0,maxArgs:0},remove:{minArgs:1,maxArgs:1},set:{minArgs:1,maxArgs:1}},devtools:{inspectedWindow:{eval:{minArgs:1,maxArgs:2,singleCallbackArg:!1}},panels:{create:{minArgs:3,maxArgs:3,singleCallbackArg:!0},elements:{createSidebarPane:{minArgs:1,maxArgs:1}}}},downloads:{cancel:{minArgs:1,maxArgs:1},download:{minArgs:1,maxArgs:1},erase:{minArgs:1,maxArgs:1},getFileIcon:{minArgs:1,maxArgs:2},open:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},pause:{minArgs:1,maxArgs:1},removeFile:{minArgs:1,maxArgs:1},resume:{minArgs:1,maxArgs:1},search:{minArgs:1,maxArgs:1},show:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0}},extension:{isAllowedFileSchemeAccess:{minArgs:0,maxArgs:0},isAllowedIncognitoAccess:{minArgs:0,maxArgs:0}},history:{addUrl:{minArgs:1,maxArgs:1},deleteAll:{minArgs:0,maxArgs:0},deleteRange:{minArgs:1,maxArgs:1},deleteUrl:{minArgs:1,maxArgs:1},getVisits:{minArgs:1,maxArgs:1},search:{minArgs:1,maxArgs:1}},i18n:{detectLanguage:{minArgs:1,maxArgs:1},getAcceptLanguages:{minArgs:0,maxArgs:0}},identity:{launchWebAuthFlow:{minArgs:1,maxArgs:1}},idle:{queryState:{minArgs:1,maxArgs:1}},management:{get:{minArgs:1,maxArgs:1},getAll:{minArgs:0,maxArgs:0},getSelf:{minArgs:0,maxArgs:0},setEnabled:{minArgs:2,maxArgs:2},uninstallSelf:{minArgs:0,maxArgs:1}},notifications:{clear:{minArgs:1,maxArgs:1},create:{minArgs:1,maxArgs:2},getAll:{minArgs:0,maxArgs:0},getPermissionLevel:{minArgs:0,maxArgs:0},update:{minArgs:2,maxArgs:2}},pageAction:{getPopup:{minArgs:1,maxArgs:1},getTitle:{minArgs:1,maxArgs:1},hide:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},setIcon:{minArgs:1,maxArgs:1},setPopup:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},setTitle:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},show:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0}},permissions:{contains:{minArgs:1,maxArgs:1},getAll:{minArgs:0,maxArgs:0},remove:{minArgs:1,maxArgs:1},request:{minArgs:1,maxArgs:1}},runtime:{getBackgroundPage:{minArgs:0,maxArgs:0},getPlatformInfo:{minArgs:0,maxArgs:0},openOptionsPage:{minArgs:0,maxArgs:0},requestUpdateCheck:{minArgs:0,maxArgs:0},sendMessage:{minArgs:1,maxArgs:3},sendNativeMessage:{minArgs:2,maxArgs:2},setUninstallURL:{minArgs:1,maxArgs:1}},sessions:{getDevices:{minArgs:0,maxArgs:1},getRecentlyClosed:{minArgs:0,maxArgs:1},restore:{minArgs:0,maxArgs:1}},storage:{local:{clear:{minArgs:0,maxArgs:0},get:{minArgs:0,maxArgs:1},getBytesInUse:{minArgs:0,maxArgs:1},remove:{minArgs:1,maxArgs:1},set:{minArgs:1,maxArgs:1}},managed:{get:{minArgs:0,maxArgs:1},getBytesInUse:{minArgs:0,maxArgs:1}},sync:{clear:{minArgs:0,maxArgs:0},get:{minArgs:0,maxArgs:1},getBytesInUse:{minArgs:0,maxArgs:1},remove:{minArgs:1,maxArgs:1},set:{minArgs:1,maxArgs:1}}},tabs:{captureVisibleTab:{minArgs:0,maxArgs:2},create:{minArgs:1,maxArgs:1},detectLanguage:{minArgs:0,maxArgs:1},discard:{minArgs:0,maxArgs:1},duplicate:{minArgs:1,maxArgs:1},executeScript:{minArgs:1,maxArgs:2},get:{minArgs:1,maxArgs:1},getCurrent:{minArgs:0,maxArgs:0},getZoom:{minArgs:0,maxArgs:1},getZoomSettings:{minArgs:0,maxArgs:1},goBack:{minArgs:0,maxArgs:1},goForward:{minArgs:0,maxArgs:1},highlight:{minArgs:1,maxArgs:1},insertCSS:{minArgs:1,maxArgs:2},move:{minArgs:2,maxArgs:2},query:{minArgs:1,maxArgs:1},reload:{minArgs:0,maxArgs:2},remove:{minArgs:1,maxArgs:1},removeCSS:{minArgs:1,maxArgs:2},sendMessage:{minArgs:2,maxArgs:3},setZoom:{minArgs:1,maxArgs:2},setZoomSettings:{minArgs:1,maxArgs:2},update:{minArgs:1,maxArgs:2}},topSites:{get:{minArgs:0,maxArgs:0}},webNavigation:{getAllFrames:{minArgs:1,maxArgs:1},getFrame:{minArgs:1,maxArgs:1}},webRequest:{handlerBehaviorChanged:{minArgs:0,maxArgs:0}},windows:{create:{minArgs:0,maxArgs:1},get:{minArgs:1,maxArgs:2},getAll:{minArgs:0,maxArgs:1},getCurrent:{minArgs:0,maxArgs:1},getLastFocused:{minArgs:0,maxArgs:1},remove:{minArgs:1,maxArgs:1},update:{minArgs:2,maxArgs:2}}};if(0===Object.keys(b).length)throw new Error("api-metadata.json has not been included in browser-polyfill");class c extends WeakMap{constructor(a,b=void 0){super(b),this.createItem=a}get(a){return this.has(a)||this.set(a,this.createItem(a)),super.get(a)}}const d=a=>a&&"object"==typeof a&&"function"==typeof a.then,e=(b,c)=>(...d)=>{a.runtime.lastError?b.reject(new Error(a.runtime.lastError.message)):c.singleCallbackArg||1>=d.length&&!1!==c.singleCallbackArg?b.resolve(d[0]):b.resolve(d)},f=a=>1==a?"argument":"arguments",g=(a,b)=>function(c,...d){if(d.length<b.minArgs)throw new Error(`Expected at least ${b.minArgs} ${f(b.minArgs)} for ${a}(), got ${d.length}`);if(d.length>b.maxArgs)throw new Error(`Expected at most ${b.maxArgs} ${f(b.maxArgs)} for ${a}(), got ${d.length}`);return new Promise((f,g)=>{if(b.fallbackToNoCallback)try{c[a](...d,e({resolve:f,reject:g},b))}catch(e){console.warn(`${a} API method doesn't seem to support the callback parameter, `+"falling back to call it without a callback: ",e),c[a](...d),b.fallbackToNoCallback=!1,b.noCallback=!0,f()}else b.noCallback?(c[a](...d),f()):c[a](...d,e({resolve:f,reject:g},b))})},h=(a,b,c)=>new Proxy(b,{apply(b,d,e){return c.call(d,a,...e)}});let i=Function.call.bind(Object.prototype.hasOwnProperty);const j=(a,b={},c={})=>{let d=Object.create(null),e=Object.create(a);return new Proxy(e,{has(b,c){return c in a||c in d},get(e,f){if(f in d)return d[f];if(!(f in a))return;let k=a[f];if("function"==typeof k){if("function"==typeof b[f])k=h(a,a[f],b[f]);else if(i(c,f)){let b=g(f,c[f]);k=h(a,a[f],b)}else k=k.bind(a);}else if("object"==typeof k&&null!==k&&(i(b,f)||i(c,f)))k=j(k,b[f],c[f]);else if(i(c,"*"))k=j(k,b[f],c["*"]);else return Object.defineProperty(d,f,{configurable:!0,enumerable:!0,get(){return a[f]},set(b){a[f]=b}}),k;return d[f]=k,k},set(b,c,e){return c in d?d[c]=e:a[c]=e,!0},defineProperty(a,b,c){return Reflect.defineProperty(d,b,c)},deleteProperty(a,b){return Reflect.deleteProperty(d,b)}})},k=a=>({addListener(b,c,...d){b.addListener(a.get(c),...d)},hasListener(b,c){return b.hasListener(a.get(c))},removeListener(b,c){b.removeListener(a.get(c))}}),l=new c(a=>"function"==typeof a?function(b){const c=j(b,{},{getContent:{minArgs:0,maxArgs:0}});a(c)}:a),m=new c(a=>"function"==typeof a?function(b,c,e){let f,g,h=!1,i=new Promise(a=>{f=function(b){h=!0,a(b)}});try{g=a(b,c,f)}catch(a){g=Promise.reject(a)}const j=!0!==g&&d(g);if(!0!==g&&!j&&!h)return!1;const k=a=>{a.then(a=>{e(a)},a=>{let b;b=a&&(a instanceof Error||"string"==typeof a.message)?a.message:"An unexpected error occurred",e({__mozWebExtensionPolyfillReject__:!0,message:b})}).catch(a=>{console.error("Failed to send onMessage rejected reply",a)})};return j?k(g):k(i),!0}:a),n=({reject:b,resolve:c},d)=>{a.runtime.lastError?a.runtime.lastError.message==="The message port closed before a response was received."?c():b(new Error(a.runtime.lastError.message)):d&&d.__mozWebExtensionPolyfillReject__?b(new Error(d.message)):c(d)},o=(a,b,c,...d)=>{if(d.length<b.minArgs)throw new Error(`Expected at least ${b.minArgs} ${f(b.minArgs)} for ${a}(), got ${d.length}`);if(d.length>b.maxArgs)throw new Error(`Expected at most ${b.maxArgs} ${f(b.maxArgs)} for ${a}(), got ${d.length}`);return new Promise((a,b)=>{const e=n.bind(null,{resolve:a,reject:b});d.push(e),c.sendMessage(...d)})},p={devtools:{network:{onRequestFinished:k(l)}},runtime:{onMessage:k(m),onMessageExternal:k(m),sendMessage:o.bind(null,"sendMessage",{minArgs:1,maxArgs:3})},tabs:{sendMessage:o.bind(null,"sendMessage",{minArgs:2,maxArgs:3})}},q={clear:{minArgs:1,maxArgs:1},get:{minArgs:1,maxArgs:1},set:{minArgs:1,maxArgs:1}};return b.privacy={network:{"*":q},services:{"*":q},websites:{"*":q}},j(a,p,b)})(chrome)}else a.exports=globalThis.browser});
//# sourceMappingURL=browser-polyfill.min.js.map

// webextension-polyfill v.0.12.0 (https://github.com/mozilla/webextension-polyfill)

/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __nested_webpack_require_11497__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __nested_webpack_require_11497__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__nested_webpack_require_11497__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__nested_webpack_require_11497__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__nested_webpack_require_11497__.o(definition, key) && !__nested_webpack_require_11497__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__nested_webpack_require_11497__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__nested_webpack_require_11497__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
let __nested_webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/
__nested_webpack_require_11497__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_11497__.d(__nested_webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
const browser = __nested_webpack_require_11497__(/*! webextension-polyfill/dist/browser-polyfill.min */ "./node_modules/webextension-polyfill/dist/browser-polyfill.min.js");
const STOP_ACTION = `WEBEXTENSION_MESSAGES_STOP_COMMUNICATION`;
const RESUME_ACTION = `WEBEXTENSION_MESSAGES_RESUME_COMMUNICATION`;
const EMPTY_FN = () => Promise.resolve();
const RESULT_PROMISES = {};
const ACTIONS = {};
browser.runtime.onMessage.addListener((message) => {
    if (message.action === STOP_ACTION) {
        stopListening(message.payload);
    }
    if (message.action === RESUME_ACTION) {
        resumeListening(message.payload);
    }
});
function setupCommunication(actions, id = generateId()) {
    const [messagesNames, messagesId] = isArray(actions)
        ? [actions, id]
        : [[actions], actions];
    const answers = Object.fromEntries(messagesNames.map((messagesName) => [messagesName, EMPTY_FN]));
    const messages = Object.fromEntries(messagesNames.map((messagesName) => [
        messagesName,
        (payload, tabId) => addHandlerOrSendMessage(answers, messagesName, messagesId, payload, tabId),
    ]));
    ACTIONS[messagesId] = (message) => onMessage(message, answers);
    browser.runtime.onMessage.addListener(ACTIONS[messagesId]);
    const contorls = {
        stop: (bothSides) => stopListening(messagesId, bothSides),
        resume: (bothSides) => resumeListening(messagesId, bothSides),
    };
    return Object.assign(addHandlerOrSendMessage.bind(null, answers, Object.keys(messages)[0], messagesId), {
        ...contorls,
        $: contorls,
        ...messages,
    });
}
function addHandlerOrSendMessage(answers, messageName, messagesId, payload, tabId) {
    if (isFunction(payload) || isAsyncFunction(payload)) {
        answers[messageName] = payload;
    }
    return sendMessageForResult(messageName, payload, messagesId, tabId);
}
async function onMessage(message, actions = {}) {
    if (RESULT_PROMISES[message.resultId]) {
        RESULT_PROMISES[message.resultId](message.payload);
        delete RESULT_PROMISES[message.resultId];
        return;
    }
    if (message.isAnswer) {
        return;
    }
    if (actions[message.action]) {
        const answerFunction = actions[message.action].bind(null, message.payload);
        const payload = isAsyncFunction(answerFunction)
            ? await answerFunction()
            : answerFunction();
        if (message.resultId) {
            sendMessage(message.action, payload, message.resultId, message.tabId, true);
        }
    }
}
function sendMessageForResult(action, payload, messagesId, tabId) {
    if (!isListening(messagesId)) {
        return Promise.resolve();
    }
    const { resultId, promise } = createResultPromise();
    sendMessage(action, payload, resultId, tabId);
    return promise;
}
async function sendMessage(action, payload, resultId, tabId, isAnswer) {
    const message = { action, payload, resultId, tabId, isAnswer };
    if (isBackgroundScript()) {
        const [tab] = await getCurrentTab();
        if (isTabHostedByExtension(tab)) {
            browser.runtime.sendMessage(message);
        }
        else {
            browser.tabs.sendMessage(tabId || tab.id, message);
        }
    }
    else {
        browser.runtime.sendMessage(message);
    }
}
function createResultPromise() {
    const resultId = generateId();
    return {
        promise: new Promise((res) => (RESULT_PROMISES[resultId] = res)),
        resultId,
    };
}
function isBackgroundScript() {
    return (window.location.protocol === "chrome-extension:" ||
        window.location.protocol === "moz-extension:");
}
function isTabHostedByExtension(tab) {
    return window.location.href === tab?.url;
}
function isListening(messagesId) {
    return browser.runtime.onMessage.hasListener(ACTIONS[messagesId]);
}
function generateId() {
    return `${Date.now()}-${Math.random()}`;
}
function getCurrentTab() {
    return browser.tabs.query({ active: true, currentWindow: true });
}
function stopListening(messagesId, bothSides) {
    browser.runtime.onMessage.removeListener(ACTIONS[messagesId]);
    if (bothSides) {
        sendMessage(STOP_ACTION, messagesId);
    }
}
function resumeListening(messagesId, bothSides) {
    if (!isListening(messagesId)) {
        browser.runtime.onMessage.addListener(ACTIONS[messagesId]);
    }
    if (bothSides) {
        sendMessage(RESUME_ACTION, messagesId);
    }
}
function getObjectType(obj) {
    return Object.prototype.toString.call(obj);
}
function isFunction(obj) {
    return getObjectType(obj) === "[object Function]";
}
function isAsyncFunction(obj) {
    return getObjectType(obj) === "[object AsyncFunction]";
}
function isArray(obj) {
    return getObjectType(obj) === "[object Array]";
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (setupCommunication);

})();

__nested_webpack_exports__ = __nested_webpack_exports__["default"];
/******/ 	return __nested_webpack_exports__;
/******/ })()
;
});

/***/ },

/***/ "./src/common/consts.ts"
/*!******************************!*\
  !*** ./src/common/consts.ts ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CHARACTERS: () => (/* binding */ CHARACTERS),
/* harmony export */   DEBUG_FILENAME: () => (/* binding */ DEBUG_FILENAME),
/* harmony export */   DOWNLOAD_STATUS: () => (/* binding */ DOWNLOAD_STATUS),
/* harmony export */   ERRORS: () => (/* binding */ ERRORS),
/* harmony export */   EXTENSION_NAME: () => (/* binding */ EXTENSION_NAME),
/* harmony export */   IMAGES_GALLERY_URL: () => (/* binding */ IMAGES_GALLERY_URL),
/* harmony export */   LOADING_ERROR_ADVICE: () => (/* binding */ LOADING_ERROR_ADVICE),
/* harmony export */   MAX_FILE_NAME: () => (/* binding */ MAX_FILE_NAME),
/* harmony export */   SCRIPTS: () => (/* binding */ SCRIPTS)
/* harmony export */ });
const EXTENSION_NAME = "clickloader";
const MAX_FILE_NAME = 100;
const SCRIPTS = {
    PAGE: "/page-script.js",
    GATHER_ALL_THUMBNAILS: "/gather-all-thumbnails.js",
    GET_ORIGINAL_IMAGE_URL: "/get-original-url.js",
    SHOW_DOWNLOAD_POPUP: "/show-download-popup.js"
};
const IMAGES_GALLERY_URL = "/images-gallery/index.html";
const ERRORS = {
    INVALID_URL: "Invalid URL",
};
const CHARACTERS = {
    TAB: "\t",
    NL: "\n",
};
const DEBUG_FILENAME = "image_urls.txt";
const DOWNLOAD_STATUS = {
    DOWNLAODING: "Downloading: ",
    PREPARING: "Preparing: ",
};
const LOADING_ERROR_ADVICE = "(Try downloading from the gallery. Browser console may have more information)";


/***/ },

/***/ "./src/common/markup.ts"
/*!******************************!*\
  !*** ./src/common/markup.ts ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createElement: () => (/* binding */ createElement),
/* harmony export */   createSelect: () => (/* binding */ createSelect),
/* harmony export */   downloadFile: () => (/* binding */ downloadFile),
/* harmony export */   emptyNode: () => (/* binding */ emptyNode),
/* harmony export */   hasClass: () => (/* binding */ hasClass),
/* harmony export */   prependLine: () => (/* binding */ prependLine),
/* harmony export */   setText: () => (/* binding */ setText),
/* harmony export */   setupEventHandler: () => (/* binding */ setupEventHandler)
/* harmony export */ });
function createElement(type, text, classNames = []) {
    const el = document.createElement(type);
    switch (type) {
        case "input":
            el.setAttribute("value", text);
            break;
        case "img":
            el.setAttribute("src", text);
            break;
        default:
            el.appendChild(document.createTextNode(text));
            break;
    }
    el.classList.add(...classNames);
    return el;
}
function setupEventHandler(selector, event, callback) {
    const el = typeof selector === "string" ? document
        .querySelector(selector) : selector;
    el.addEventListener(event, (e) => callback(e));
}
function createSelect(value, options, classes = []) {
    const select = document.createElement("select");
    options.forEach((value) => {
        const option = document.createElement("option");
        option.value = value;
        option.text = value;
        select.appendChild(option);
    });
    select.setAttribute("value", value);
    select.value = value;
    select.classList.add(...classes);
    return select;
}
function emptyNode(node) {
    while (node.hasChildNodes()) {
        node.removeChild(node.firstChild);
    }
}
function hasClass(el, className) {
    return el.classList.contains(className);
}
function downloadFile(content, type, filename) {
    const file = new Blob([content], { type });
    const href = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = href;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(href);
}
function setText(domNode, text) {
    domNode.textContent = text;
}
function prependLine(domNode, text) {
    const span = document.createElement("span");
    span.textContent = text;
    const br = document.createElement("br");
    domNode.insertBefore(br, domNode.firstChild);
    domNode.insertBefore(span, domNode.firstChild);
}


/***/ },

/***/ "./src/common/messages.ts"
/*!********************************!*\
  !*** ./src/common/messages.ts ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MessageGatherAllThumbnails: () => (/* binding */ MessageGatherAllThumbnails),
/* harmony export */   MessagePopup: () => (/* binding */ MessagePopup),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var webextension_messages__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! webextension-messages */ "../webextension-messages/dist/webextension-messages.js");
/* harmony import */ var webextension_messages__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(webextension_messages__WEBPACK_IMPORTED_MODULE_0__);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (webextension_messages__WEBPACK_IMPORTED_MODULE_0___default()([
    "switchClickHandler",
    "getOriginalImageUrl",
    "saveContent",
    "updateState",
    "setupGallery",
]));
const MessageGatherAllThumbnails = webextension_messages__WEBPACK_IMPORTED_MODULE_0___default()("MessageGatherAllThumbnails");
const MessagePopup = webextension_messages__WEBPACK_IMPORTED_MODULE_0___default()([
    "build",
    "updateProgress",
    "stopDownloading"
], "MessagePopup");


/***/ },

/***/ "./src/page/ui/download-popup.js"
/*!***************************************!*\
  !*** ./src/page/ui/download-popup.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _common_consts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/consts */ "./src/common/consts.ts");
/* harmony import */ var _common_markup__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../common/markup */ "./src/common/markup.ts");



const ERROR_POPUP_HEADER = _common_consts__WEBPACK_IMPORTED_MODULE_0__.LOADING_ERROR_ADVICE;
const STOP_BUTTON_TEXT = {
  DEFAULT: "Stop",
  CLOSE: "Close",
};

const CLASSES = {
  ANIMATION: "ANIMATION",
  CONTAINER: "CONTAINER",
  STOP_BUTTON: "STOP_BUTTON",
  PROGRESS_CONTAINER: "PROGRESS_CONTAINER",
  DOWNLOADING_FILE: "DOWNLOADING_FILE",
  PROGRESS_SPINNER: "PROGRESS_SPINER",
  DOWNLOAD_LEFT: "DOWNLOAD_LEFT",
  DOWNLOAD_TOTAL: "DOWNLOAD_TOTAL",
};

const Popup = {
  container: null,
  styles: null,
  downloadLeft: null,
  downloadingFile: null,
  errorContainer: null,
  inProgress: false,
  isFirstError: false,
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  build: buildPopup,
  update: updatePopup,
  error: addError,
  inProgress: () => Popup.inProgress,
});

function buildPopup ({ totalCount, onStop }) {
  const uid = Date.now();

  const container = (0,_common_markup__WEBPACK_IMPORTED_MODULE_1__.createElement)("div", "", [
    prefixClassName(uid, CLASSES.CONTAINER),
  ]);
  const errorContainer = (0,_common_markup__WEBPACK_IMPORTED_MODULE_1__.createElement)("div", "");
  const stopDownloadingButton = (0,_common_markup__WEBPACK_IMPORTED_MODULE_1__.createElement)("button", STOP_BUTTON_TEXT.DEFAULT, [
    prefixClassName(uid, CLASSES.STOP_BUTTON),
  ]);
  stopDownloadingButton.onclick = removePopup.bind(null, onStop);
  const progressContainer = (0,_common_markup__WEBPACK_IMPORTED_MODULE_1__.createElement)("div", "", [
    prefixClassName(uid, CLASSES.PROGRESS_CONTAINER),
  ]);
  const downloadingFile = (0,_common_markup__WEBPACK_IMPORTED_MODULE_1__.createElement)("p", "", [
    prefixClassName(uid, CLASSES.DOWNLOADING_FILE),
  ]);
  const progressSpinner = (0,_common_markup__WEBPACK_IMPORTED_MODULE_1__.createElement)("div", "", [
    prefixClassName(uid, CLASSES.PROGRESS_SPINNER),
  ]);
  const progressNumbers = (0,_common_markup__WEBPACK_IMPORTED_MODULE_1__.createElement)("div", "");
  const downloadLeft = (0,_common_markup__WEBPACK_IMPORTED_MODULE_1__.createElement)("span", 10, [
    prefixClassName(uid, CLASSES.DOWNLOAD_LEFT),
  ]);
  const downloadTotal = (0,_common_markup__WEBPACK_IMPORTED_MODULE_1__.createElement)("span", ` / ${totalCount}`, [
    prefixClassName(uid, CLASSES.DOWNLOAD_TOTAL),
  ]);

  progressNumbers.appendChild(downloadLeft);
  progressNumbers.appendChild(downloadTotal);

  progressContainer.appendChild(downloadingFile);
  progressContainer.appendChild(progressSpinner);
  progressContainer.appendChild(progressNumbers);

  container.appendChild(errorContainer);
  container.appendChild(stopDownloadingButton);
  container.appendChild(progressContainer);

  const styles = createStyles(uid);

  window.addEventListener("beforeunload", removePopup.bind(null, stop));

  document.body.appendChild(styles);
  document.body.appendChild(container);

  Popup.container = container;
  Popup.errorContainer = errorContainer;
  Popup.progressContainer = progressContainer;
  Popup.styles = styles;
  Popup.stopDownloadingButton = stopDownloadingButton;
  Popup.downloadLeft = downloadLeft;
  Popup.downloadingFile = downloadingFile;
  Popup.inProgress = true;
}

function removePopup(sendStopMessage) {
  if (!Popup.container) {
    return;
  }

  sendStopMessage && sendStopMessage();
  Popup.downloadLeft = null;
  Popup.downloadingFile = null;
  Popup.errorContainer = null;
  Popup.stopDownloadingButton = null;
  Popup.progressContainer = null;
  document.body.removeChild(Popup.container);
  document.body.removeChild(Popup.styles);
  Popup.container = null;
  Popup.styles = null;
  Popup.inProgress = false;
  Popup.isFirstError = false;
  window.removeEventListener("beforeunload", removePopup);
}

function updatePopup(count, filename) {
  if (count) {
    (0,_common_markup__WEBPACK_IMPORTED_MODULE_1__.setText)(Popup.downloadLeft, count);
  }

  if (filename) {
    (0,_common_markup__WEBPACK_IMPORTED_MODULE_1__.setText)(Popup.downloadingFile, filename);
  }

  if (count === 0) {
    if (Popup.isFirstError) {
      (0,_common_markup__WEBPACK_IMPORTED_MODULE_1__.setText)(Popup.stopDownloadingButton, STOP_BUTTON_TEXT.CLOSE);
      Popup.container.removeChild(Popup.progressContainer);
      return;
    }
    removePopup();
  }
}

function addError (text) {
  if (!Popup.isFirstError) {
    (0,_common_markup__WEBPACK_IMPORTED_MODULE_1__.prependLine)(Popup.errorContainer, ERROR_POPUP_HEADER);
    (0,_common_markup__WEBPACK_IMPORTED_MODULE_1__.prependLine)(Popup.errorContainer, "");
    Popup.isFirstError = true;
  }

  (0,_common_markup__WEBPACK_IMPORTED_MODULE_1__.prependLine)(Popup.errorContainer, text);
}

function prefixClassName(uid, className) {
  return `${_common_consts__WEBPACK_IMPORTED_MODULE_0__.EXTENSION_NAME}${uid}${className}`;
}

function createStyles(uid) {
  const styles = document.createElement("style");
  styles.textContent = `
    @keyframes ${prefixClassName(uid, CLASSES.ANIMATION)} {
      to{
        transform: rotate(1turn)
      }
    }

    .${prefixClassName(uid, CLASSES.CONTAINER)} {
      position: fixed;
      z-index: 9999;
      top: 20px;
      right: 20px;
      text-align: left;
      display: flex;
      flex-direction: column;
      background: white;
      padding: 20px;
      padding-bottom: 10px;
      gap: 5px;
      border-radius: 20px;
      border: 5px solid rgb(254, 119, 9);
    }

    .${prefixClassName(uid, CLASSES.STOP_BUTTON)} {
      display: inline-block;
      text-align: center;
      background: none;
      font-size: 20px;
      min-width: 68px;
      box-sizing: border-box;
      padding: 10px 18px;
      vertical-align: bottom;
      width: 250px;
      align-self: end;
      background-color: white;
      border: 2px solid black;
      cursor: pointer;
    }

    .${prefixClassName(uid, CLASSES.STOP_BUTTON)}:hover {
      border-color: #dc0000;
      color: #dc0000;
    }

    .${prefixClassName(uid, CLASSES.PROGRESS_CONTAINER)} {
      font-size: 18px;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      margin-right: 3px;
      gap: 15px;
    }

    .${prefixClassName(uid, CLASSES.PROGRESS_SPINNER)} {
      margin-top: 5px;
      width: 20px;
      padding: 8px;
      aspect-ratio: 1;
      border-radius: 50%;
      background: rgb(254, 119, 9);
      --_m: 
        conic-gradient(#0000 10%,#000),
        linear-gradient(#000 0 0) content-box;
      -webkit-mask: var(--_m);
              mask: var(--_m);
      -webkit-mask-composite: source-out;
              mask-composite: subtract;
      animation: ${prefixClassName(uid, CLASSES.ANIMATION)} 1.5s infinite linear;
    }
  `;

  return styles;
}


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			const getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!*************************************************!*\
  !*** ./src/page/scripts/show-download-popup.ts ***!
  \*************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common_messages__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @common/messages */ "./src/common/messages.ts");
/* harmony import */ var _ui_download_popup__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../ui/download-popup */ "./src/page/ui/download-popup.js");


const onStop = async () => {
    await _common_messages__WEBPACK_IMPORTED_MODULE_0__.MessagePopup.stopDownloading();
    await _common_messages__WEBPACK_IMPORTED_MODULE_0__.MessagePopup.stop();
};
_common_messages__WEBPACK_IMPORTED_MODULE_0__.MessagePopup.build((message) => _ui_download_popup__WEBPACK_IMPORTED_MODULE_1__["default"].build({ ...message, onStop }));
_common_messages__WEBPACK_IMPORTED_MODULE_0__.MessagePopup.updateProgress((message) => {
    _ui_download_popup__WEBPACK_IMPORTED_MODULE_1__["default"].update(message);
    if (!message.count) {
        _common_messages__WEBPACK_IMPORTED_MODULE_0__.MessagePopup.stop();
    }
});

})();

/******/ })()
;