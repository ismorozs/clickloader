/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/common/consts.ts"
/*!******************************!*\
  !*** ./src/common/consts.ts ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DEFAULT_DOWNLOAD_SETTINGS: () => (/* binding */ DEFAULT_DOWNLOAD_SETTINGS),
/* harmony export */   DEFAULT_SPECIAL_RULES: () => (/* binding */ DEFAULT_SPECIAL_RULES),
/* harmony export */   DELIMITER: () => (/* binding */ DELIMITER),
/* harmony export */   EXTENSION_NAME: () => (/* binding */ EXTENSION_NAME),
/* harmony export */   EXTENSION_TECH_NAME: () => (/* binding */ EXTENSION_TECH_NAME),
/* harmony export */   FETCH_FILE_ERRORS: () => (/* binding */ FETCH_FILE_ERRORS),
/* harmony export */   MAX_FILE_NAME: () => (/* binding */ MAX_FILE_NAME),
/* harmony export */   PAGES: () => (/* binding */ PAGES),
/* harmony export */   SCRIPTS: () => (/* binding */ SCRIPTS)
/* harmony export */ });
const EXTENSION_TECH_NAME = "clickloader";
const EXTENSION_NAME = "Save on Click";
const MAX_FILE_NAME = 100;
const SCRIPTS = {
    PAGE: "/page-script.js",
    GATHER_ALL_THUMBNAILS: "/gather-all-thumbnails.js",
    GET_ORIGINAL_IMAGE_URL: "/get-original-url.js",
    SHOW_POPUP: "/show-popup.js",
    DOWNLOAD_ALL_AS_ARCHIVE: "/download-all-as-archive.js",
};
const PAGES = {
    SETTINGS: "/options/options.html",
    IMAGES_GALLERY: "/images-gallery/index.html",
};
const DELIMITER = {
    H: "\t",
    V: "\n",
};
const DEFAULT_DOWNLOAD_SETTINGS = {
    isPreparing: false,
    isForGallery: false,
    asArchive: true,
    startPrefix: "",
    positionFrom: "",
    positionTo: "",
    typesExclude: "",
    typesInclude: "",
    urlsExclude: "",
    urlsInclude: "",
    sizeMin: "",
    sizeMax: "",
    thumbnailSelector: "",
    originalSelector: "",
    fileNaming: "Title",
    saveFolder: "",
};
const DEFAULT_SPECIAL_RULES = {
    originalSelector: "",
    fileNaming: "Title",
    saveFolder: "",
    url: "",
    thumbnailSelector: "",
    isFocusOnTabRequired: false,
};
const FETCH_FILE_ERRORS = {
    GENERAL: "General",
    TYPE: "Type",
    SIZE: "Size",
    URL: "Url",
};


/***/ },

/***/ "./src/common/helpers.ts"
/*!*******************************!*\
  !*** ./src/common/helpers.ts ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DOWNLOAD_SETTINGS_NORMALIZE_FN: () => (/* binding */ DOWNLOAD_SETTINGS_NORMALIZE_FN),
/* harmony export */   createSafeFolderName: () => (/* binding */ createSafeFolderName),
/* harmony export */   downloadOptionSplit: () => (/* binding */ downloadOptionSplit),
/* harmony export */   downloadOptionToMaxNumber: () => (/* binding */ downloadOptionToMaxNumber),
/* harmony export */   downloadOptionToNumber: () => (/* binding */ downloadOptionToNumber),
/* harmony export */   extractExtension: () => (/* binding */ extractExtension),
/* harmony export */   formatTime: () => (/* binding */ formatTime),
/* harmony export */   getFileName: () => (/* binding */ getFileName),
/* harmony export */   isHTTPUrl: () => (/* binding */ isHTTPUrl),
/* harmony export */   isMediaResource: () => (/* binding */ isMediaResource),
/* harmony export */   isValidUrl: () => (/* binding */ isValidUrl),
/* harmony export */   isVideo: () => (/* binding */ isVideo),
/* harmony export */   normalizeDownloadOptions: () => (/* binding */ normalizeDownloadOptions),
/* harmony export */   padZero: () => (/* binding */ padZero),
/* harmony export */   removeForbiddenCharacters: () => (/* binding */ removeForbiddenCharacters)
/* harmony export */ });
/* harmony import */ var _consts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./consts */ "./src/common/consts.ts");

const DOWNLOAD_SETTINGS_NORMALIZE_FN = {
    startPrefix: downloadOptionToNumber,
    positionFrom: downloadOptionToNumber,
    positionTo: downloadOptionToMaxNumber,
    sizeMin: downloadOptionToNumber,
    sizeMax: downloadOptionToMaxNumber,
    typesInclude: downloadOptionSplit,
    typesExclude: downloadOptionSplit,
    urlsInclude: downloadOptionSplit,
    urlsExclude: downloadOptionSplit,
};
function removeForbiddenCharacters(str) {
    const regexpStr = ['[\\\\\?%*:|"<>', "\\/", "\\.", "]"].join("");
    const regexp = new RegExp(regexpStr, "g");
    return str.replace(regexp, "_");
}
function isHTTPUrl(url) {
    return url.indexOf("http") === 0;
}
function extractExtension(url) {
    return url.split(".").slice(-1)[0].split("?")[0].split("/")[0];
}
function isVideo(url) {
    const extension = extractExtension(url);
    return ["mp4", "webm", "mov"].includes(extension);
}
function isValidUrl(url) {
    return url && url !== null && url.length && url !== "null";
}
function createSafeFolderName(string) {
    let folderName = removeForbiddenCharacters(string)
        .replace(/\/+/g, "/")
        .replace(/^\/|\/$/g, "");
    return folderName;
}
function isMediaResource(url, domainName) {
    return ((domainName.length && url.slice(domainName.length).split(".")[1]) ||
        url.split(".").length > 3);
}
function extractOriginalFileName(url) {
    return url.split("/").slice(-1)[0].split(".")[0];
}
function getFileName(pictureData, naming, { ending, prefix } = {}) {
    const { thumbnail, original } = pictureData;
    const name = naming === "URL"
        ? thumbnail.href
        : naming === "Original"
            ? extractOriginalFileName(original.url || original.href)
            : thumbnail.title;
    const nameEnding = naming !== "Original" && ending ? ending : "";
    return `${removeForbiddenCharacters(name).substring(0, _consts__WEBPACK_IMPORTED_MODULE_0__.MAX_FILE_NAME)}${nameEnding}`;
}
function downloadOptionToNumber(str) {
    return +str ? +str : 1;
}
function downloadOptionToMaxNumber(str) {
    const number = downloadOptionToNumber(str);
    return number === 1 ? Number.MAX_SAFE_INTEGER : number;
}
function downloadOptionSplit(str) {
    return str
        .split(/ |,/)
        .map((el) => el.replace(/ /g, ""))
        .filter((el) => el);
}
function normalizeDownloadOptions(options) {
    const newOptions = {};
    for (const [key, value] of Object.entries(options)) {
        if (DOWNLOAD_SETTINGS_NORMALIZE_FN[key]) {
            newOptions[key] =
                DOWNLOAD_SETTINGS_NORMALIZE_FN[key](value);
        }
    }
    return newOptions;
}
function formatTime(timestamp) {
    const date = new Date(timestamp);
    return `${padZero(date.getHours())}:${padZero(date.getMinutes())}:${padZero(date.getSeconds())}`;
}
function padZero(num) {
    return num < 10 ? `0${num}` : num;
}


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
    const el = typeof selector === "string" ? document.querySelector(selector) : selector;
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

/***/ "./node_modules/webextension-polyfill/dist/browser-polyfill.min.js"
/*!*************************************************************************!*\
  !*** ./node_modules/webextension-polyfill/dist/browser-polyfill.min.js ***!
  \*************************************************************************/
(module, exports) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;(function(a,b){if(true)!(__WEBPACK_AMD_DEFINE_ARRAY__ = [module], __WEBPACK_AMD_DEFINE_FACTORY__ = (b),
		__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
		(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
		__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));else // removed by dead control flow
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
/*!**********************************************!*\
  !*** ./src/images-gallery/images-gallery.js ***!
  \**********************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common_markup__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../common/markup */ "./src/common/markup.ts");
/* harmony import */ var _common_helpers__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../common/helpers */ "./src/common/helpers.ts");
const browser = __webpack_require__(/*! webextension-polyfill/dist/browser-polyfill.min */ "./node_modules/webextension-polyfill/dist/browser-polyfill.min.js");

// import { EXTRACTION_REASON, MESSAGES } from "../common/consts";
// import { downloadAllAsArchive } from "../page/scripts/download-all-as-archive";


// import Popup from "../page/ui/download-popup";

const PAGE_TITLE = document.querySelector(".pageTitle");
const PAGE_URL = document.querySelector(".pageUrl");
const IMAGES_COUNT = document.querySelector('.totalCount');
const DOWNLOAD_ALL = document.querySelector('.downloadAll');
const DOWNLOAD_ALL_AS_ARCHIVE = document.querySelector('.downloadAllAsArchive');
const IMAGES = document.querySelector(".images");
const LAYOVER = document.querySelector(".layover");
const BIG_IMAGE = document.querySelector(".bigImage");
const POPUP_CONTAINER = document.querySelector(".popupContainer");
const NO_THUMB_WARNING = document.querySelector('.noThumbWarning');
const NO_IMAGE_WARNING = document.querySelector('.noImageWarning');
const ORIGINAL_IMAGE_URL = document.querySelector('.originalImageUrl');
const DOWNLOAD_THUMBNAIL_BUTTON = document.querySelector('.loadThumbnail');
const SMALL_THUMBNAIL = document.querySelector('.smallThumbnail');
const OPEN_SETTINGS_BUTTON = document.querySelector('.openSettings');

browser.runtime.sendMessage({
  type: MESSAGES.IMAGES_GALLERY_COMPLETED,
});

browser.runtime.onMessage.addListener(onMessage);

function onMessage(message) {
  switch (message.type) {
    case MESSAGES.RECEIVE_IMAGES_URLS:
      buildPage(message);
      break;
    case MESSAGES.RECEIVE_ORIGINAL_IMAGE_URL:
      updateOriginalUrl(message);
      break;
    case MESSAGES.RECEIVE_DOWNLOADING_PROGRESS:
      updateTotalDownloadCount(message);
      break;
    case MESSAGES.RECEIVE_PRELOADED_IMAGES_URLS:
      downloadAllAsArchive(message);
      break;
  }
}

(0,_common_markup__WEBPACK_IMPORTED_MODULE_0__.setupEventHandler)(IMAGES, "click", handleImage);
(0,_common_markup__WEBPACK_IMPORTED_MODULE_0__.setupEventHandler)(LAYOVER, "click", switchLayover);
(0,_common_markup__WEBPACK_IMPORTED_MODULE_0__.setupEventHandler)(BIG_IMAGE, "click", switchLayover);
(0,_common_markup__WEBPACK_IMPORTED_MODULE_0__.setupEventHandler)(BIG_IMAGE, "load", () => BIG_IMAGE.classList.add("show"));
(0,_common_markup__WEBPACK_IMPORTED_MODULE_0__.setupEventHandler)(DOWNLOAD_ALL, "click", downloadAllImages);
(0,_common_markup__WEBPACK_IMPORTED_MODULE_0__.setupEventHandler)(DOWNLOAD_ALL_AS_ARCHIVE, "click", prepareDownloadAllAsArchive);
(0,_common_markup__WEBPACK_IMPORTED_MODULE_0__.setupEventHandler)(DOWNLOAD_THUMBNAIL_BUTTON, "click", downloadThumbnail);
(0,_common_markup__WEBPACK_IMPORTED_MODULE_0__.setupEventHandler)(OPEN_SETTINGS_BUTTON, "click", openSettings);

function buildPage (message) {
  window.__PAGE_DATA = message;
  NO_THUMB_WARNING.classList.remove("show");
  (0,_common_markup__WEBPACK_IMPORTED_MODULE_0__.emptyNode)(IMAGES);
  const { title, href, urls, isNoThumbs } = message;
  document.title = `All images for ${title}`;
  PAGE_TITLE.textContent = title;
  PAGE_URL.textContent = href;
  IMAGES_COUNT.textContent = message.urls.length;

  if (isNoThumbs) {
    NO_THUMB_WARNING.classList.add("show");
    return;
  }

  urls.forEach(({ thumbUrl, originalHref }) => {
    const card = (0,_common_markup__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", "", ["card"]);
    const img = (0,_common_markup__WEBPACK_IMPORTED_MODULE_0__.createElement)("img", thumbUrl, ["image"]);
    img.dataset.originalHref = originalHref;

    if (originalHref && (0,_common_helpers__WEBPACK_IMPORTED_MODULE_1__.isVideo)(originalHref)) {
      img.classList.add("video");
    }

    const downloadButton = (0,_common_markup__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", "", ["download"]);
    downloadButton.title = "Download";
    downloadButton.dataset.originalHref = originalHref;
    downloadButton.dataset.title = message.title;
    downloadButton.dataset.href = message.href;
    downloadButton.dataset.thumbUrl = thumbUrl;

    card.appendChild(img);
    card.appendChild(downloadButton);
    IMAGES.appendChild(card);
  });
}

function handleImage (e) {
  e.stopPropagation();

  if ((0,_common_markup__WEBPACK_IMPORTED_MODULE_0__.hasClass)(e.target, "download")) {
    downloadImage(e);
    return;
  }

  if ((0,_common_markup__WEBPACK_IMPORTED_MODULE_0__.hasClass)(e.target, "image")) {
    showOriginal(e);
    return;
  }
}

async function downloadImage (e) {
  const { specialRule, origin } = window.__PAGE_DATA;
  const { href, thumbUrl, title  } = e.target.dataset;
  const { isPreloaded, originalHref } = getPictureData(thumbUrl);

  if (originalHref && !(0,_common_helpers__WEBPACK_IMPORTED_MODULE_1__.isMediaResource)(originalHref, specialRule[0] || origin) && isPreloaded) {
    switchLayover();
    onShowingOriginalError(originalHref, thumbUrl);
    return;
  }

  browser.runtime.sendMessage({
    type: MESSAGES.RECEIVE_ORIGINAL_URL,
    title,
    originalHref,
    href,
    thumbUrl,
    isFromGallery: true,
    reason: EXTRACTION_REASON.DOWNLOAD,
  });
}

async function showOriginal(e) {
  switchLayover(e);

  const { title, href, tabId } = window.__PAGE_DATA;
  const { originalHref } = e.target.dataset;
  const { isPreloaded, originalUrl, thumbUrl } = getPictureData(e.target.src);

  if (isPreloaded) {
    updateBigPicture(originalUrl, thumbUrl);
    return;
  }

  browser.runtime.sendMessage({
    type: MESSAGES.GET_IMAGE_URL_FOR_GALLERY,
    tabId,
    title,
    originalHref,
    href,
    thumbUrl,
    reason: EXTRACTION_REASON.GET_ORIGINAL_URL,
  });
}

async function downloadAllImages () {
  const { title, href, urls, tabId } = window.__PAGE_DATA;

  Popup.build(window.__PAGE_DATA.urls.length);

  browser.runtime.sendMessage({
    type: MESSAGES.SAVE_ALL_CONTENT_RAW,
    title,
    href,
    urls,
    tabId,
  }); 
}

function switchLayover () {
  LAYOVER.classList.toggle("show");
  BIG_IMAGE.classList.remove("show");
  POPUP_CONTAINER.classList.toggle("show");
  NO_IMAGE_WARNING.classList.remove("show");
}

function updateOriginalUrl (message) {
  const item = window.__PAGE_DATA.urls.find((el) => el.originalHref === message.originalHref);
  item.originalUrl = message.originalUrl;
  item.originalHref = message.originalUrl;
  item.isPreloaded = true;
  updateBigPicture(message.originalUrl, item.thumbUrl);
}

function updateBigPicture (originalUrl, thumbUrl) {
  const { specialRule, origin } = window.__PAGE_DATA;
  BIG_IMAGE.style.maxHeight = `${window.innerHeight}px`;
  BIG_IMAGE.src =
    originalUrl && (0,_common_helpers__WEBPACK_IMPORTED_MODULE_1__.isMediaResource)(originalUrl, specialRule[0] || origin)
      ? originalUrl
      : thumbUrl;
}

function getPictureData (thumbUrl) {
  const item = window.__PAGE_DATA.urls.find((url) => url.thumbUrl === thumbUrl);

  return item || {};
}

function updateTotalDownloadCount ({ count, filename }) {
 Popup.update(count, filename);
}

async function prepareDownloadAllAsArchive () {
  const { urls, tabId } = window.__PAGE_DATA;
  
  Popup.build(window.__PAGE_DATA.urls.length);

  browser.runtime.sendMessage({
    type: MESSAGES.GET_ALL_IMAGES_URLS_FOR_GALLERY,
    urls,
    tabId,
    reason: EXTRACTION_REASON.COLLECT_ORIGINAL_URLS,
  });
}

function onShowingOriginalError (url, thumbUrl) {
  ORIGINAL_IMAGE_URL.textContent = url;
  ORIGINAL_IMAGE_URL.href = url;
  SMALL_THUMBNAIL.src = thumbUrl;
  DOWNLOAD_THUMBNAIL_BUTTON.dataset.thumbUrl = thumbUrl;
  NO_IMAGE_WARNING.classList.add("show");
}

function downloadThumbnail (e) {
  e.stopPropagation();
  const { title, href } = window.__PAGE_DATA;

  browser.runtime.sendMessage({
    type: MESSAGES.RECEIVE_ORIGINAL_URL,
    title,
    href,
    thumbUrl: e.target.dataset.thumbUrl,
    reason: EXTRACTION_REASON.DOWNLOAD,
  });
}

function openSettings () {
  browser.runtime.sendMessage({ type: MESSAGES.OPEN_SETTINGS });
}

})();

/******/ })()
;