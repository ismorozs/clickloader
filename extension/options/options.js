/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../simple-els/dist/simple-els.js"
/*!****************************************!*\
  !*** ../simple-els/dist/simple-els.js ***!
  \****************************************/
(module) {

(function webpackUniversalModuleDefinition(root, factory) {
	if(true)
		module.exports = factory();
	else // removed by dead control flow
{}
})(this, () => {
return /******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/combine.ts"
/*!************************!*\
  !*** ./src/combine.ts ***!
  \************************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_629__) {

__nested_webpack_require_629__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_629__.d(__nested_webpack_exports__, {
/* harmony export */   combineState: () => (/* binding */ combineState),
/* harmony export */   combineTemplates: () => (/* binding */ combineTemplates)
/* harmony export */ });
/* harmony import */ var _consts__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_629__(/*! ./consts */ "./src/consts.ts");
/* harmony import */ var _state__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_629__(/*! ./state */ "./src/state.ts");
/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_2__ = __nested_webpack_require_629__(/*! ./helpers */ "./src/helpers.ts");
/* harmony import */ var _html__WEBPACK_IMPORTED_MODULE_3__ = __nested_webpack_require_629__(/*! ./html */ "./src/html.ts");
/* harmony import */ var _index__WEBPACK_IMPORTED_MODULE_4__ = __nested_webpack_require_629__(/*! ./index */ "./src/index.ts");





function combineTemplates(combineCb, templateId) {
    const parentBindings = {};
    const inject = injectTemplate.bind(null, parentBindings, templateId);
    const markupStr = combineCb.call(null, inject);
    return [(0,_html__WEBPACK_IMPORTED_MODULE_3__.cloneHTMLMarkup)(markupStr), parentBindings];
}
function injectTemplate(parentBindings, templateId, template, value) {
    const [createComponent, isAnonymous] = getCreateFunction(template, templateId);
    const id = Object.keys(parentBindings).length;
    const name = `${_consts__WEBPACK_IMPORTED_MODULE_0__.UTIL_KEYS.CHILDREN}${id}`;
    const computeFn = (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isFunction)(value) && value;
    const dependencies = (computeFn && (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.getParamNames)(value)) || [];
    parentBindings[name] = {
        createComponent,
        values: {
            [_consts__WEBPACK_IMPORTED_MODULE_0__.UTIL_KEYS.VALUE]: {
                value: !computeFn && normalizeValue(value),
                computeFn,
                dependencies,
            },
        },
        dependants: {},
        children: [],
        isRendered: false,
        isAnonymous,
        isFastApply: false,
        el: {},
        isParent: true,
    };
    return `<span ${_consts__WEBPACK_IMPORTED_MODULE_0__.BINDING_SIGN.COMPONENT}${name}></span>`;
}
function combineState(state, parentBindings) {
    Object.assign(state.bindings, parentBindings);
    (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.forEach)(parentBindings, (parentName, parentBinding) => {
        const { dependencies, computeFn, value } = parentBinding.values[_consts__WEBPACK_IMPORTED_MODULE_0__.UTIL_KEYS.VALUE];
        dependencies.forEach((name) => {
            (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.set)(state.bindings, [name, _consts__WEBPACK_IMPORTED_MODULE_0__.UTIL_KEYS.DEPENDANTS, parentName], [_consts__WEBPACK_IMPORTED_MODULE_0__.UTIL_KEYS.VALUE]);
        });
        const newComputeFn = computeFn &&
            function (dependencies, state) {
                const computedValue = computeFn.apply(null, (0,_state__WEBPACK_IMPORTED_MODULE_1__.getArguments)(dependencies, state));
                if (!computedValue) {
                    return [];
                }
                return normalizeValue(computedValue);
            };
        parentBinding.values[_consts__WEBPACK_IMPORTED_MODULE_0__.UTIL_KEYS.VALUE].computeFn = newComputeFn;
        parentBinding.values[_consts__WEBPACK_IMPORTED_MODULE_0__.UTIL_KEYS.VALUE].value = newComputeFn
            ? newComputeFn(dependencies, state)
            : value;
    });
}
function getCreateFunction(template, templateId) {
    if (template.markup) {
        return [template, false];
    }
    return [
        (0,_index__WEBPACK_IMPORTED_MODULE_4__["default"])(template, {}, "", templateId),
        true,
    ];
}
function normalizeValue(value) {
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isArray)(value)
        ? value[0] && !(0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isArray)(value[0])
            ? value.map((v) => [v])
            : value
        : [[value || {}]];
}


/***/ },

/***/ "./src/consts.ts"
/*!***********************!*\
  !*** ./src/consts.ts ***!
  \***********************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_4833__) {

__nested_webpack_require_4833__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_4833__.d(__nested_webpack_exports__, {
/* harmony export */   BINDING_SIGN: () => (/* binding */ BINDING_SIGN),
/* harmony export */   CHILDREN_LIST_OPERATIONS: () => (/* binding */ CHILDREN_LIST_OPERATIONS),
/* harmony export */   DESTROY_OP: () => (/* binding */ DESTROY_OP),
/* harmony export */   EMPTY_FN: () => (/* binding */ EMPTY_FN),
/* harmony export */   FORM_TAGS: () => (/* binding */ FORM_TAGS),
/* harmony export */   NO_EVENT_TYPES: () => (/* binding */ NO_EVENT_TYPES),
/* harmony export */   REACTIVE_TYPES: () => (/* binding */ REACTIVE_TYPES),
/* harmony export */   STATE_BEHAVIOUR_DELIMITER: () => (/* binding */ STATE_BEHAVIOUR_DELIMITER),
/* harmony export */   UTIL_KEYS: () => (/* binding */ UTIL_KEYS)
/* harmony export */ });
const STATE_BEHAVIOUR_DELIMITER = "_";
const BINDING_SIGN = {
    BEHAVIOR: "@",
    CLASS: ".",
    COMPONENT: "&",
};
const UTIL_KEYS = {
    VALUE: STATE_BEHAVIOUR_DELIMITER,
    DEPENDANTS: "dependants",
    CHILDREN: "children",
    VALUES: "values",
    MARKUP: "el",
    ON_MESSAGE: "onMessage",
    ON_CHANGE: "onChange",
};
const DESTROY_OP = "destroy";
const REACTIVE_TYPES = [
    "html",
    "value",
    "style",
    "text",
    "attrs",
    "class",
    UTIL_KEYS.VALUE,
    undefined,
];
const NO_EVENT_TYPES = REACTIVE_TYPES.concat([UTIL_KEYS.ON_CHANGE]);
const EMPTY_FN = () => { };
const CHILDREN_LIST_OPERATIONS = [DESTROY_OP, "set", "insert", "push"];
const FORM_TAGS = ["INPUT", "SELECT", "TEXTAREA"];


/***/ },

/***/ "./src/error.ts"
/*!**********************!*\
  !*** ./src/error.ts ***!
  \**********************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_6570__) {

__nested_webpack_require_6570__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_6570__.d(__nested_webpack_exports__, {
/* harmony export */   throwIllegalBindingNameError: () => (/* binding */ throwIllegalBindingNameError),
/* harmony export */   throwNoDeclaredDependencyError: () => (/* binding */ throwNoDeclaredDependencyError)
/* harmony export */ });
/* harmony import */ var _consts__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_6570__(/*! ./consts */ "./src/consts.ts");
/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_6570__(/*! ./helpers */ "./src/helpers.ts");


function throwIllegalBindingNameError(name) {
    throwError(`Binding @${name} can't be added in the markup, because this name is reserved by the library.\nOther reserved names: ${(0,_helpers__WEBPACK_IMPORTED_MODULE_1__.map)(_consts__WEBPACK_IMPORTED_MODULE_0__.UTIL_KEYS, (_, v) => v)}`);
}
function throwNoDeclaredDependencyError(name, dependant) {
    throwError(`Dependency '${name}' is used for '${dependant}', but is not declared as a state value of the component.`);
}
function throwError(text) {
    throw new Error(text);
}


/***/ },

/***/ "./src/helpers.ts"
/*!************************!*\
  !*** ./src/helpers.ts ***!
  \************************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_7894__) {

__nested_webpack_require_7894__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_7894__.d(__nested_webpack_exports__, {
/* harmony export */   addEnding: () => (/* binding */ addEnding),
/* harmony export */   copy: () => (/* binding */ copy),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   filter: () => (/* binding */ filter),
/* harmony export */   forEach: () => (/* binding */ forEach),
/* harmony export */   get: () => (/* binding */ get),
/* harmony export */   getFilteredKeys: () => (/* binding */ getFilteredKeys),
/* harmony export */   getParamNames: () => (/* binding */ getParamNames),
/* harmony export */   isArray: () => (/* binding */ isArray),
/* harmony export */   isDOMElement: () => (/* binding */ isDOMElement),
/* harmony export */   isFunction: () => (/* binding */ isFunction),
/* harmony export */   isHTMLString: () => (/* binding */ isHTMLString),
/* harmony export */   isNumber: () => (/* binding */ isNumber),
/* harmony export */   isObject: () => (/* binding */ isObject),
/* harmony export */   isString: () => (/* binding */ isString),
/* harmony export */   isUndefined: () => (/* binding */ isUndefined),
/* harmony export */   map: () => (/* binding */ map),
/* harmony export */   set: () => (/* binding */ set),
/* harmony export */   toCamelCase: () => (/* binding */ toCamelCase),
/* harmony export */   toDashCase: () => (/* binding */ toDashCase),
/* harmony export */   uid: () => (/* binding */ uid)
/* harmony export */ });
const STRIP_COMMENTS = /((\/\/.*$)|(\/\*[\s\S]*?\*\/))/gm;
const ARGUMENT_NAMES = /([^\s,]+)/g;
function isHTMLString(obj) {
    return isString(obj) && obj.indexOf("<") === 0;
}
function isString(obj) {
    return getObjectType(obj) === "[object String]";
}
function isFunction(obj) {
    return getObjectType(obj) === "[object Function]";
}
function isObject(obj) {
    return getObjectType(obj) === "[object Object]";
}
function getObjectType(obj) {
    return Object.prototype.toString.call(obj);
}
function getParamNames(fn) {
    const fnStr = fn.toString().replace(STRIP_COMMENTS, "").split("=>")[0];
    const names = fnStr
        .slice(fnStr.indexOf("(") + 1, fnStr.indexOf(")"))
        .match(ARGUMENT_NAMES);
    if (names === null) {
        return [];
    }
    return names;
}
function map(obj, cb) {
    const res = Object.entries(obj).map(([k, v]) => cb(k, v));
    if (res[0]?.length === 2) {
        return Object.fromEntries(res);
    }
    return res;
}
function toDashCase(str) {
    return str.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}
function toCamelCase(str) {
    return str.replace(/-([a-z])/gi, (all, letter) => letter.toUpperCase());
}
function addEnding(str, ending, condition) {
    return `${str}${(condition && ending) || ""}`;
}
function isNumber(obj) {
    return getObjectType(obj) === "[object Number]" && obj === obj;
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (copy);
function copy(destination, source) {
    if (!destination) {
        return copy({}, source);
    }
    for (let key in source) {
        if (isUndefined(source[key])) {
            continue;
        }
        if (source.hasOwnProperty(key) && isObject(source[key])) {
            if (!destination[key]) {
                destination[key] = {};
            }
            copy(destination[key], source[key]);
            continue;
        }
        if (isArray(source[key])) {
            if (!destination[key]) {
                destination[key] = [];
            }
            copyArray(destination[key], source[key]);
            continue;
        }
        if (isDOMElement(source[key])) {
            destination[key] = source[key].cloneNode(true);
            continue;
        }
        destination[key] = source[key];
    }
    return destination;
}
function copyArray(destination, source) {
    for (let i = 0; i < source.length; i++) {
        if (isObject(source[i])) {
            destination[i] = destination[i] || {};
            copy(destination[i], source[i]);
            continue;
        }
        if (isArray(source[i])) {
            destination[i] = destination[i] || [];
            copyArray(destination[i], source[i]);
            continue;
        }
        destination[i] = source[i];
    }
    return destination;
}
function isDOMElement(obj) {
    return !!obj && typeof obj.tagName !== "undefined";
}
function isUndefined(obj) {
    return typeof obj === "undefined";
}
function isArray(obj) {
    return getObjectType(obj) === "[object Array]";
}
function forEach(obj, cb) {
    Object.entries(obj || {}).forEach(([k, v]) => cb(k, v));
}
function set(obj, path, value) {
    if (!path.length) {
        if (isObject(value)) {
            return Object.assign(obj, value);
        }
        return (obj = value);
    }
    let dest = obj;
    for (var i = 0; i < path.length - 1; i++) {
        if (!dest[path[i]]) {
            dest = dest[path[i]] = {};
        }
        else {
            dest = dest[path[i]];
        }
    }
    if (isObject(value)) {
        dest[path[i]] = dest[path[i]] || {};
        Object.assign(dest[path[i]], value);
    }
    else {
        dest[path[i]] = value;
    }
    return obj;
}
function filter(obj, cb) {
    return Object.fromEntries(Object.entries(obj || {}).filter(([k, v]) => cb(k, v) === true));
}
function uid() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
function get(obj, path, def) {
    let value = obj;
    for (let i = 0; i < path.length; i++) {
        try {
            value = value[path[i]];
        }
        catch {
            return def;
        }
    }
    return !isUndefined(value) ? value : def;
}
function getFilteredKeys(obj, cb) {
    return map(filter(obj, (k, v) => cb(k, v)), (k) => k);
}


/***/ },

/***/ "./src/html.ts"
/*!*********************!*\
  !*** ./src/html.ts ***!
  \*********************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_13866__) {

__nested_webpack_require_13866__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_13866__.d(__nested_webpack_exports__, {
/* harmony export */   MARKUP_ACTIONS: () => (/* binding */ MARKUP_ACTIONS),
/* harmony export */   addChildMarkup: () => (/* binding */ addChildMarkup),
/* harmony export */   applyToMarkup: () => (/* binding */ applyToMarkup),
/* harmony export */   cloneHTMLMarkup: () => (/* binding */ cloneHTMLMarkup),
/* harmony export */   gatherBindings: () => (/* binding */ gatherBindings),
/* harmony export */   removeChildMarkup: () => (/* binding */ removeChildMarkup),
/* harmony export */   setupEventListener: () => (/* binding */ setupEventListener),
/* harmony export */   walkNodes: () => (/* binding */ walkNodes)
/* harmony export */ });
/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_13866__(/*! ./helpers */ "./src/helpers.ts");
/* harmony import */ var _consts__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_13866__(/*! ./consts */ "./src/consts.ts");
/* harmony import */ var _popup__WEBPACK_IMPORTED_MODULE_2__ = __nested_webpack_require_13866__(/*! ./popup */ "./src/popup.ts");
/* harmony import */ var _error__WEBPACK_IMPORTED_MODULE_3__ = __nested_webpack_require_13866__(/*! ./error */ "./src/error.ts");




const MARKUP_ACTIONS = {
    [_consts__WEBPACK_IMPORTED_MODULE_1__.UTIL_KEYS.VALUE]: ({ el, isFastApply }, value) => isFastApply && fastApply(el, value),
    value: ({ el }, value) => (el.value = value),
    text: ({ el }, value) => (el.textContent = value),
    html: ({ el }, value) => (el.innerHTML = value),
    attrs: ({ el, attrs }, value) => changeAttributes(el, {
        ...attrs,
        ...value,
        class: el.className,
    }),
    style: ({ el }, value) => changeStyles(el, value),
    class: ({ el, classes, templateId }, value) => changeClasses(el, value.map((cls) => `${templateId}${cls}`).concat(classes)),
};
function cloneHTMLMarkup(markup) {
    const markupStr = (0,_helpers__WEBPACK_IMPORTED_MODULE_0__.isHTMLString)(markup.trim())
        ? markup
        : document.querySelector(markup)?.innerHTML;
    return convertStringToHTML(markupStr);
}
function convertStringToHTML(markupString) {
    const parser = new DOMParser();
    const parsedDocument = parser.parseFromString(markupString, "text/html");
    return parsedDocument.body.firstElementChild;
}
function gatherBindings(componentHTML, templateId, dontRemove) {
    const bindings = {};
    walkNodes(componentHTML, (HTMLNode) => {
        const { name, el, classes, attrs, isComponent, placeholder } = extractBinding(HTMLNode, templateId, dontRemove);
        if (name) {
            bindings[name] = {
                el,
                classes,
                attrs,
                isComponent,
                placeholder,
                templateId,
            };
        }
    });
    return bindings;
}
function extractBinding(el, templateId, dontRemove) {
    let binding = {};
    const attrs = {};
    const classes = [];
    const attributes = el.getAttributeNames();
    for (const attr of attributes) {
        if (attr.startsWith(_consts__WEBPACK_IMPORTED_MODULE_1__.BINDING_SIGN.CLASS)) {
            (dontRemove && (attrs[attr] = true)) || el.removeAttribute(attr);
            handleClassBinding(el, templateId, attr.slice(_consts__WEBPACK_IMPORTED_MODULE_1__.BINDING_SIGN.CLASS.length), classes);
            continue;
        }
        if (attr.startsWith(_consts__WEBPACK_IMPORTED_MODULE_1__.BINDING_SIGN.BEHAVIOR)) {
            const name = attr.slice(_consts__WEBPACK_IMPORTED_MODULE_1__.BINDING_SIGN.BEHAVIOR.length);
            if (Object.values(_consts__WEBPACK_IMPORTED_MODULE_1__.UTIL_KEYS).includes(name)) {
                (0,_error__WEBPACK_IMPORTED_MODULE_3__.throwIllegalBindingNameError)(name);
            }
            (dontRemove && (attrs[attr] = true)) || el.removeAttribute(attr);
            binding = { name, el };
            handleClassBinding(el, templateId, name, classes);
            continue;
        }
        if (attr.startsWith(_consts__WEBPACK_IMPORTED_MODULE_1__.BINDING_SIGN.COMPONENT)) {
            (dontRemove && (attrs[attr] = true)) || el.removeAttribute(attr);
            binding = {
                name: attr.slice(_consts__WEBPACK_IMPORTED_MODULE_1__.BINDING_SIGN.COMPONENT.length),
                el,
                placeholder: el,
                isComponent: true,
            };
            continue;
        }
        attrs[attr] = el.getAttribute(attr);
    }
    return { ...binding, classes, attrs };
}
function handleClassBinding(el, templateId, classesString, classes) {
    const className = classesString
        .split(_consts__WEBPACK_IMPORTED_MODULE_1__.BINDING_SIGN.CLASS)
        .map((cls) => `${templateId}${cls}`);
    const cls = el.classList;
    cls.add.apply(cls, className);
    classes.push.apply(classes, className);
}
function walkNodes(node, cb) {
    cb(node);
    Array.prototype.slice.call(node.children).forEach((el) => walkNodes(el, cb));
}
function applyToMarkup(elData, type, value) {
    elData && MARKUP_ACTIONS[type] && MARKUP_ACTIONS[type](elData, value);
}
function changeAttributes(el, newAttrs) {
    for (const name of el.getAttributeNames()) {
        if (!newAttrs[name]) {
            el.removeAttribute(name);
        }
    }
    Object.entries(newAttrs).forEach(([k, v]) => el.setAttribute(k, v));
}
function changeStyles(el, styles) {
    (0,_helpers__WEBPACK_IMPORTED_MODULE_0__.forEach)(styles, (k, v) => {
        el.style.setProperty((0,_helpers__WEBPACK_IMPORTED_MODULE_0__.toDashCase)(k), (0,_helpers__WEBPACK_IMPORTED_MODULE_0__.addEnding)(v, "px", (0,_helpers__WEBPACK_IMPORTED_MODULE_0__.isNumber)(v)));
    });
}
function changeClasses(el, classes) {
    el.classList.value = classes.join(" ");
}
function setupEventListener(el, type, cb, stateMutator) {
    const fn = (e) => cb(e, stateMutator);
    el.addEventListener(type, fn);
}
function removeChildMarkup(state, idx) {
    const { children, el } = state.parentBinding;
    const markup = state.el;
    if (children.length === 1 && el) {
        markup?.parentNode?.replaceChild(el.placeholder, markup);
        el.el = el.placeholder;
        return;
    }
    if (idx === 0) {
        el.el = markup?.nextSibling;
    }
    markup?.parentNode?.removeChild(markup);
}
function addChildMarkup(parentNode, component, options) {
    const { markup, styles, id } = component;
    const { isNoShadow, nextNode, placeholder, isPopup } = options;
    let el;
    if (isNoShadow) {
        el = markup;
    }
    else {
        el = document.createElement("div");
        const host = el.attachShadow({ mode: "open" });
        host.adoptedStyleSheets = styles;
        host.appendChild(markup);
    }
    if (placeholder) {
        parentNode.replaceChild(el, placeholder);
    }
    else if (nextNode) {
        parentNode.insertBefore(el, nextNode);
    }
    else {
        parentNode.appendChild(el);
    }
    if (isPopup) {
        (0,_popup__WEBPACK_IMPORTED_MODULE_2__.addPopupLogic)(markup, { ...options, id });
    }
}
function fastApply(el, value = "") {
    if (_consts__WEBPACK_IMPORTED_MODULE_1__.FORM_TAGS.includes(el.tagName)) {
        el.value = value;
    }
    else {
        el.textContent = value;
    }
}


/***/ },

/***/ "./src/index.ts"
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_21289__) {

__nested_webpack_require_21289__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_21289__.d(__nested_webpack_exports__, {
/* harmony export */   append: () => (/* binding */ append),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _state__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_21289__(/*! ./state */ "./src/state.ts");
/* harmony import */ var _html__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_21289__(/*! ./html */ "./src/html.ts");
/* harmony import */ var _styles__WEBPACK_IMPORTED_MODULE_2__ = __nested_webpack_require_21289__(/*! ./styles */ "./src/styles.ts");
/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_3__ = __nested_webpack_require_21289__(/*! ./helpers */ "./src/helpers.ts");
/* harmony import */ var _combine__WEBPACK_IMPORTED_MODULE_4__ = __nested_webpack_require_21289__(/*! ./combine */ "./src/combine.ts");
/* harmony import */ var _lifecycle__WEBPACK_IMPORTED_MODULE_5__ = __nested_webpack_require_21289__(/*! ./lifecycle */ "./src/lifecycle.ts");






function createTemplate(markupStr, stateBehaviour, styleSheets, parentId) {
    const id = parentId || (0,_helpers__WEBPACK_IMPORTED_MODULE_3__.uid)();
    const [markup, childrenState] = (0,_helpers__WEBPACK_IMPORTED_MODULE_3__.isFunction)(markupStr)
        ? (0,_combine__WEBPACK_IMPORTED_MODULE_4__.combineTemplates)(markupStr, id)
        : [(0,_html__WEBPACK_IMPORTED_MODULE_1__.cloneHTMLMarkup)(markupStr), {}];
    const [state, styles] = (0,_helpers__WEBPACK_IMPORTED_MODULE_3__.isObject)(stateBehaviour)
        ? [(0,_state__WEBPACK_IMPORTED_MODULE_0__.prepareStateSettings)(stateBehaviour), (0,_styles__WEBPACK_IMPORTED_MODULE_2__.prepareStyles)(id, styleSheets)]
        : [{}, (0,_styles__WEBPACK_IMPORTED_MODULE_2__.prepareStyles)(id, stateBehaviour)];
    const isAnonymous = !Object.keys(state).length || !!parentId;
    (0,_combine__WEBPACK_IMPORTED_MODULE_4__.combineState)(state, childrenState);
    const boundElements = (0,_html__WEBPACK_IMPORTED_MODULE_1__.gatherBindings)(markup, id, true);
    (0,_state__WEBPACK_IMPORTED_MODULE_0__.updateTemplateMarkup)(boundElements, state);
    const allStyles = (0,_helpers__WEBPACK_IMPORTED_MODULE_3__.map)(childrenState, (_, v) => v)
        .map((v) => v.createComponent?.styles)
        .reduce((allStyles, styles) => allStyles.concat(styles), [])
        .concat(styles);
    const template = {
        id,
        markup,
        state,
        styles: allStyles,
        isAnonymous,
    };
    return Object.assign((stateValues, target, options) => createComponent(template, stateValues, target, options), {
        ...template,
        asPopup: (options) => createComponent(template, {}, document.body, {
            ...options,
            isPopup: true,
        }),
    });
}
function createComponent(template, stateValues, target, options = {}) {
    if (template.isAnonymous) {
        (0,_helpers__WEBPACK_IMPORTED_MODULE_3__.copy)(template.state, (0,_state__WEBPACK_IMPORTED_MODULE_0__.prepareStateSettings)(stateValues, true));
    }
    const markup = template.markup?.cloneNode(true);
    const state = (0,_helpers__WEBPACK_IMPORTED_MODULE_3__.copy)({}, template.state);
    state.parentState = options.parentState;
    state.parentBinding = options.parentBinding;
    state.el = markup;
    const boundElements = (0,_html__WEBPACK_IMPORTED_MODULE_1__.gatherBindings)(markup, template.id);
    const api = state &&
        (0,_state__WEBPACK_IMPORTED_MODULE_0__.setupComponentMarkup)(boundElements, state, template.isAnonymous
            ? (0,_state__WEBPACK_IMPORTED_MODULE_0__.getValues)((0,_state__WEBPACK_IMPORTED_MODULE_0__.prepareStateSettings)(stateValues))
            : stateValues);
    const component = { api, ...template, markup, state };
    if (target) {
        return append(target, component, options);
    }
}
function append(parentNode, component, options = {}) {
    (0,_html__WEBPACK_IMPORTED_MODULE_1__.addChildMarkup)(parentNode, component, options);
    const { state } = component;
    state.isRendered = true;
    return (0,_lifecycle__WEBPACK_IMPORTED_MODULE_5__.runStateChangeListeners)(true, state);
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createTemplate);


/***/ },

/***/ "./src/lifecycle.ts"
/*!**************************!*\
  !*** ./src/lifecycle.ts ***!
  \**************************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_25687__) {

__nested_webpack_require_25687__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_25687__.d(__nested_webpack_exports__, {
/* harmony export */   runStateChangeListeners: () => (/* binding */ runStateChangeListeners)
/* harmony export */ });
/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_25687__(/*! ./helpers */ "./src/helpers.ts");
/* harmony import */ var _state__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_25687__(/*! ./state */ "./src/state.ts");


function runStateChangeListeners(changes, state) {
    const { onChange, el } = state;
    const bindings = (0,_state__WEBPACK_IMPORTED_MODULE_1__.getStateBindings)(state);
    const componentApi = (0,_state__WEBPACK_IMPORTED_MODULE_1__.createStateApi)(state);
    (0,_helpers__WEBPACK_IMPORTED_MODULE_0__.forEach)(bindings, (name, binding) => {
        if ((0,_helpers__WEBPACK_IMPORTED_MODULE_0__.isArray)(changes) && !changes.includes(name)) {
            return;
        }
        const change = (0,_helpers__WEBPACK_IMPORTED_MODULE_0__.isArray)(changes) ? [name] : changes;
        binding?.values?.onChange?.value?.(change, componentApi, binding.el?.el);
    });
    onChange(changes, componentApi, el);
    return componentApi;
}


/***/ },

/***/ "./src/popup.ts"
/*!**********************!*\
  !*** ./src/popup.ts ***!
  \**********************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_27084__) {

__nested_webpack_require_27084__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_27084__.d(__nested_webpack_exports__, {
/* harmony export */   addPopupLogic: () => (/* binding */ addPopupLogic)
/* harmony export */ });
/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_27084__(/*! ./helpers */ "./src/helpers.ts");
/* harmony import */ var _styles__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_27084__(/*! ./styles */ "./src/styles.ts");


const AXIS = {
    left: "X",
    top: "Y",
};
const DIRECTIONS = ["left", "top", "bottom", "right"];
function addPopupLogic(markup, options) {
    const { handle, closeButton, id } = options;
    closeButton &&
        markup?.parentNode
            ?.querySelector((0,_styles__WEBPACK_IMPORTED_MODULE_1__.addClassPrefix)(closeButton, id))
            ?.addEventListener("click", () => markup?.parentNode?.removeChild(markup));
    handle &&
        markup?.parentNode
            ?.querySelector((0,_styles__WEBPACK_IMPORTED_MODULE_1__.addClassPrefix)(handle, id))
            ?.addEventListener("mousedown", (e) => {
            const el = e.target;
            const shiftX = e.clientX - markup.getBoundingClientRect().left;
            const shiftY = e.clientY - markup.getBoundingClientRect().top;
            function onMouseMove(e) {
                requestAnimationFrame(() => {
                    markup.style.left = e.clientX - shiftX + "px";
                    markup.style.top = e.clientY - shiftY + "px";
                    markup.style.transform = "none";
                });
            }
            function onMouseUp() {
                document.removeEventListener("mousemove", onMouseMove);
                document.removeEventListener("mouseup", onMouseUp);
                el?.removeEventListener("mouseup", onMouseUp);
            }
            document.addEventListener("mouseup", onMouseUp);
            el?.addEventListener("mouseup", onMouseUp);
            document.addEventListener("mousemove", onMouseMove);
        });
    positionPopup(markup, options);
}
function positionPopup(markup, options) {
    const { left, top, bottom, right } = options;
    markup.style.position = "fixed";
    const { width, height } = markup.getBoundingClientRect();
    if (!left && !right) {
        options.left = "center";
    }
    if (!top && !bottom) {
        options.top = "center";
    }
    if (right && !left) {
        delete options.right;
        options.left = document.body.clientWidth - width - right;
    }
    if (bottom && !top) {
        delete options.bottom;
        options.top = window.innerHeight - height - bottom;
    }
    const style = [];
    (0,_helpers__WEBPACK_IMPORTED_MODULE_0__.forEach)(options, (dir, dist) => {
        if (DIRECTIONS.includes(dir)) {
            if (dist === "center") {
                return style.push(`${dir}: 50%`, `transform: translate${AXIS[dir]}(-50%)`);
            }
            style.push(`${dir}: ${(0,_helpers__WEBPACK_IMPORTED_MODULE_0__.addEnding)(dist, "px", (0,_helpers__WEBPACK_IMPORTED_MODULE_0__.isNumber)(dist))}`);
        }
    });
    options.left === "center" &&
        options.top === "center" &&
        style.push("transform: translate(-50%, -50%)");
    markup.style = `${markup.style.cssText}; ${style.join(";")}`;
}


/***/ },

/***/ "./src/state.ts"
/*!**********************!*\
  !*** ./src/state.ts ***!
  \**********************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_30548__) {

__nested_webpack_require_30548__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_30548__.d(__nested_webpack_exports__, {
/* harmony export */   createChildrenApi: () => (/* binding */ createChildrenApi),
/* harmony export */   createStateApi: () => (/* binding */ createStateApi),
/* harmony export */   getArguments: () => (/* binding */ getArguments),
/* harmony export */   getStateBindings: () => (/* binding */ getStateBindings),
/* harmony export */   getValues: () => (/* binding */ getValues),
/* harmony export */   prepareStateSettings: () => (/* binding */ prepareStateSettings),
/* harmony export */   setupComponentMarkup: () => (/* binding */ setupComponentMarkup),
/* harmony export */   updateTemplateMarkup: () => (/* binding */ updateTemplateMarkup)
/* harmony export */ });
/* harmony import */ var _html__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_30548__(/*! ./html */ "./src/html.ts");
/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_30548__(/*! ./helpers */ "./src/helpers.ts");
/* harmony import */ var _consts__WEBPACK_IMPORTED_MODULE_2__ = __nested_webpack_require_30548__(/*! ./consts */ "./src/consts.ts");
/* harmony import */ var _lifecycle__WEBPACK_IMPORTED_MODULE_3__ = __nested_webpack_require_30548__(/*! ./lifecycle */ "./src/lifecycle.ts");




function prepareStateSettings(stateBehaviour = {}, noValues) {
    const state = {
        onMessage: stateBehaviour.onMessage || _consts__WEBPACK_IMPORTED_MODULE_2__.EMPTY_FN,
        onChange: stateBehaviour.onChange || _consts__WEBPACK_IMPORTED_MODULE_2__.EMPTY_FN,
        bindings: {},
    };
    (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.map)(_consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS, (_, v) => v).forEach((v) => delete stateBehaviour[v]);
    (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.forEach)(stateBehaviour, (stateKey, userValue) => {
        const [name, type] = splitStateKey(stateKey);
        if (!state.bindings[name]) {
            state.bindings[name] = {
                values: { [_consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUE]: {} },
                children: [],
                el: {},
                isFastApply: !type && !(0,_helpers__WEBPACK_IMPORTED_MODULE_1__.isObject)(userValue),
                dependants: {},
            };
        }
        const binding = state.bindings[name];
        if ((0,_helpers__WEBPACK_IMPORTED_MODULE_1__.isObject)(userValue)) {
            return (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.forEach)(userValue, (type, value) => {
                binding.values[type] = prepareValue(name, type, value, state, noValues);
            });
        }
        binding.values[type || _consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUE] = prepareValue(name, type, userValue, state, noValues);
    });
    return state;
}
function splitStateKey(key) {
    const segments = key.split(_consts__WEBPACK_IMPORTED_MODULE_2__.STATE_BEHAVIOUR_DELIMITER);
    if (segments.length === 1) {
        return [segments[0]];
    }
    const name = segments.slice(0, -1).join(_consts__WEBPACK_IMPORTED_MODULE_2__.STATE_BEHAVIOUR_DELIMITER);
    const type = segments.slice(-1)[0];
    return [name, type];
}
function updateTemplateMarkup(markupPointers, state) {
    (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.forEach)(markupPointers, (name, elData) => {
        const binding = state.bindings[(0,_helpers__WEBPACK_IMPORTED_MODULE_1__.toCamelCase)(name)];
        elData.isFastApply = binding?.isFastApply;
        binding &&
            (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.forEach)(binding.values, (type, value) => (0,_html__WEBPACK_IMPORTED_MODULE_0__.applyToMarkup)(elData, type, value?.value));
    });
}
function setupComponentMarkup(markupPointers, state, args) {
    (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.forEach)(markupPointers, (name, elData) => {
        const binding = state.bindings[(0,_helpers__WEBPACK_IMPORTED_MODULE_1__.toCamelCase)(name)];
        elData.isFastApply = !binding || binding?.isFastApply;
        (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.set)(state.bindings, [(0,_helpers__WEBPACK_IMPORTED_MODULE_1__.toCamelCase)(name), _consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.MARKUP], elData);
    });
    setValues(state, args);
    (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.forEach)(state.bindings, (name, binding) => {
        const { isParent, el, isRendered, values } = binding;
        const { [_consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUE]: value } = values || {};
        if (isParent) {
            if (!isRendered) {
                updateChildrenList(binding, value.value, []);
                updateAnonymousChildren(state);
            }
            binding.parentState = state;
            return;
        }
        const eventListeners = (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.filter)(binding.values, (type, value) => isEventListener(type, value.value));
        (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.forEach)(eventListeners, (event, cb) => (0,_html__WEBPACK_IMPORTED_MODULE_0__.setupEventListener)(el?.el, event, cb.value, createStateApi(state)));
    });
    return createStateApi(state);
}
function prepareValue(name, type, value, state, noValues) {
    const isReactive = isReactiveFunction(type, value);
    const dependencies = isReactive ? (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.getParamNames)(value) : [];
    if (dependencies) {
        dependencies.forEach((dependency) => {
            if (!(0,_helpers__WEBPACK_IMPORTED_MODULE_1__.get)(state.bindings, [dependency, _consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.DEPENDANTS, name])) {
                (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.set)(state.bindings, [dependency, _consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.DEPENDANTS, name], []);
            }
            state.bindings[dependency].dependants[name].push(type || _consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUE);
        });
    }
    const computeFn = isReactive &&
        function (dependencies, state) {
            return value.apply(null, getArguments(dependencies, state));
        };
    return {
        value: !noValues || isNotReactiveFunction(type, value)
            ? isReactive
                ? computeFn(dependencies, state)
                : value
            : undefined,
        computeFn,
        dependencies,
    };
}
function isReactiveFunction(type, value) {
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.isFunction)(value) && _consts__WEBPACK_IMPORTED_MODULE_2__.REACTIVE_TYPES.includes(type);
}
function isNotReactiveFunction(type, value) {
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.isFunction)(value) && !_consts__WEBPACK_IMPORTED_MODULE_2__.REACTIVE_TYPES.includes(type);
}
function isEventListener(type, value) {
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.isFunction)(value) && !_consts__WEBPACK_IMPORTED_MODULE_2__.NO_EVENT_TYPES.includes(type);
}
function getArguments(names, state) {
    const values = getValues(state);
    return names.map((name) => values[name]);
}
function getValues(state) {
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.map)(getStateBindings(state), (k, v) => [
        k,
        v.values._?.value,
    ]);
}
function setValues(state, changes) {
    const realChanges = {};
    for (let [k, v] of Object.entries(changes)) {
        setValue(k, v, state, realChanges, changes);
    }
    updateComponentAfterChange(state, realChanges);
}
function setValue(key, value, state, realChanges, changes) {
    const prevValue = (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.get)(state.bindings, [
        key,
        _consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUES,
        _consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUE,
        "value",
    ]);
    if (prevValue !== value) {
        (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.set)(state.bindings, [key, _consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUES, _consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUE, "value"], value);
        (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.set)(realChanges, [key, _consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUE], { newValue: value, prevValue });
    }
    else {
        (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.set)(realChanges, [key, _consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUE], { isSame: true });
    }
    updateDependencies(key, state, realChanges, changes);
}
function updateDependencies(key, state, realChanges, changes) {
    const dependants = (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.get)(state.bindings, [key, _consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.DEPENDANTS], {});
    for (let [dependant, types] of Object.entries(dependants)) {
        types.forEach((type) => {
            const dependantBindingValue = state.bindings[dependant].values[type];
            const { computeFn, dependencies } = dependantBindingValue;
            const realChangesKeys = (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.getFilteredKeys)(realChanges, (k, v) => !!v[_consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUE]);
            const changesKeys = Object.keys(changes);
            const isUpdated = (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.get)(realChanges, [dependant, type]);
            if (!dependencies.every((name) => (changesKeys.includes(name) && realChangesKeys.includes(name)) ||
                !changesKeys.includes(name)) ||
                isUpdated) {
                return;
            }
            const prevValue = dependantBindingValue.value;
            const newValue = computeFn(dependencies, state);
            if (prevValue !== newValue) {
                dependantBindingValue.value = newValue;
                (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.set)(realChanges, [dependant, type], { newValue, prevValue });
                if (type === _consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUE) {
                    updateDependencies(dependant, state, realChanges, changes);
                }
            }
        });
    }
}
function updateComponentAfterChange(state, realChanges) {
    (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.forEach)(realChanges, (name, change) => {
        const binding = state.bindings[name];
        const { el, isParent } = binding;
        if (isParent) {
            const { newValue, prevValue } = change[_consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUE];
            updateChildrenList(binding, newValue, prevValue);
            binding.isRendered = true;
            return;
        }
        (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.forEach)(change, (type, value) => !value.isSame && (0,_html__WEBPACK_IMPORTED_MODULE_0__.applyToMarkup)(el, type, value.newValue));
    });
    updateAnonymousChildren(state);
    const changedKeys = (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.getFilteredKeys)(realChanges, (k, v) => !!v[_consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUE] &&
        !v[_consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUE].isSame &&
        !state.bindings[k].isParent);
    state.isRendered &&
        changedKeys.length &&
        (0,_lifecycle__WEBPACK_IMPORTED_MODULE_3__.runStateChangeListeners)(changedKeys, state);
}
function sendMessage(state, data) {
    let parent = state.parentState || state.parentBinding?.parentState;
    const parentBinding = state.parentBinding;
    const index = parentBinding.children.findIndex((api) => api.state === state);
    const stop = () => (parent = {});
    while (parent) {
        parent.onMessage(data, {
            stop,
            ...createStateApi(parent),
        }, {
            index,
            ...createChildrenApi(parentBinding, true),
        });
        parent = parent.parentState || parent.parentBinding?.parentState;
    }
}
function createStateApi(state) {
    return {
        get: getValues.bind(null, state),
        set: setValues.bind(null, state),
        send: sendMessage.bind(null, state),
        children: getStateChildren.bind(null, state),
        [_consts__WEBPACK_IMPORTED_MODULE_2__.DESTROY_OP]: _html__WEBPACK_IMPORTED_MODULE_0__.removeChildMarkup.bind(null, state),
        markup: getComponentMarkups(state),
        state,
    };
}
function getStateBindings(state) {
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.filter)(state.bindings, (k, v) => !!v?.values?.[_consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUE] && !v?.isParent);
}
function getStateChildren(state) {
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.map)((0,_helpers__WEBPACK_IMPORTED_MODULE_1__.filter)(state.bindings, (k, v) => !!v?.isParent), (k, v) => [k, createChildrenApi(v)]);
}
function getComponentMarkups(state) {
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.map)((0,_helpers__WEBPACK_IMPORTED_MODULE_1__.filter)(state.bindings, (k, v) => !!v?.el?.el && !v?.isParent), (k, v) => [k, v?.el?.el]);
}
function createChildrenApi(parentBinding, isManualUse) {
    const { createComponent, parentState, children, values: { [_consts__WEBPACK_IMPORTED_MODULE_2__.UTIL_KEYS.VALUE]: value }, } = parentBinding;
    const create = (value, nextNode, isFirst) => {
        const { el } = parentBinding;
        const componentApi = createComponent?.(value, el?.el.parentNode, {
            isNoShadow: true,
            placeholder: isFirst && el?.el,
            nextNode,
            parentBinding,
            parentState,
        });
        if (isFirst && el) {
            el.el = componentApi?.state.el;
        }
        return componentApi;
    };
    return {
        [_consts__WEBPACK_IMPORTED_MODULE_2__.DESTROY_OP]: ({ index }) => {
            children[index][_consts__WEBPACK_IMPORTED_MODULE_2__.DESTROY_OP](index);
            children.splice(index, 1);
            if (isManualUse) {
                value.value.splice(index, 1);
            }
        },
        push: ({ values }) => {
            const nextNode = children &&
                children.length &&
                children[children.length - 1].state.el?.nextSibling;
            children.push(create(values, nextNode, !children.length));
            if (isManualUse) {
                value.value.push(values);
            }
        },
        insert: ({ values, index = 0 }) => {
            const nextNode = children[index].state.el;
            children.splice(index, 0, create(values, nextNode));
            if (isManualUse) {
                value.value.splice(index, 0, value);
            }
        },
        set: ({ values, index }) => {
            if (index || index === 0) {
                return children[index].set(createComponent?.isAnonymous
                    ? getValues(prepareStateSettings(values))
                    : values);
            }
        },
        get: (index) => {
            if (index || index === 0) {
                return children[index].get();
            }
            return children.map(({ get }) => get());
        },
        forEach: (cb) => children.forEach(cb),
    };
}
function getChildrenDifference(news, prevs) {
    const destroy = [];
    const set = [];
    const insert = [];
    const push = [];
    const newsInPrevs = {};
    const foundSameUids = {};
    let removeCount = 0;
    prevs.forEach(([prev, uid], i) => {
        const prevFoundIndex = foundSameUids[uid] >= 0 ? foundSameUids[uid] + 1 : 0;
        const newIndex = news
            .slice(prevFoundIndex)
            .findIndex(([neww, newUid]) => newUid === uid);
        const newPos = i - removeCount;
        if (newIndex === -1) {
            destroy.push({ index: newPos, values: prev });
            removeCount++;
        }
        else {
            foundSameUids[uid] = prevFoundIndex + newIndex;
            set.push({ values: news[foundSameUids[uid]][0], index: newPos });
            newsInPrevs[foundSameUids[uid]] = newPos;
        }
    });
    let newCount = 0;
    let nextPos = 0;
    news.forEach(([neww], i) => {
        const newPos = newsInPrevs[i];
        if (newPos >= 0) {
            nextPos = newPos + 1 + newCount;
        }
        else if (nextPos >= prevs.length + newCount) {
            push.push({ values: neww, index: i });
        }
        else {
            insert.push({ values: neww, index: nextPos });
            nextPos++;
            newCount++;
        }
    });
    return { [_consts__WEBPACK_IMPORTED_MODULE_2__.DESTROY_OP]: destroy, set, insert, push };
}
function updateChildrenList(parentBinding, newValues, prevValues) {
    const { children } = parentBinding;
    const childrenApi = createChildrenApi(parentBinding);
    const diffs = getChildrenDifference(newValues, prevValues);
    for (let operation of _consts__WEBPACK_IMPORTED_MODULE_2__.CHILDREN_LIST_OPERATIONS) {
        diffs[operation].forEach((val) => {
            if (operation === _consts__WEBPACK_IMPORTED_MODULE_2__.DESTROY_OP && children.length) {
                (0,_lifecycle__WEBPACK_IMPORTED_MODULE_3__.runStateChangeListeners)(false, children[val.index].state);
            }
            childrenApi[operation].apply(null, [val]);
        });
    }
}
function updateAnonymousChildren(state) {
    (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.forEach)(state.bindings, (_, childrenBinding) => {
        if (childrenBinding?.isAnonymous) {
            const childrenApi = createChildrenApi(childrenBinding);
            childrenApi.forEach(({ set }) => set(getValues(state)));
        }
    });
}


/***/ },

/***/ "./src/styles.ts"
/*!***********************!*\
  !*** ./src/styles.ts ***!
  \***********************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_47927__) {

__nested_webpack_require_47927__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_47927__.d(__nested_webpack_exports__, {
/* harmony export */   addClassPrefix: () => (/* binding */ addClassPrefix),
/* harmony export */   prepareStyles: () => (/* binding */ prepareStyles)
/* harmony export */ });
function prepareStyles(prefix, styleStr) {
    const style = new CSSStyleSheet();
    style.replaceSync(styleStr);
    for (let i = 0; i < style.cssRules.length; i++) {
        const cssRule = style.cssRules[i];
        if (!cssRule.selectorText) {
            continue;
        }
        cssRule.selectorText = addClassPrefix(cssRule.selectorText, prefix);
    }
    return [style];
}
function addClassPrefix(str, prefix) {
    return str.replaceAll(".", `.${prefix}`);
}


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __nested_webpack_require_48942__(moduleId) {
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
/******/ 		__webpack_modules__[moduleId](module, module.exports, __nested_webpack_require_48942__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__nested_webpack_require_48942__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__nested_webpack_require_48942__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__nested_webpack_require_48942__.o(definition, key) && !__nested_webpack_require_48942__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__nested_webpack_require_48942__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__nested_webpack_require_48942__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	let __nested_webpack_exports__ = __nested_webpack_require_48942__("./src/index.ts");
/******/ 	__nested_webpack_exports__ = __nested_webpack_exports__["default"];
/******/ 	
/******/ 	return __nested_webpack_exports__;
/******/ })()
;
});

/***/ },

/***/ "../varstor/dist/varstor-webextension.js"
/*!***********************************************!*\
  !*** ../varstor/dist/varstor-webextension.js ***!
  \***********************************************/
(module) {

(function webpackUniversalModuleDefinition(root, factory) {
	if(true)
		module.exports = factory();
	else // removed by dead control flow
{}
})(this, () => {
return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/types.d.ts"
/*!************************!*\
  !*** ./src/types.d.ts ***!
  \************************/
() {



/***/ },

/***/ "./src/actions.ts"
/*!************************!*\
  !*** ./src/actions.ts ***!
  \************************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_733__) {

"use strict";
__nested_webpack_require_733__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_733__.d(__nested_webpack_exports__, {
/* harmony export */   addStateActions: () => (/* binding */ addStateActions)
/* harmony export */ });
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_733__(/*! ./types */ "./src/types.d.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__nested_webpack_require_733__.n(_types__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_733__(/*! . */ "./src/index.ts");


function addStateActions(namespace, actions) {
    for (const [actionName, actionFn] of Object.entries(actions)) {
        ___WEBPACK_IMPORTED_MODULE_1__.STATE[namespace(actionName)] = {
            key: actionName,
            namespace,
            value: actionFn.bind(null, (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace())),
            isAction: true,
            listeners: [],
        };
    }
    return (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace());
}


/***/ },

/***/ "./src/constants.ts"
/*!**************************!*\
  !*** ./src/constants.ts ***!
  \**************************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_2022__) {

"use strict";
__nested_webpack_require_2022__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_2022__.d(__nested_webpack_exports__, {
/* harmony export */   NAMESPACE_DELIMITER: () => (/* binding */ NAMESPACE_DELIMITER)
/* harmony export */ });
const NAMESPACE_DELIMITER = "::";


/***/ },

/***/ "./src/helpers.ts"
/*!************************!*\
  !*** ./src/helpers.ts ***!
  \************************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_2488__) {

"use strict";
__nested_webpack_require_2488__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_2488__.d(__nested_webpack_exports__, {
/* harmony export */   filter: () => (/* binding */ filter),
/* harmony export */   forEach: () => (/* binding */ forEach),
/* harmony export */   getParamNames: () => (/* binding */ getParamNames),
/* harmony export */   isArray: () => (/* binding */ isArray),
/* harmony export */   isAsyncFunction: () => (/* binding */ isAsyncFunction),
/* harmony export */   isFunction: () => (/* binding */ isFunction),
/* harmony export */   isObject: () => (/* binding */ isObject),
/* harmony export */   isString: () => (/* binding */ isString),
/* harmony export */   map: () => (/* binding */ map),
/* harmony export */   recreateStructure: () => (/* binding */ recreateStructure),
/* harmony export */   uid: () => (/* binding */ uid)
/* harmony export */ });
const STRIP_COMMENTS = /((\/\/.*$)|(\/\*[\s\S]*?\*\/))/gm;
const ARGUMENT_NAMES = /([^\s,]+)/g;
function isArray(obj) {
    return getObjectType(obj) === "[object Array]";
}
function isString(obj) {
    return getObjectType(obj) === "[object String]";
}
function isFunction(obj) {
    return getObjectType(obj) === "[object Function]";
}
function isAsyncFunction(obj) {
    return getObjectType(obj) === "[object AsyncFunction]";
}
function isObject(obj) {
    return getObjectType(obj) === "[object Object]";
}
function getObjectType(obj) {
    return Object.prototype.toString.call(obj);
}
function getParamNames(fn) {
    const fnStr = fn.toString().replace(STRIP_COMMENTS, "").split("=>")[0];
    const names = fnStr
        .slice(fnStr.indexOf("(") + 1, fnStr.indexOf(")"))
        .match(ARGUMENT_NAMES);
    if (names === null) {
        return [];
    }
    return names;
}
function map(obj, cb) {
    const res = Object.entries(obj).map(([k, v]) => cb(k, v));
    if (res[0]?.length === 2) {
        return Object.fromEntries(res);
    }
    return res;
}
function forEach(obj, cb) {
    Object.entries(obj || {}).forEach(([k, v]) => cb(k, v));
}
function filter(obj, cb) {
    return Object.fromEntries(Object.entries(obj || {}).filter(([k, v]) => cb(k, v) === true));
}
function recreateStructure(value) {
    let newValue = value;
    if (isArray(value)) {
        newValue = [];
        value.forEach((v) => newValue.push(recreateStructure(v)));
        return newValue;
    }
    if (isObject(value)) {
        newValue = {};
        for (let key in value) {
            newValue[key] = recreateStructure(value[key]);
        }
        return newValue;
    }
    return newValue;
}
function uid() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}


/***/ },

/***/ "./src/index.ts"
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_5349__) {

"use strict";
__nested_webpack_require_5349__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_5349__.d(__nested_webpack_exports__, {
/* harmony export */   STATE: () => (/* binding */ STATE),
/* harmony export */   createPendingChanges: () => (/* binding */ createPendingChanges),
/* harmony export */   createStore: () => (/* binding */ createStore),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   getState: () => (/* binding */ getState),
/* harmony export */   getValues: () => (/* binding */ getValues),
/* harmony export */   joinStateChanges: () => (/* binding */ joinStateChanges),
/* harmony export */   resetState: () => (/* binding */ resetState),
/* harmony export */   setState: () => (/* binding */ setState),
/* harmony export */   setupValue: () => (/* binding */ setupValue)
/* harmony export */ });
/* harmony import */ var _types_d__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_5349__(/*! ./types.d */ "./src/types.d.ts");
/* harmony import */ var _types_d__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__nested_webpack_require_5349__.n(_types_d__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _storage__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_5349__(/*! ./storage */ "./src/storage.ts");
/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_2__ = __nested_webpack_require_5349__(/*! ./helpers */ "./src/helpers.ts");
/* harmony import */ var _actions__WEBPACK_IMPORTED_MODULE_3__ = __nested_webpack_require_5349__(/*! ./actions */ "./src/actions.ts");
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_4__ = __nested_webpack_require_5349__(/*! ./constants */ "./src/constants.ts");
/* harmony import */ var _listeners__WEBPACK_IMPORTED_MODULE_5__ = __nested_webpack_require_5349__(/*! ./listeners */ "./src/listeners.ts");






const STATE = {};
const STATE_CHANGED_PIECES = {};
const STATE_PENDING_CHANGES = {};
const STORAGE = {};
setStorageUtils(_storage__WEBPACK_IMPORTED_MODULE_1__["default"]);
async function addState(namespace, initialState, isPersistent) {
    const storageType = STORAGE.GET_TYPE(isPersistent);
    const defaultValues = Object.assign({}, initialState);
    const values = (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.map)(initialState, (k, v) => [namespace(k), v]);
    if (STORAGE.IS_AVAILABE(storageType)) {
        await STORAGE.UPDATE_STATE(values, storageType);
    }
    for (const key in initialState) {
        const fullKey = namespace(key);
        STATE[fullKey] = setupValue(key, namespace, values[fullKey], defaultValues[key], storageType);
    }
    return createStore(namespace());
}
function setupValue(key, namespace, value, defaultValue, storageType) {
    const fullKey = namespace(key);
    const isComputedValue = (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isFunction)(value);
    const dependencies = isComputedValue
        ? (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.getParamNames)(value)
        : [];
    dependencies.forEach((dependency) => {
        const fullDependencyKey = namespace(dependency);
        if (!STATE[fullDependencyKey]) {
            STATE[fullDependencyKey] = {
                dependants: [],
                dependencies: [],
                namespace,
                storageType,
            };
        }
        STATE[fullDependencyKey].dependants?.push(fullKey);
    });
    return {
        key,
        fullKey,
        value: isComputedValue
            ? value.apply(null, getArguments(dependencies, namespace))
            : value,
        computeFn: isComputedValue && value,
        dependencies,
        dependants: [],
        listeners: [],
        defaultValue,
        storageType,
        namespace,
    };
}
function getNamespaceState(namespace) {
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.filter)(STATE, (k, { key }) => k === namespace(key));
}
function getValues(namespace) {
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.map)(getNamespaceState(namespace), (k, { key, value }) => [
        key,
        value,
    ]);
}
function getArguments(dependencies, namespace) {
    const values = getValues(namespace);
    return dependencies.map((name) => values[name]);
}
async function joinStateChanges(changesPiece) {
    for (const [updateId, { storageTypes, readyStorageTypes, changes },] of Object.entries(STATE_CHANGED_PIECES)) {
        if (changesPiece[updateId]) {
            const storageType = changesPiece[updateId].newValue;
            readyStorageTypes[storageType] = true;
            delete changesPiece[updateId];
            Object.assign(changes, changesPiece);
            if (STORAGE.IS_AVAILABE(storageType)) {
                STORAGE.REMOVE_KEY(storageType, updateId);
            }
            for (const key in storageTypes) {
                if (!readyStorageTypes[key]) {
                    return;
                }
            }
            delete STATE_CHANGED_PIECES[updateId];
            await onStateChange(changes);
        }
    }
}
async function onStateChange(changes) {
    const realChanges = {};
    for (const key in changes) {
        const prevValue = STATE[key].value;
        const newValue = changes[key].newValue;
        if (prevValue !== newValue) {
            realChanges[key] = { newValue, prevValue };
            STATE[key].value = newValue;
        }
        else {
            realChanges[key] = { isSame: true };
        }
        updateDependencies(key, changes, realChanges);
    }
    await (0,_listeners__WEBPACK_IMPORTED_MODULE_5__.runStateChangeListeners)((0,_helpers__WEBPACK_IMPORTED_MODULE_2__.filter)(realChanges, (k, v) => !v.isSame));
}
function updateDependencies(key, changes, realChanges) {
    STATE[key].dependants?.forEach((name) => {
        const { dependencies, namespace } = STATE[name];
        if (!isEveryDependencyReady(dependencies, namespace, Object.keys(changes), Object.keys(realChanges)) ||
            realChanges[name]) {
            return;
        }
        const prevValue = STATE[name].value;
        const newValue = STATE[name].computeFn?.apply(null, getArguments(dependencies, namespace));
        if (prevValue !== newValue) {
            realChanges[name] = { newValue, prevValue };
            STATE[name].value = newValue;
            updateDependencies(name, changes, realChanges);
        }
    });
}
function isEveryDependencyReady(dependencies, namespace, changesKeys, realChangesKeys) {
    return dependencies.every((name) => {
        const fullKey = namespace(name);
        return ((changesKeys.includes(fullKey) && realChangesKeys.includes(fullKey)) ||
            !changesKeys.includes(fullKey));
    });
}
function getState(namespace, arg) {
    if ((0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isString)(arg)) {
        return createStore(arg);
    }
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.recreateStructure)(getValues(namespace));
}
async function setState(namespace, changes) {
    const storageChanges = {};
    const updateId = (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.uid)();
    const storageTypes = {};
    (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.forEach)(changes, (k, v) => {
        const fullKey = namespace(k);
        const { storageType, computeFn, isAction } = STATE[fullKey];
        if (computeFn || isAction) {
            return;
        }
        if (!storageChanges[storageType]) {
            storageChanges[storageType] = {};
        }
        storageTypes[storageType] = true;
        storageChanges[storageType][fullKey] = v;
    });
    STATE_CHANGED_PIECES[updateId] = {
        storageTypes,
        readyStorageTypes: {},
        changes: {},
    };
    for (let [storageType, changes] of Object.entries(storageChanges)) {
        await setValues(storageType, { ...changes, [updateId]: storageType });
    }
    return createStore(namespace());
}
async function setValues(storageType, changes) {
    if (STORAGE.IS_AVAILABE(storageType)) {
        const isAutoUpdate = await STORAGE.SET_VALUES(storageType, changes);
        if (isAutoUpdate) {
            return;
        }
    }
    joinStateChanges((0,_helpers__WEBPACK_IMPORTED_MODULE_2__.map)(changes, (k, newValue) => [k, { newValue }]));
}
async function resetState(namespace, keys) {
    return setState(namespace, getDefaultValues(namespace, keys));
}
function getDefaultValues(namespace, keys) {
    const namespaceState = getNamespaceState(namespace);
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.map)(keys
        ? (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.filter)(namespaceState, (k, { key }) => keys.includes(key))
        : namespaceState, (k, { key, defaultValue }) => [key, defaultValue]);
}
function createPendingChanges(namespace) {
    const flush = () => {
        const changes = STATE_PENDING_CHANGES[namespace()];
        STATE_PENDING_CHANGES[namespace()] = {};
        return changes;
    };
    return {
        add: (changes) => Object.assign(STATE_PENDING_CHANGES[namespace()], changes),
        reset: (keys) => Object.assign(STATE_PENDING_CHANGES[namespace()], getDefaultValues(namespace, keys)),
        get: () => STATE_PENDING_CHANGES[namespace()],
        flush,
        commit: () => setState(namespace, flush()),
    };
}
function main(namespace) {
    if (!arguments[1] || (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isString)(arguments[1])) {
        return getState.apply(null, arguments);
    }
    if ((0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isArray)(arguments[1]) ||
        (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isFunction)(arguments[1]) ||
        (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isAsyncFunction)(arguments[1])) {
        return _listeners__WEBPACK_IMPORTED_MODULE_5__.addStateListener.apply(null, arguments);
    }
    if ((0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isObject)(arguments[1])) {
        return setState.apply(null, arguments);
    }
}
function setStorageUtils(storageUtils) {
    Object.assign(STORAGE, storageUtils);
}
function addNamespace(namespace, str) {
    return `${namespace}${((0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isString)(str) && _constants__WEBPACK_IMPORTED_MODULE_4__.NAMESPACE_DELIMITER) || ""}${str || ""}`;
}
function createStore(_namespace) {
    const namespace = ((key) => addNamespace(_namespace, key));
    if (!STATE_PENDING_CHANGES[namespace()]) {
        STATE_PENDING_CHANGES[namespace()] = {};
    }
    if (!_listeners__WEBPACK_IMPORTED_MODULE_5__.LISTENERS[namespace()]) {
        _listeners__WEBPACK_IMPORTED_MODULE_5__.LISTENERS[namespace()] = [];
    }
    return Object.assign(main.bind(null, namespace), {
        add: (state) => addState(namespace, state, false),
        addPersistent: (state) => addState(namespace, state, true),
        get: (newNamespace) => getState(namespace, newNamespace),
        set: (changes) => setState(namespace, changes),
        reset: (keys) => resetState(namespace, keys),
        changes: createPendingChanges(namespace),
        onChange: (keys, cb) => (0,_listeners__WEBPACK_IMPORTED_MODULE_5__.addStateListener)(namespace, keys, cb),
        removeListener: (keys, cb) => (0,_listeners__WEBPACK_IMPORTED_MODULE_5__.removeStateListener)(namespace, keys, cb),
        actions: (actions) => (0,_actions__WEBPACK_IMPORTED_MODULE_3__.addStateActions)(namespace, actions),
        setStorageUtils,
        joinStateChanges,
        namespace,
    });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createStore(""));


/***/ },

/***/ "./src/listeners.ts"
/*!**************************!*\
  !*** ./src/listeners.ts ***!
  \**************************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_16870__) {

"use strict";
__nested_webpack_require_16870__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_16870__.d(__nested_webpack_exports__, {
/* harmony export */   LISTENERS: () => (/* binding */ LISTENERS),
/* harmony export */   addStateListener: () => (/* binding */ addStateListener),
/* harmony export */   removeStateListener: () => (/* binding */ removeStateListener),
/* harmony export */   runStateChangeListeners: () => (/* binding */ runStateChangeListeners)
/* harmony export */ });
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_16870__(/*! ./types */ "./src/types.d.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__nested_webpack_require_16870__.n(_types__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_16870__(/*! . */ "./src/index.ts");
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_2__ = __nested_webpack_require_16870__(/*! ./constants */ "./src/constants.ts");
/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_3__ = __nested_webpack_require_16870__(/*! ./helpers */ "./src/helpers.ts");




const LISTENERS = {};
async function runStateChangeListeners(realChanges) {
    if (Object.keys(realChanges).length) {
        const { namespace } = ___WEBPACK_IMPORTED_MODULE_1__.STATE[Object.keys(realChanges)[0]];
        for (const [changeKey] of Object.entries(realChanges)) {
            const { listeners, key } = ___WEBPACK_IMPORTED_MODULE_1__.STATE[changeKey];
            for (const cb of listeners) {
                const fn = cb.bind(null, [key], (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace()));
                if ((0,_helpers__WEBPACK_IMPORTED_MODULE_3__.isAsyncFunction)(cb)) {
                    await fn();
                }
                else {
                    fn();
                }
            }
        }
        const namespaceLength = `${namespace()}${_constants__WEBPACK_IMPORTED_MODULE_2__.NAMESPACE_DELIMITER}`.length;
        const readableKeys = (0,_helpers__WEBPACK_IMPORTED_MODULE_3__.map)(realChanges, (k) => k.slice(namespaceLength));
        for (const cb of LISTENERS[namespace()]) {
            const fn = cb.bind(null, readableKeys, (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace()));
            if ((0,_helpers__WEBPACK_IMPORTED_MODULE_3__.isAsyncFunction)(cb)) {
                await fn();
            }
            else {
                fn();
            }
        }
    }
}
function addStateListener(namespace, observables, cb) {
    if ((0,_helpers__WEBPACK_IMPORTED_MODULE_3__.isFunction)(observables) || (0,_helpers__WEBPACK_IMPORTED_MODULE_3__.isAsyncFunction)(observables)) {
        LISTENERS[namespace()].push(observables);
        return (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace());
    }
    observables.forEach((key) => ___WEBPACK_IMPORTED_MODULE_1__.STATE[namespace(key)].listeners?.push(cb));
    return (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace());
}
function removeStateListener(namespace, observables, removeCb) {
    if ((0,_helpers__WEBPACK_IMPORTED_MODULE_3__.isFunction)(observables) || (0,_helpers__WEBPACK_IMPORTED_MODULE_3__.isAsyncFunction)(observables)) {
        const removeIdx = LISTENERS[namespace()].findIndex((cb) => cb === observables);
        LISTENERS[namespace()].splice(removeIdx, 1);
        return (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace());
    }
    observables.forEach((key) => {
        const listeners = ___WEBPACK_IMPORTED_MODULE_1__.STATE[namespace(key)].listeners;
        const removeIdx = listeners?.findIndex((cb) => cb === removeCb);
        listeners?.splice(removeIdx, 1);
    });
    return (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace());
}


/***/ },

/***/ "./src/storage.ts"
/*!************************!*\
  !*** ./src/storage.ts ***!
  \************************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_20799__) {

"use strict";
__nested_webpack_require_20799__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_20799__.d(__nested_webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_20799__(/*! ./types */ "./src/types.d.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__nested_webpack_require_20799__.n(_types__WEBPACK_IMPORTED_MODULE_0__);

async function updateFromLocalStorage(state) {
    const stored = {};
    for (const key in state) {
        const value = localStorage.getItem(key);
        if (value !== null) {
            stored[key] = value;
        }
    }
    return Object.assign(state, stored);
}
function getStorageType(isPersistent) {
    return isPersistent ? "localStorage" : "";
}
function isStorageAvailable(storageType) {
    return !!storageType;
}
async function setStorageValue(storageType, changes) {
    for (let [k, v] of Object.entries(changes)) {
        localStorage.setItem(k, v);
    }
    return false;
}
function removeStorageKey(type, key) {
    if (type) {
        localStorage.removeItem(key);
    }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
    GET_TYPE: getStorageType,
    IS_AVAILABE: isStorageAvailable,
    UPDATE_STATE: updateFromLocalStorage,
    SET_VALUES: setStorageValue,
    REMOVE_KEY: removeStorageKey,
});


/***/ },

/***/ "./src/webextension-storage.ts"
/*!*************************************!*\
  !*** ./src/webextension-storage.ts ***!
  \*************************************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_22477__) {

"use strict";
__nested_webpack_require_22477__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_22477__.d(__nested_webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   isBackgroundScript: () => (/* binding */ isBackgroundScript),
/* harmony export */   isSessionStorageSupport: () => (/* binding */ isSessionStorageSupport)
/* harmony export */ });
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_22477__(/*! ./types */ "./src/types.d.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__nested_webpack_require_22477__.n(_types__WEBPACK_IMPORTED_MODULE_0__);
const browser = __nested_webpack_require_22477__(/*! webextension-polyfill/dist/browser-polyfill.min */ "./node_modules/webextension-polyfill/dist/browser-polyfill.min.js");

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
    GET_TYPE: getStorageType,
    IS_AVAILABE: isStorageAvailable,
    UPDATE_STATE: updateStateFromStorage,
    SET_VALUES: setStorageValue,
    REMOVE_KEY: removeStorageKey,
});
function getStorageType(isPersistent) {
    return (isBackgroundScript() && isPersistent && "local") || "session";
}
function isStorageAvailable(storageType) {
    return (storageType === "local" ||
        (storageType === "session" && isSessionStorageSupport()));
}
async function updateStateFromStorage(state, type) {
    return Object.assign(state, await browser.storage[type].get());
}
async function setStorageValue(type, changes) {
    await browser.storage[type].set(changes);
    return true;
}
async function removeStorageKey(type, key) {
    if (type) {
        await browser.storage[type].remove(key);
    }
}
function isSessionStorageSupport() {
    return !!browser.storage.session;
}
function isBackgroundScript() {
    return (window.location.protocol === "chrome-extension:" ||
        window.location.protocol === "moz-extension:");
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
/******/ 	function __nested_webpack_require_35467__(moduleId) {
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
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __nested_webpack_require_35467__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__nested_webpack_require_35467__.n = (module) => {
/******/ 			const getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__nested_webpack_require_35467__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__nested_webpack_require_35467__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__nested_webpack_require_35467__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__nested_webpack_require_35467__.o(definition, key) && !__nested_webpack_require_35467__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__nested_webpack_require_35467__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__nested_webpack_require_35467__.r = (exports) => {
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
/*!*****************************!*\
  !*** ./src/webextension.ts ***!
  \*****************************/
__nested_webpack_require_35467__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_35467__.d(__nested_webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_35467__(/*! . */ "./src/index.ts");
/* harmony import */ var _webextension_storage__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_35467__(/*! ./webextension-storage */ "./src/webextension-storage.ts");
const browser = __nested_webpack_require_35467__(/*! webextension-polyfill/dist/browser-polyfill.min */ "./node_modules/webextension-polyfill/dist/browser-polyfill.min.js");


const { joinStateChanges, setStorageUtils } = ___WEBPACK_IMPORTED_MODULE_0__["default"];
if ((0,_webextension_storage__WEBPACK_IMPORTED_MODULE_1__.isBackgroundScript)()) {
    browser.storage.local.onChanged.addListener(joinStateChanges);
    (0,_webextension_storage__WEBPACK_IMPORTED_MODULE_1__.isSessionStorageSupport)() &&
        browser.storage.session.onChanged.addListener(joinStateChanges);
}
setStorageUtils(_webextension_storage__WEBPACK_IMPORTED_MODULE_1__["default"]);
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___WEBPACK_IMPORTED_MODULE_0__["default"]);

})();

__nested_webpack_exports__ = __nested_webpack_exports__["default"];
/******/ 	return __nested_webpack_exports__;
/******/ })()
;
});

/***/ },

/***/ "../varstor/dist/varstor.js"
/*!**********************************!*\
  !*** ../varstor/dist/varstor.js ***!
  \**********************************/
(module) {

(function webpackUniversalModuleDefinition(root, factory) {
	if(true)
		module.exports = factory();
	else // removed by dead control flow
{}
})(this, () => {
return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/types.d.ts"
/*!************************!*\
  !*** ./src/types.d.ts ***!
  \************************/
() {



/***/ },

/***/ "./src/actions.ts"
/*!************************!*\
  !*** ./src/actions.ts ***!
  \************************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_733__) {

"use strict";
__nested_webpack_require_733__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_733__.d(__nested_webpack_exports__, {
/* harmony export */   addStateActions: () => (/* binding */ addStateActions)
/* harmony export */ });
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_733__(/*! ./types */ "./src/types.d.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__nested_webpack_require_733__.n(_types__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_733__(/*! . */ "./src/index.ts");


function addStateActions(namespace, actions) {
    for (const [actionName, actionFn] of Object.entries(actions)) {
        ___WEBPACK_IMPORTED_MODULE_1__.STATE[namespace(actionName)] = {
            key: actionName,
            namespace,
            value: actionFn.bind(null, (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace())),
            isAction: true,
            listeners: [],
        };
    }
    return (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace());
}


/***/ },

/***/ "./src/constants.ts"
/*!**************************!*\
  !*** ./src/constants.ts ***!
  \**************************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_2022__) {

"use strict";
__nested_webpack_require_2022__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_2022__.d(__nested_webpack_exports__, {
/* harmony export */   NAMESPACE_DELIMITER: () => (/* binding */ NAMESPACE_DELIMITER)
/* harmony export */ });
const NAMESPACE_DELIMITER = "::";


/***/ },

/***/ "./src/helpers.ts"
/*!************************!*\
  !*** ./src/helpers.ts ***!
  \************************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_2488__) {

"use strict";
__nested_webpack_require_2488__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_2488__.d(__nested_webpack_exports__, {
/* harmony export */   filter: () => (/* binding */ filter),
/* harmony export */   forEach: () => (/* binding */ forEach),
/* harmony export */   getParamNames: () => (/* binding */ getParamNames),
/* harmony export */   isArray: () => (/* binding */ isArray),
/* harmony export */   isAsyncFunction: () => (/* binding */ isAsyncFunction),
/* harmony export */   isFunction: () => (/* binding */ isFunction),
/* harmony export */   isObject: () => (/* binding */ isObject),
/* harmony export */   isString: () => (/* binding */ isString),
/* harmony export */   map: () => (/* binding */ map),
/* harmony export */   recreateStructure: () => (/* binding */ recreateStructure),
/* harmony export */   uid: () => (/* binding */ uid)
/* harmony export */ });
const STRIP_COMMENTS = /((\/\/.*$)|(\/\*[\s\S]*?\*\/))/gm;
const ARGUMENT_NAMES = /([^\s,]+)/g;
function isArray(obj) {
    return getObjectType(obj) === "[object Array]";
}
function isString(obj) {
    return getObjectType(obj) === "[object String]";
}
function isFunction(obj) {
    return getObjectType(obj) === "[object Function]";
}
function isAsyncFunction(obj) {
    return getObjectType(obj) === "[object AsyncFunction]";
}
function isObject(obj) {
    return getObjectType(obj) === "[object Object]";
}
function getObjectType(obj) {
    return Object.prototype.toString.call(obj);
}
function getParamNames(fn) {
    const fnStr = fn.toString().replace(STRIP_COMMENTS, "").split("=>")[0];
    const names = fnStr
        .slice(fnStr.indexOf("(") + 1, fnStr.indexOf(")"))
        .match(ARGUMENT_NAMES);
    if (names === null) {
        return [];
    }
    return names;
}
function map(obj, cb) {
    const res = Object.entries(obj).map(([k, v]) => cb(k, v));
    if (res[0]?.length === 2) {
        return Object.fromEntries(res);
    }
    return res;
}
function forEach(obj, cb) {
    Object.entries(obj || {}).forEach(([k, v]) => cb(k, v));
}
function filter(obj, cb) {
    return Object.fromEntries(Object.entries(obj || {}).filter(([k, v]) => cb(k, v) === true));
}
function recreateStructure(value) {
    let newValue = value;
    if (isArray(value)) {
        newValue = [];
        value.forEach((v) => newValue.push(recreateStructure(v)));
        return newValue;
    }
    if (isObject(value)) {
        newValue = {};
        for (let key in value) {
            newValue[key] = recreateStructure(value[key]);
        }
        return newValue;
    }
    return newValue;
}
function uid() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}


/***/ },

/***/ "./src/index.ts"
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_5349__) {

"use strict";
__nested_webpack_require_5349__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_5349__.d(__nested_webpack_exports__, {
/* harmony export */   STATE: () => (/* binding */ STATE),
/* harmony export */   createPendingChanges: () => (/* binding */ createPendingChanges),
/* harmony export */   createStore: () => (/* binding */ createStore),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   getState: () => (/* binding */ getState),
/* harmony export */   getValues: () => (/* binding */ getValues),
/* harmony export */   joinStateChanges: () => (/* binding */ joinStateChanges),
/* harmony export */   resetState: () => (/* binding */ resetState),
/* harmony export */   setState: () => (/* binding */ setState),
/* harmony export */   setupValue: () => (/* binding */ setupValue)
/* harmony export */ });
/* harmony import */ var _types_d__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_5349__(/*! ./types.d */ "./src/types.d.ts");
/* harmony import */ var _types_d__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__nested_webpack_require_5349__.n(_types_d__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _storage__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_5349__(/*! ./storage */ "./src/storage.ts");
/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_2__ = __nested_webpack_require_5349__(/*! ./helpers */ "./src/helpers.ts");
/* harmony import */ var _actions__WEBPACK_IMPORTED_MODULE_3__ = __nested_webpack_require_5349__(/*! ./actions */ "./src/actions.ts");
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_4__ = __nested_webpack_require_5349__(/*! ./constants */ "./src/constants.ts");
/* harmony import */ var _listeners__WEBPACK_IMPORTED_MODULE_5__ = __nested_webpack_require_5349__(/*! ./listeners */ "./src/listeners.ts");






const STATE = {};
const STATE_CHANGED_PIECES = {};
const STATE_PENDING_CHANGES = {};
const STORAGE = {};
setStorageUtils(_storage__WEBPACK_IMPORTED_MODULE_1__["default"]);
async function addState(namespace, initialState, isPersistent) {
    const storageType = STORAGE.GET_TYPE(isPersistent);
    const defaultValues = Object.assign({}, initialState);
    const values = (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.map)(initialState, (k, v) => [namespace(k), v]);
    if (STORAGE.IS_AVAILABE(storageType)) {
        await STORAGE.UPDATE_STATE(values, storageType);
    }
    for (const key in initialState) {
        const fullKey = namespace(key);
        STATE[fullKey] = setupValue(key, namespace, values[fullKey], defaultValues[key], storageType);
    }
    return createStore(namespace());
}
function setupValue(key, namespace, value, defaultValue, storageType) {
    const fullKey = namespace(key);
    const isComputedValue = (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isFunction)(value);
    const dependencies = isComputedValue
        ? (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.getParamNames)(value)
        : [];
    dependencies.forEach((dependency) => {
        const fullDependencyKey = namespace(dependency);
        if (!STATE[fullDependencyKey]) {
            STATE[fullDependencyKey] = {
                dependants: [],
                dependencies: [],
                namespace,
                storageType,
            };
        }
        STATE[fullDependencyKey].dependants?.push(fullKey);
    });
    return {
        key,
        fullKey,
        value: isComputedValue
            ? value.apply(null, getArguments(dependencies, namespace))
            : value,
        computeFn: isComputedValue && value,
        dependencies,
        dependants: [],
        listeners: [],
        defaultValue,
        storageType,
        namespace,
    };
}
function getNamespaceState(namespace) {
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.filter)(STATE, (k, { key }) => k === namespace(key));
}
function getValues(namespace) {
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.map)(getNamespaceState(namespace), (k, { key, value }) => [
        key,
        value,
    ]);
}
function getArguments(dependencies, namespace) {
    const values = getValues(namespace);
    return dependencies.map((name) => values[name]);
}
async function joinStateChanges(changesPiece) {
    for (const [updateId, { storageTypes, readyStorageTypes, changes },] of Object.entries(STATE_CHANGED_PIECES)) {
        if (changesPiece[updateId]) {
            const storageType = changesPiece[updateId].newValue;
            readyStorageTypes[storageType] = true;
            delete changesPiece[updateId];
            Object.assign(changes, changesPiece);
            if (STORAGE.IS_AVAILABE(storageType)) {
                STORAGE.REMOVE_KEY(storageType, updateId);
            }
            for (const key in storageTypes) {
                if (!readyStorageTypes[key]) {
                    return;
                }
            }
            delete STATE_CHANGED_PIECES[updateId];
            await onStateChange(changes);
        }
    }
}
async function onStateChange(changes) {
    const realChanges = {};
    for (const key in changes) {
        const prevValue = STATE[key].value;
        const newValue = changes[key].newValue;
        if (prevValue !== newValue) {
            realChanges[key] = { newValue, prevValue };
            STATE[key].value = newValue;
        }
        else {
            realChanges[key] = { isSame: true };
        }
        updateDependencies(key, changes, realChanges);
    }
    await (0,_listeners__WEBPACK_IMPORTED_MODULE_5__.runStateChangeListeners)((0,_helpers__WEBPACK_IMPORTED_MODULE_2__.filter)(realChanges, (k, v) => !v.isSame));
}
function updateDependencies(key, changes, realChanges) {
    STATE[key].dependants?.forEach((name) => {
        const { dependencies, namespace } = STATE[name];
        if (!isEveryDependencyReady(dependencies, namespace, Object.keys(changes), Object.keys(realChanges)) ||
            realChanges[name]) {
            return;
        }
        const prevValue = STATE[name].value;
        const newValue = STATE[name].computeFn?.apply(null, getArguments(dependencies, namespace));
        if (prevValue !== newValue) {
            realChanges[name] = { newValue, prevValue };
            STATE[name].value = newValue;
            updateDependencies(name, changes, realChanges);
        }
    });
}
function isEveryDependencyReady(dependencies, namespace, changesKeys, realChangesKeys) {
    return dependencies.every((name) => {
        const fullKey = namespace(name);
        return ((changesKeys.includes(fullKey) && realChangesKeys.includes(fullKey)) ||
            !changesKeys.includes(fullKey));
    });
}
function getState(namespace, arg) {
    if ((0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isString)(arg)) {
        return createStore(arg);
    }
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.recreateStructure)(getValues(namespace));
}
async function setState(namespace, changes) {
    const storageChanges = {};
    const updateId = (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.uid)();
    const storageTypes = {};
    (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.forEach)(changes, (k, v) => {
        const fullKey = namespace(k);
        const { storageType, computeFn, isAction } = STATE[fullKey];
        if (computeFn || isAction) {
            return;
        }
        if (!storageChanges[storageType]) {
            storageChanges[storageType] = {};
        }
        storageTypes[storageType] = true;
        storageChanges[storageType][fullKey] = v;
    });
    STATE_CHANGED_PIECES[updateId] = {
        storageTypes,
        readyStorageTypes: {},
        changes: {},
    };
    for (let [storageType, changes] of Object.entries(storageChanges)) {
        await setValues(storageType, { ...changes, [updateId]: storageType });
    }
    return createStore(namespace());
}
async function setValues(storageType, changes) {
    if (STORAGE.IS_AVAILABE(storageType)) {
        const isAutoUpdate = await STORAGE.SET_VALUES(storageType, changes);
        if (isAutoUpdate) {
            return;
        }
    }
    joinStateChanges((0,_helpers__WEBPACK_IMPORTED_MODULE_2__.map)(changes, (k, newValue) => [k, { newValue }]));
}
async function resetState(namespace, keys) {
    return setState(namespace, getDefaultValues(namespace, keys));
}
function getDefaultValues(namespace, keys) {
    const namespaceState = getNamespaceState(namespace);
    return (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.map)(keys
        ? (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.filter)(namespaceState, (k, { key }) => keys.includes(key))
        : namespaceState, (k, { key, defaultValue }) => [key, defaultValue]);
}
function createPendingChanges(namespace) {
    const flush = () => {
        const changes = STATE_PENDING_CHANGES[namespace()];
        STATE_PENDING_CHANGES[namespace()] = {};
        return changes;
    };
    return {
        add: (changes) => Object.assign(STATE_PENDING_CHANGES[namespace()], changes),
        reset: (keys) => Object.assign(STATE_PENDING_CHANGES[namespace()], getDefaultValues(namespace, keys)),
        get: () => STATE_PENDING_CHANGES[namespace()],
        flush,
        commit: () => setState(namespace, flush()),
    };
}
function main(namespace) {
    if (!arguments[1] || (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isString)(arguments[1])) {
        return getState.apply(null, arguments);
    }
    if ((0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isArray)(arguments[1]) ||
        (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isFunction)(arguments[1]) ||
        (0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isAsyncFunction)(arguments[1])) {
        return _listeners__WEBPACK_IMPORTED_MODULE_5__.addStateListener.apply(null, arguments);
    }
    if ((0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isObject)(arguments[1])) {
        return setState.apply(null, arguments);
    }
}
function setStorageUtils(storageUtils) {
    Object.assign(STORAGE, storageUtils);
}
function addNamespace(namespace, str) {
    return `${namespace}${((0,_helpers__WEBPACK_IMPORTED_MODULE_2__.isString)(str) && _constants__WEBPACK_IMPORTED_MODULE_4__.NAMESPACE_DELIMITER) || ""}${str || ""}`;
}
function createStore(_namespace) {
    const namespace = ((key) => addNamespace(_namespace, key));
    if (!STATE_PENDING_CHANGES[namespace()]) {
        STATE_PENDING_CHANGES[namespace()] = {};
    }
    if (!_listeners__WEBPACK_IMPORTED_MODULE_5__.LISTENERS[namespace()]) {
        _listeners__WEBPACK_IMPORTED_MODULE_5__.LISTENERS[namespace()] = [];
    }
    return Object.assign(main.bind(null, namespace), {
        add: (state) => addState(namespace, state, false),
        addPersistent: (state) => addState(namespace, state, true),
        get: (newNamespace) => getState(namespace, newNamespace),
        set: (changes) => setState(namespace, changes),
        reset: (keys) => resetState(namespace, keys),
        changes: createPendingChanges(namespace),
        onChange: (keys, cb) => (0,_listeners__WEBPACK_IMPORTED_MODULE_5__.addStateListener)(namespace, keys, cb),
        removeListener: (keys, cb) => (0,_listeners__WEBPACK_IMPORTED_MODULE_5__.removeStateListener)(namespace, keys, cb),
        actions: (actions) => (0,_actions__WEBPACK_IMPORTED_MODULE_3__.addStateActions)(namespace, actions),
        setStorageUtils,
        joinStateChanges,
        namespace,
    });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createStore(""));


/***/ },

/***/ "./src/listeners.ts"
/*!**************************!*\
  !*** ./src/listeners.ts ***!
  \**************************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_16870__) {

"use strict";
__nested_webpack_require_16870__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_16870__.d(__nested_webpack_exports__, {
/* harmony export */   LISTENERS: () => (/* binding */ LISTENERS),
/* harmony export */   addStateListener: () => (/* binding */ addStateListener),
/* harmony export */   removeStateListener: () => (/* binding */ removeStateListener),
/* harmony export */   runStateChangeListeners: () => (/* binding */ runStateChangeListeners)
/* harmony export */ });
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_16870__(/*! ./types */ "./src/types.d.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__nested_webpack_require_16870__.n(_types__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_16870__(/*! . */ "./src/index.ts");
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_2__ = __nested_webpack_require_16870__(/*! ./constants */ "./src/constants.ts");
/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_3__ = __nested_webpack_require_16870__(/*! ./helpers */ "./src/helpers.ts");




const LISTENERS = {};
async function runStateChangeListeners(realChanges) {
    if (Object.keys(realChanges).length) {
        const { namespace } = ___WEBPACK_IMPORTED_MODULE_1__.STATE[Object.keys(realChanges)[0]];
        for (const [changeKey] of Object.entries(realChanges)) {
            const { listeners, key } = ___WEBPACK_IMPORTED_MODULE_1__.STATE[changeKey];
            for (const cb of listeners) {
                const fn = cb.bind(null, [key], (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace()));
                if ((0,_helpers__WEBPACK_IMPORTED_MODULE_3__.isAsyncFunction)(cb)) {
                    await fn();
                }
                else {
                    fn();
                }
            }
        }
        const namespaceLength = `${namespace()}${_constants__WEBPACK_IMPORTED_MODULE_2__.NAMESPACE_DELIMITER}`.length;
        const readableKeys = (0,_helpers__WEBPACK_IMPORTED_MODULE_3__.map)(realChanges, (k) => k.slice(namespaceLength));
        for (const cb of LISTENERS[namespace()]) {
            const fn = cb.bind(null, readableKeys, (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace()));
            if ((0,_helpers__WEBPACK_IMPORTED_MODULE_3__.isAsyncFunction)(cb)) {
                await fn();
            }
            else {
                fn();
            }
        }
    }
}
function addStateListener(namespace, observables, cb) {
    if ((0,_helpers__WEBPACK_IMPORTED_MODULE_3__.isFunction)(observables) || (0,_helpers__WEBPACK_IMPORTED_MODULE_3__.isAsyncFunction)(observables)) {
        LISTENERS[namespace()].push(observables);
        return (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace());
    }
    observables.forEach((key) => ___WEBPACK_IMPORTED_MODULE_1__.STATE[namespace(key)].listeners?.push(cb));
    return (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace());
}
function removeStateListener(namespace, observables, removeCb) {
    if ((0,_helpers__WEBPACK_IMPORTED_MODULE_3__.isFunction)(observables) || (0,_helpers__WEBPACK_IMPORTED_MODULE_3__.isAsyncFunction)(observables)) {
        const removeIdx = LISTENERS[namespace()].findIndex((cb) => cb === observables);
        LISTENERS[namespace()].splice(removeIdx, 1);
        return (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace());
    }
    observables.forEach((key) => {
        const listeners = ___WEBPACK_IMPORTED_MODULE_1__.STATE[namespace(key)].listeners;
        const removeIdx = listeners?.findIndex((cb) => cb === removeCb);
        listeners?.splice(removeIdx, 1);
    });
    return (0,___WEBPACK_IMPORTED_MODULE_1__.createStore)(namespace());
}


/***/ },

/***/ "./src/storage.ts"
/*!************************!*\
  !*** ./src/storage.ts ***!
  \************************/
(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_20799__) {

"use strict";
__nested_webpack_require_20799__.r(__nested_webpack_exports__);
/* harmony export */ __nested_webpack_require_20799__.d(__nested_webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_20799__(/*! ./types */ "./src/types.d.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__nested_webpack_require_20799__.n(_types__WEBPACK_IMPORTED_MODULE_0__);

async function updateFromLocalStorage(state) {
    const stored = {};
    for (const key in state) {
        const value = localStorage.getItem(key);
        if (value !== null) {
            stored[key] = value;
        }
    }
    return Object.assign(state, stored);
}
function getStorageType(isPersistent) {
    return isPersistent ? "localStorage" : "";
}
function isStorageAvailable(storageType) {
    return !!storageType;
}
async function setStorageValue(storageType, changes) {
    for (let [k, v] of Object.entries(changes)) {
        localStorage.setItem(k, v);
    }
    return false;
}
function removeStorageKey(type, key) {
    if (type) {
        localStorage.removeItem(key);
    }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
    GET_TYPE: getStorageType,
    IS_AVAILABE: isStorageAvailable,
    UPDATE_STATE: updateFromLocalStorage,
    SET_VALUES: setStorageValue,
    REMOVE_KEY: removeStorageKey,
});


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __nested_webpack_require_22484__(moduleId) {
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
/******/ 		__webpack_modules__[moduleId](module, module.exports, __nested_webpack_require_22484__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__nested_webpack_require_22484__.n = (module) => {
/******/ 			const getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__nested_webpack_require_22484__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__nested_webpack_require_22484__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__nested_webpack_require_22484__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__nested_webpack_require_22484__.o(definition, key) && !__nested_webpack_require_22484__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__nested_webpack_require_22484__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__nested_webpack_require_22484__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	let __nested_webpack_exports__ = __nested_webpack_require_22484__("./src/index.ts");
/******/ 	__nested_webpack_exports__ = __nested_webpack_exports__["default"];
/******/ 	
/******/ 	return __nested_webpack_exports__;
/******/ })()
;
});

/***/ },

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
    let extensionTab;
    try {
        extensionTab = await browser.tabs.getCurrent();
    }
    catch (e) { }
    if (isBackgroundScript() && extensionTab && message.tabId !== extensionTab?.id) {
        return;
    }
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
            message.tabId = tab.id;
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
async function getCurrentTab() {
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

/***/ "../webextension-messages/dist/webextension-messages.min.js"
/*!******************************************************************!*\
  !*** ../webextension-messages/dist/webextension-messages.min.js ***!
  \******************************************************************/
(module) {

/*! For license information please see webextension-messages.min.js.LICENSE.txt */
!function(e,r){ true?module.exports=r():0}(this,()=>(()=>{var e={"./node_modules/webextension-polyfill/dist/browser-polyfill.min.js"(e,r){var s,n,t;"undefined"==typeof globalThis?"undefined"==typeof self||self:globalThis,n=[e],void 0===(t="function"==typeof(s=function(e){"use strict";if(!(globalThis.chrome&&globalThis.chrome.runtime&&globalThis.chrome.runtime.id))throw new Error("This script should only be loaded in a browser extension.");globalThis.browser&&globalThis.browser.runtime&&globalThis.browser.runtime.id?e.exports=globalThis.browser:e.exports=(e=>{const r={alarms:{clear:{minArgs:0,maxArgs:1},clearAll:{minArgs:0,maxArgs:0},get:{minArgs:0,maxArgs:1},getAll:{minArgs:0,maxArgs:0}},bookmarks:{create:{minArgs:1,maxArgs:1},get:{minArgs:1,maxArgs:1},getChildren:{minArgs:1,maxArgs:1},getRecent:{minArgs:1,maxArgs:1},getSubTree:{minArgs:1,maxArgs:1},getTree:{minArgs:0,maxArgs:0},move:{minArgs:2,maxArgs:2},remove:{minArgs:1,maxArgs:1},removeTree:{minArgs:1,maxArgs:1},search:{minArgs:1,maxArgs:1},update:{minArgs:2,maxArgs:2}},browserAction:{disable:{minArgs:0,maxArgs:1,fallbackToNoCallback:!0},enable:{minArgs:0,maxArgs:1,fallbackToNoCallback:!0},getBadgeBackgroundColor:{minArgs:1,maxArgs:1},getBadgeText:{minArgs:1,maxArgs:1},getPopup:{minArgs:1,maxArgs:1},getTitle:{minArgs:1,maxArgs:1},openPopup:{minArgs:0,maxArgs:0},setBadgeBackgroundColor:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},setBadgeText:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},setIcon:{minArgs:1,maxArgs:1},setPopup:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},setTitle:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0}},browsingData:{remove:{minArgs:2,maxArgs:2},removeCache:{minArgs:1,maxArgs:1},removeCookies:{minArgs:1,maxArgs:1},removeDownloads:{minArgs:1,maxArgs:1},removeFormData:{minArgs:1,maxArgs:1},removeHistory:{minArgs:1,maxArgs:1},removeLocalStorage:{minArgs:1,maxArgs:1},removePasswords:{minArgs:1,maxArgs:1},removePluginData:{minArgs:1,maxArgs:1},settings:{minArgs:0,maxArgs:0}},commands:{getAll:{minArgs:0,maxArgs:0}},contextMenus:{remove:{minArgs:1,maxArgs:1},removeAll:{minArgs:0,maxArgs:0},update:{minArgs:2,maxArgs:2}},cookies:{get:{minArgs:1,maxArgs:1},getAll:{minArgs:1,maxArgs:1},getAllCookieStores:{minArgs:0,maxArgs:0},remove:{minArgs:1,maxArgs:1},set:{minArgs:1,maxArgs:1}},devtools:{inspectedWindow:{eval:{minArgs:1,maxArgs:2,singleCallbackArg:!1}},panels:{create:{minArgs:3,maxArgs:3,singleCallbackArg:!0},elements:{createSidebarPane:{minArgs:1,maxArgs:1}}}},downloads:{cancel:{minArgs:1,maxArgs:1},download:{minArgs:1,maxArgs:1},erase:{minArgs:1,maxArgs:1},getFileIcon:{minArgs:1,maxArgs:2},open:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},pause:{minArgs:1,maxArgs:1},removeFile:{minArgs:1,maxArgs:1},resume:{minArgs:1,maxArgs:1},search:{minArgs:1,maxArgs:1},show:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0}},extension:{isAllowedFileSchemeAccess:{minArgs:0,maxArgs:0},isAllowedIncognitoAccess:{minArgs:0,maxArgs:0}},history:{addUrl:{minArgs:1,maxArgs:1},deleteAll:{minArgs:0,maxArgs:0},deleteRange:{minArgs:1,maxArgs:1},deleteUrl:{minArgs:1,maxArgs:1},getVisits:{minArgs:1,maxArgs:1},search:{minArgs:1,maxArgs:1}},i18n:{detectLanguage:{minArgs:1,maxArgs:1},getAcceptLanguages:{minArgs:0,maxArgs:0}},identity:{launchWebAuthFlow:{minArgs:1,maxArgs:1}},idle:{queryState:{minArgs:1,maxArgs:1}},management:{get:{minArgs:1,maxArgs:1},getAll:{minArgs:0,maxArgs:0},getSelf:{minArgs:0,maxArgs:0},setEnabled:{minArgs:2,maxArgs:2},uninstallSelf:{minArgs:0,maxArgs:1}},notifications:{clear:{minArgs:1,maxArgs:1},create:{minArgs:1,maxArgs:2},getAll:{minArgs:0,maxArgs:0},getPermissionLevel:{minArgs:0,maxArgs:0},update:{minArgs:2,maxArgs:2}},pageAction:{getPopup:{minArgs:1,maxArgs:1},getTitle:{minArgs:1,maxArgs:1},hide:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},setIcon:{minArgs:1,maxArgs:1},setPopup:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},setTitle:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},show:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0}},permissions:{contains:{minArgs:1,maxArgs:1},getAll:{minArgs:0,maxArgs:0},remove:{minArgs:1,maxArgs:1},request:{minArgs:1,maxArgs:1}},runtime:{getBackgroundPage:{minArgs:0,maxArgs:0},getPlatformInfo:{minArgs:0,maxArgs:0},openOptionsPage:{minArgs:0,maxArgs:0},requestUpdateCheck:{minArgs:0,maxArgs:0},sendMessage:{minArgs:1,maxArgs:3},sendNativeMessage:{minArgs:2,maxArgs:2},setUninstallURL:{minArgs:1,maxArgs:1}},sessions:{getDevices:{minArgs:0,maxArgs:1},getRecentlyClosed:{minArgs:0,maxArgs:1},restore:{minArgs:0,maxArgs:1}},storage:{local:{clear:{minArgs:0,maxArgs:0},get:{minArgs:0,maxArgs:1},getBytesInUse:{minArgs:0,maxArgs:1},remove:{minArgs:1,maxArgs:1},set:{minArgs:1,maxArgs:1}},managed:{get:{minArgs:0,maxArgs:1},getBytesInUse:{minArgs:0,maxArgs:1}},sync:{clear:{minArgs:0,maxArgs:0},get:{minArgs:0,maxArgs:1},getBytesInUse:{minArgs:0,maxArgs:1},remove:{minArgs:1,maxArgs:1},set:{minArgs:1,maxArgs:1}}},tabs:{captureVisibleTab:{minArgs:0,maxArgs:2},create:{minArgs:1,maxArgs:1},detectLanguage:{minArgs:0,maxArgs:1},discard:{minArgs:0,maxArgs:1},duplicate:{minArgs:1,maxArgs:1},executeScript:{minArgs:1,maxArgs:2},get:{minArgs:1,maxArgs:1},getCurrent:{minArgs:0,maxArgs:0},getZoom:{minArgs:0,maxArgs:1},getZoomSettings:{minArgs:0,maxArgs:1},goBack:{minArgs:0,maxArgs:1},goForward:{minArgs:0,maxArgs:1},highlight:{minArgs:1,maxArgs:1},insertCSS:{minArgs:1,maxArgs:2},move:{minArgs:2,maxArgs:2},query:{minArgs:1,maxArgs:1},reload:{minArgs:0,maxArgs:2},remove:{minArgs:1,maxArgs:1},removeCSS:{minArgs:1,maxArgs:2},sendMessage:{minArgs:2,maxArgs:3},setZoom:{minArgs:1,maxArgs:2},setZoomSettings:{minArgs:1,maxArgs:2},update:{minArgs:1,maxArgs:2}},topSites:{get:{minArgs:0,maxArgs:0}},webNavigation:{getAllFrames:{minArgs:1,maxArgs:1},getFrame:{minArgs:1,maxArgs:1}},webRequest:{handlerBehaviorChanged:{minArgs:0,maxArgs:0}},windows:{create:{minArgs:0,maxArgs:1},get:{minArgs:1,maxArgs:2},getAll:{minArgs:0,maxArgs:1},getCurrent:{minArgs:0,maxArgs:1},getLastFocused:{minArgs:0,maxArgs:1},remove:{minArgs:1,maxArgs:1},update:{minArgs:2,maxArgs:2}}};if(0===Object.keys(r).length)throw new Error("api-metadata.json has not been included in browser-polyfill");class s extends WeakMap{constructor(e,r=void 0){super(r),this.createItem=e}get(e){return this.has(e)||this.set(e,this.createItem(e)),super.get(e)}}const n=e=>e&&"object"==typeof e&&"function"==typeof e.then,t=(r,s)=>(...n)=>{e.runtime.lastError?r.reject(new Error(e.runtime.lastError.message)):s.singleCallbackArg||1>=n.length&&!1!==s.singleCallbackArg?r.resolve(n[0]):r.resolve(n)},a=e=>1==e?"argument":"arguments",g=(e,r)=>function(s,...n){if(n.length<r.minArgs)throw new Error(`Expected at least ${r.minArgs} ${a(r.minArgs)} for ${e}(), got ${n.length}`);if(n.length>r.maxArgs)throw new Error(`Expected at most ${r.maxArgs} ${a(r.maxArgs)} for ${e}(), got ${n.length}`);return new Promise((a,g)=>{if(r.fallbackToNoCallback)try{s[e](...n,t({resolve:a,reject:g},r))}catch(t){console.warn(`${e} API method doesn't seem to support the callback parameter, falling back to call it without a callback: `,t),s[e](...n),r.fallbackToNoCallback=!1,r.noCallback=!0,a()}else r.noCallback?(s[e](...n),a()):s[e](...n,t({resolve:a,reject:g},r))})},m=(e,r,s)=>new Proxy(r,{apply:(r,n,t)=>s.call(n,e,...t)});let o=Function.call.bind(Object.prototype.hasOwnProperty);const i=(e,r={},s={})=>{let n=Object.create(null),t=Object.create(e);return new Proxy(t,{has:(r,s)=>s in e||s in n,get(t,a){if(a in n)return n[a];if(!(a in e))return;let A=e[a];if("function"==typeof A)if("function"==typeof r[a])A=m(e,e[a],r[a]);else if(o(s,a)){let r=g(a,s[a]);A=m(e,e[a],r)}else A=A.bind(e);else if("object"==typeof A&&null!==A&&(o(r,a)||o(s,a)))A=i(A,r[a],s[a]);else{if(!o(s,"*"))return Object.defineProperty(n,a,{configurable:!0,enumerable:!0,get:()=>e[a],set(r){e[a]=r}}),A;A=i(A,r[a],s["*"])}return n[a]=A,A},set:(r,s,t)=>(s in n?n[s]=t:e[s]=t,!0),defineProperty:(e,r,s)=>Reflect.defineProperty(n,r,s),deleteProperty:(e,r)=>Reflect.deleteProperty(n,r)})},A=e=>({addListener(r,s,...n){r.addListener(e.get(s),...n)},hasListener:(r,s)=>r.hasListener(e.get(s)),removeListener(r,s){r.removeListener(e.get(s))}}),l=new s(e=>"function"==typeof e?function(r){const s=i(r,{},{getContent:{minArgs:0,maxArgs:0}});e(s)}:e),c=new s(e=>"function"==typeof e?function(r,s,t){let a,g,m=!1,o=new Promise(e=>{a=function(r){m=!0,e(r)}});try{g=e(r,s,a)}catch(e){g=Promise.reject(e)}const i=!0!==g&&n(g);if(!0!==g&&!i&&!m)return!1;const A=e=>{e.then(e=>{t(e)},e=>{let r;r=e&&(e instanceof Error||"string"==typeof e.message)?e.message:"An unexpected error occurred",t({__mozWebExtensionPolyfillReject__:!0,message:r})}).catch(e=>{console.error("Failed to send onMessage rejected reply",e)})};return A(i?g:o),!0}:e),x=({reject:r,resolve:s},n)=>{e.runtime.lastError?"The message port closed before a response was received."===e.runtime.lastError.message?s():r(new Error(e.runtime.lastError.message)):n&&n.__mozWebExtensionPolyfillReject__?r(new Error(n.message)):s(n)},d=(e,r,s,...n)=>{if(n.length<r.minArgs)throw new Error(`Expected at least ${r.minArgs} ${a(r.minArgs)} for ${e}(), got ${n.length}`);if(n.length>r.maxArgs)throw new Error(`Expected at most ${r.maxArgs} ${a(r.maxArgs)} for ${e}(), got ${n.length}`);return new Promise((e,r)=>{const t=x.bind(null,{resolve:e,reject:r});n.push(t),s.sendMessage(...n)})},u={devtools:{network:{onRequestFinished:A(l)}},runtime:{onMessage:A(c),onMessageExternal:A(c),sendMessage:d.bind(null,"sendMessage",{minArgs:1,maxArgs:3})},tabs:{sendMessage:d.bind(null,"sendMessage",{minArgs:2,maxArgs:3})}},f={clear:{minArgs:1,maxArgs:1},get:{minArgs:1,maxArgs:1},set:{minArgs:1,maxArgs:1}};return r.privacy={network:{"*":f},services:{"*":f},websites:{"*":f}},i(e,u,r)})(chrome)})?s.apply(r,n):s)||(e.exports=t)}};const r={};function s(n){const t=r[n];if(void 0!==t)return t.exports;const a=r[n]={exports:{}};if(!(n in e)){delete r[n];const e=new Error("Cannot find module '"+n+"'");throw e.code="MODULE_NOT_FOUND",e}return e[n].call(a.exports,a,a.exports,s),a.exports}s.d=(e,r)=>{if(Array.isArray(r))for(var n=0;n<r.length;){var t=r[n++],a=r[n++];s.o(e,t)?0===a&&n++:0===a?Object.defineProperty(e,t,{enumerable:!0,value:r[n++]}):Object.defineProperty(e,t,{enumerable:!0,get:a})}else for(var t in r)s.o(r,t)&&!s.o(e,t)&&Object.defineProperty(e,t,{enumerable:!0,get:r[t]})},s.o=(e,r)=>Object.prototype.hasOwnProperty.call(e,r),s.r=e=>{Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})};let n={};return(()=>{"use strict";s.r(n),s.d(n,{default:()=>f});const e=s("./node_modules/webextension-polyfill/dist/browser-polyfill.min.js"),r="WEBEXTENSION_MESSAGES_STOP_COMMUNICATION",t="WEBEXTENSION_MESSAGES_RESUME_COMMUNICATION",a=()=>Promise.resolve(),g={},m={};function o(e,r,s,n,t){return("[object Function]"===d(n)||u(n))&&(e[r]=n),function(e,r,s,n){if(!A(s))return Promise.resolve();const{resultId:t,promise:a}=function(){const e=l();return{promise:new Promise(r=>g[e]=r),resultId:e}}();return i(e,r,t,n),a}(r,n,s,t)}async function i(r,s,n,t,a){const g={action:r,payload:s,resultId:n,tabId:t,isAnswer:a};if("chrome-extension:"===window.location.protocol||"moz-extension:"===window.location.protocol){const[r]=await e.tabs.query({active:!0,currentWindow:!0});!function(e){return window.location.href===e?.url}(r)?e.tabs.sendMessage(t||r.id,g):e.runtime.sendMessage(g)}else e.runtime.sendMessage(g)}function A(r){return e.runtime.onMessage.hasListener(m[r])}function l(){return`${Date.now()}-${Math.random()}`}function c(s,n){e.runtime.onMessage.removeListener(m[s]),n&&i(r,s)}function x(r,s){A(r)||e.runtime.onMessage.addListener(m[r]),s&&i(t,r)}function d(e){return Object.prototype.toString.call(e)}function u(e){return"[object AsyncFunction]"===d(e)}e.runtime.onMessage.addListener(e=>{e.action===r&&c(e.payload),e.action===t&&x(e.payload)});const f=function(r,s=l()){const[n,t]="[object Array]"===d(r)?[r,s]:[[r],r],A=Object.fromEntries(n.map(e=>[e,a])),f=Object.fromEntries(n.map(e=>[e,(r,s)=>o(A,e,t,r,s)]));m[t]=e=>async function(e,r={}){if(g[e.resultId])return g[e.resultId](e.payload),void delete g[e.resultId];if(e.isAnswer)return;if(r[e.action]){const s=r[e.action].bind(null,e.payload),n=u(s)?await s():s();e.resultId&&i(e.action,n,e.resultId,e.tabId,!0)}}(e,A),e.runtime.onMessage.addListener(m[t]);const b={stop:e=>c(t,e),resume:e=>x(t,e)};return Object.assign(o.bind(null,A,Object.keys(f)[0],t),{...b,$:b,...f})}})(),n=n.default,n})());

/***/ },

/***/ "./src/page/ui/components/Popup/styles.css"
/*!*************************************************!*\
  !*** ./src/page/ui/components/Popup/styles.css ***!
  \*************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/noSourceMaps.js */ "./node_modules/css-loader/dist/runtime/noSourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.container {
  font-family:
    Open sans,
    sans-serif;
  color: black;
  z-index: 9999;
  top: unset !important;
  left: unset !important;
  transform: unset !important;
  bottom: 20px !important;
  right: 20px !important;
  text-align: left;
  display: flex;
  flex-direction: column;
  background: white;
  padding: 15px;
  padding-bottom: 10px;
  gap: 5px;
  border-radius: 20px;
  border: 5px solid rgb(254, 119, 9);
}

@keyframes spinnerAnimation {
  to {
    transform: rotate(1turn);
  }
}

.topbar {
  position: relative;
  display: flex;
  margin-bottom: 6px;
}

.extension-name {
  font-size: 18px;
  border-bottom: 1px solid black;
}

.log {
  padding: 0;
  margin: 0;
  margin-bottom: 10px;
  max-height: 66vh;
  overflow: auto;
}

.close {
  width: 18px;
  height: 18px;
  padding: 0px;
  border: none;
  position: absolute;
  top: -4px;
  right: 0px;
  background-color: transparent;
}

.close::before,
.close::after {
  content: "";
  display: block;
  position: absolute;
  background: black;
  cursor: pointer;
  width: 100%;
}

.close::before,
.close::after {
  background: DarkRed;
  height: 4px;
  top: 12px;
}

.close:hover::before,
.close:hover::after {
  background: OrangeRed;
}

.close::before {
  transform: rotate(45deg);
}

.close::after {
  transform: rotate(-45deg);
}

.options {
  display: flex;
  flex-direction: row;
}

.header {
  font-size: 18px;
  border-bottom: 1px solid black;
  margin: 0;
  display: inline-block;
}

.default .download-header,
.default .gallery-header {
  display: none;
}

.gallery .download-header,
.gallery .default-header,
.gallery .save-folder,
.gallery .file-naming,
.gallery .filetypes,
.gallery .filesize,
.gallery .fileposition,
.gallery .starting-number,
.gallery .original-selector,
.gallery .url-parts,
.gallery .start,
.gallery .filename-length {
  display: none;
}

.download .gallery-header,
.download .default-header,
.download .thumbnail-url-parts,
.download .original-href,
.download .find {
  display: none;
}

.as-archive {
  font-size: 16px;
}

.option {
  display: flex;
  gap: 5px;
  align-items: center;
}

.option p {
  margin-top: 4px;
  margin-bottom: 7px;
  font-size: 16px;
}

.option p:has(input:focus) {
  border-bottom-color: #0040ff;
}

.option-input {
  border-bottom: 2px solid black;
}

.option-input input {
  border: none;
  -webkit-appearance: none;
  appearance: none;
  background: transparent;
  border: none;
  padding: 0;
  margin: 0;
  font: inherit;
  color: inherit;
  width: 100px;
}

.option-input select {
  border-bottom: none;
}

.starting-number .prefix {
  font-size: 16px;
}

.fileposition input {
  width: 80px !important;
}

.filesize input {
  width: 140px !important;
}

.filetypes input {
  width: 160px !important;
}

.file-naming .option-input {
  border-bottom-width: 0;
}

.file-naming select {
  font-size: 16px;
}

.url-parts input, .thumbnail-url-parts input, .original-href input {
  width: 390px;
}

.url-parts.include {
  padding-left: 68px;
}

.thumbnail-url-parts.include {
  padding-left: 151px;
}

.original-href.include {
  padding-left: 98px;
}


.option.thumbnail-selector, :nth-child(1 of .original-href), :nth-child(1 of .thumbnail-url-parts) {
  margin-top: 15px;
}

.original-selector input,
.save-folder input,
.thumbnail-selector input {
  width: 460px;
}

.option-input input:focus {
  outline: none;
}

.options-buttons {
  display: flex;
  gap: 7px;
  margin-top: 19px;
  margin-bottom: 5px;
}

.start:hover,
.find:hover {
  color: #3cb371;
  border-color: #3cb371;
}

.cancel:hover {
  color: rgb(254, 119, 9);
  border-color: rgb(254, 119, 9);
}

.start:active,
.find:active,
.cancel:active,
.stop:active,
.close:active {
  transform: scale(1.02);
}

.options-buttons button,
.stop {
  display: inline-block;
  text-align: center;
  background: none;
  font-size: 18px;
  min-width: 68px;
  box-sizing: border-box;
  padding: 5px 8px;
  vertical-align: bottom;
  width: 90px;
  align-self: end;
  background-color: white;
  border: 2px solid black;
  cursor: pointer;
  position: relative;
  top: -2px;
}

.stop:hover {
  border-color: #dc0000;
  color: #dc0000;
}

.progress-container {
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-top: 10px;
  margin-right: 3px;
  gap: 15px;
}

.progress-container p {
  margin: 0;
}

.progress-spinner {
  margin-top: 5px;
  width: 20px;
  padding: 8px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: rgb(254, 119, 9);
  --_m: conic-gradient(#0000 10%, #000), linear-gradient(#000 0 0) content-box;
  -webkit-mask: var(--_m);
  mask: var(--_m);
  -webkit-mask-composite: source-out;
  mask-composite: subtract;
  animation: spinnerAnimation 1.5s infinite linear;
}
`, ""]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

"use strict";


/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

"use strict";


module.exports = function (i) {
  return i[1];
};

/***/ },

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
    isPreparingDownload: false,
    isPreparingGallery: false,
    asArchive: true,
    startingNumber: "",
    suffix: true,
    prefix: false,
    positionFrom: "",
    positionTo: "",
    typesExclude: "",
    typesInclude: "",
    originalHrefInclude: "",
    originalHrefExclude: "",
    thumbnailUrlsInclude: "",
    thumbnailUrlsExclude: "",
    urlsExclude: "",
    urlsInclude: "",
    sizeMin: "",
    sizeMax: "",
    thumbnailSelector: "",
    originalSelector: "",
    fileNaming: "Title",
    saveFolder: "",
    filenameLength: MAX_FILE_NAME,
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
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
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
/* harmony export */   isIncluded: () => (/* binding */ isIncluded),
/* harmony export */   isMediaResource: () => (/* binding */ isMediaResource),
/* harmony export */   isValidUrl: () => (/* binding */ isValidUrl),
/* harmony export */   isVideo: () => (/* binding */ isVideo),
/* harmony export */   normalizeDownloadOptions: () => (/* binding */ normalizeDownloadOptions),
/* harmony export */   padZero: () => (/* binding */ padZero),
/* harmony export */   removeForbiddenCharacters: () => (/* binding */ removeForbiddenCharacters)
/* harmony export */ });
/* harmony import */ var _state__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./state */ "./src/common/state.ts");
/* harmony import */ var _consts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./consts */ "./src/common/consts.ts");
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_state__WEBPACK_IMPORTED_MODULE_0__]);
var __webpack_async_dependencies_result__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
_state__WEBPACK_IMPORTED_MODULE_0__ = __webpack_async_dependencies_result__[0];



const DOWNLOAD_SETTINGS_NORMALIZE_FN = {
    startingNumber: downloadOptionToNumber,
    positionFrom: downloadOptionToNumber,
    positionTo: downloadOptionToMaxNumber,
    sizeMin: downloadOptionToNumber,
    sizeMax: downloadOptionToMaxNumber,
    typesInclude: downloadOptionSplit,
    typesExclude: downloadOptionSplit,
    urlsInclude: downloadOptionSplit,
    urlsExclude: downloadOptionSplit,
    thumbnailUrlsExclude: downloadOptionSplit,
    thumbnailUrlsInclude: downloadOptionSplit,
    originalHrefExclude: downloadOptionSplit,
    originalHrefInclude: downloadOptionSplit,
    filenameLength: downloadOptionToNumber,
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
function getFileName(pictureData, options) {
    const defaultRules = _state__WEBPACK_IMPORTED_MODULE_0__["default"].get();
    const { thumbnail, original, orderedNumber, downloadUrl } = pictureData;
    const pageRules = (0,_state__WEBPACK_IMPORTED_MODULE_0__.getPageRules)(thumbnail.href);
    const { suffix, prefix, filenameLength } = options || {};
    const fileNaming = options?.fileNaming || pageRules.fileNaming || defaultRules.fileNaming;
    const longName = fileNaming === "URL"
        ? thumbnail.href
        : fileNaming === "Original"
            ? extractOriginalFileName(original.url || original.href)
            : thumbnail.title;
    const prefixText = fileNaming !== "Original" ? (prefix ? `${orderedNumber}. ` : "") : "";
    const nameEnding = fileNaming !== "Original" ? (suffix ? ` (${orderedNumber})` : "") : "";
    const name = removeForbiddenCharacters(longName).substring(0, filenameLength || _consts__WEBPACK_IMPORTED_MODULE_1__.MAX_FILE_NAME);
    const folderPath = `${defaultRules.saveFolder ? defaultRules.saveFolder + "/" : ""}${options?.saveFolder || pageRules.saveFolder}/`.replace(/\/+/g, "/");
    const fileExtension = extractExtension(downloadUrl);
    const filename = `${prefixText}${name}${nameEnding}.${fileExtension}`;
    return { name, filename, folderPath };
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
    return { ...options, ...newOptions };
}
function formatTime(timestamp) {
    const date = new Date(timestamp);
    return `${padZero(date.getHours())}:${padZero(date.getMinutes())}:${padZero(date.getSeconds())}`;
}
function padZero(num) {
    return num < 10 ? `0${num}` : num;
}
function isIncluded(str, strings) {
    return strings.length && strings.some((s) => str.indexOf(s) > -1);
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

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

/***/ "./src/common/messages/index.ts"
/*!**************************************!*\
  !*** ./src/common/messages/index.ts ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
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
    "gatherAllThumbnails",
]));


/***/ },

/***/ "./src/common/messages/popup.ts"
/*!**************************************!*\
  !*** ./src/common/messages/popup.ts ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MessagePopup: () => (/* binding */ MessagePopup)
/* harmony export */ });
/* harmony import */ var webextension_messages_min__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! webextension-messages/min */ "../webextension-messages/dist/webextension-messages.min.js");
/* harmony import */ var webextension_messages_min__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(webextension_messages_min__WEBPACK_IMPORTED_MODULE_0__);

const MessagePopup = webextension_messages_min__WEBPACK_IMPORTED_MODULE_0___default()([
    "update",
    "showDownload",
    "stopDownloading",
    "openSettings",
    "openDownload",
    "openGalleryPage",
    "downloadAllOriginalImages",
], "MessagePopup");


/***/ },

/***/ "./src/common/state.ts"
/*!*****************************!*\
  !*** ./src/common/state.ts ***!
  \*****************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   getPageRules: () => (/* binding */ getPageRules),
/* harmony export */   isDownloadingInProgress: () => (/* binding */ isDownloadingInProgress),
/* harmony export */   isScriptUsed: () => (/* binding */ isScriptUsed),
/* harmony export */   tabState: () => (/* binding */ tabState)
/* harmony export */ });
/* harmony import */ var varstor_webextension__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! varstor/webextension */ "../varstor/dist/varstor-webextension.js");
/* harmony import */ var varstor_webextension__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(varstor_webextension__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _consts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./consts */ "./src/common/consts.ts");


await varstor_webextension__WEBPACK_IMPORTED_MODULE_0___default().add({
    active: false,
    tabs: {},
});
await varstor_webextension__WEBPACK_IMPORTED_MODULE_0___default().addPersistent({
    saveFolder: _consts__WEBPACK_IMPORTED_MODULE_1__.EXTENSION_NAME + "/",
    saveMethod: "contextmenu",
    fileNaming: "Title",
    saveFolders: ["", _consts__WEBPACK_IMPORTED_MODULE_1__.EXTENSION_NAME + "/"],
    tryOriginal: false,
    specialRules: [["", "", "", "", ""]],
});
function getPageRules(url) {
    const { specialRules, fileNaming } = varstor_webextension__WEBPACK_IMPORTED_MODULE_0___default().get();
    for (const params of specialRules) {
        if (url.startsWith(params[0])) {
            return {
                url: params[0],
                thumbnailSelector: params[1],
                originalSelector: params[2],
                fileNaming: params[3] || fileNaming,
                saveFolder: params[4],
                isFocusOnTabRequired: params[5],
            };
        }
    }
    return {};
}
function isDownloadingInProgress(id, boolean) {
    return tabState(id, "isDownloadingInProgress", boolean);
}
function tabState(id, prop, boolean) {
    const { tabs } = varstor_webextension__WEBPACK_IMPORTED_MODULE_0___default().get();
    if (!tabs[id]) {
        tabs[id] = {};
    }
    if (typeof boolean !== "undefined") {
        tabs[id][prop] = boolean;
        varstor_webextension__WEBPACK_IMPORTED_MODULE_0___default().set({ tabs });
    }
    return tabs[id][prop];
}
const isScriptUsed = tabState;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
    ...(varstor_webextension__WEBPACK_IMPORTED_MODULE_0___default()),
    isDownloadingInProgress,
    getPageRules,
    isScriptUsed: tabState,
    rootFolder: () => _consts__WEBPACK_IMPORTED_MODULE_1__.EXTENSION_NAME + "/",
});

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } }, 1);

/***/ },

/***/ "./src/page-script.ts"
/*!****************************!*\
  !*** ./src/page-script.ts ***!
  \****************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var varstor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! varstor */ "../varstor/dist/varstor.js");
/* harmony import */ var varstor__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(varstor__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _common_messages_popup__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @common/messages/popup */ "./src/common/messages/popup.ts");
/* harmony import */ var _page_ui_components_Popup_Popup__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @page/ui/components/Popup/Popup */ "./src/page/ui/components/Popup/Popup.js");
/* harmony import */ var _common_consts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @common/consts */ "./src/common/consts.ts");
/* harmony import */ var _common_messages__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @common/messages */ "./src/common/messages/index.ts");
/* harmony import */ var _page_actions__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @page/actions */ "./src/page/actions.ts");
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_page_ui_components_Popup_Popup__WEBPACK_IMPORTED_MODULE_2__]);
var __webpack_async_dependencies_result__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
_page_ui_components_Popup_Popup__WEBPACK_IMPORTED_MODULE_2__ = __webpack_async_dependencies_result__[0];






if (!window.hasRun) {
    await varstor__WEBPACK_IMPORTED_MODULE_0___default().add({
        open: false,
        log: [],
        currentFile: "",
        currentCount: 0,
        id: 0,
        total: 0,
        ..._common_consts__WEBPACK_IMPORTED_MODULE_3__.DEFAULT_SPECIAL_RULES,
        ..._common_consts__WEBPACK_IMPORTED_MODULE_3__.DEFAULT_DOWNLOAD_SETTINGS,
    });
    _common_messages_popup__WEBPACK_IMPORTED_MODULE_1__.MessagePopup.update((newState) => {
        if (newState.log && newState.log.length) {
            const { log } = varstor__WEBPACK_IMPORTED_MODULE_0___default().get();
            newState.log = log.concat(newState.log);
        }
        varstor__WEBPACK_IMPORTED_MODULE_0___default().set(newState);
    });
    _page_ui_components_Popup_Popup__WEBPACK_IMPORTED_MODULE_2__["default"].asPopup();
    _common_messages__WEBPACK_IMPORTED_MODULE_4__["default"].switchClickHandler(_page_actions__WEBPACK_IMPORTED_MODULE_5__.switchClickHandler);
    _common_messages__WEBPACK_IMPORTED_MODULE_4__["default"].gatherAllThumbnails(_page_actions__WEBPACK_IMPORTED_MODULE_5__.gatherAllThumbnails);
    window.hasRun = true;
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } }, 1);

/***/ },

/***/ "./src/page/actions.ts"
/*!*****************************!*\
  !*** ./src/page/actions.ts ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   gatherAllThumbnails: () => (/* binding */ gatherAllThumbnails),
/* harmony export */   switchClickHandler: () => (/* binding */ switchClickHandler)
/* harmony export */ });
/* harmony import */ var _common_messages__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @common/messages */ "./src/common/messages/index.ts");

const REDUNDANT_ELEMENTS = ["SCRIPT", "IFRAME"];
function switchClickHandler(data) {
    if (window.saveMethod !== data.saveMethod) {
        document.body.removeEventListener(window.saveMethod, sendImageUrl);
    }
    const operation = data.active ? "add" : "remove";
    const listenerMutation = operation + "EventListener";
    document.body[listenerMutation](data.saveMethod, sendImageUrl);
    window.saveMethod = data.saveMethod;
}
function sendImageUrl(e) {
    if (window.saveMethod === "mousedown" && !e.shiftKey) {
        return;
    }
    const { thumbUrl, originalHref } = extractSrc(e.target);
    if (thumbUrl || originalHref) {
        _common_messages__WEBPACK_IMPORTED_MODULE_0__["default"].saveContent({
            thumbnail: {
                title: document.title,
                url: thumbUrl,
                href: document.location.href,
            },
            original: {
                href: originalHref,
            },
        });
    }
}
function extractSrc(el) {
    let url;
    const testEl = document.createElement(el.tagName);
    const possibleSources = el.querySelectorAll("source");
    if (possibleSources.length) {
        for (let i = 0; i < possibleSources.length; i++) {
            const source = possibleSources[i];
            if (!!testEl.canPlayType(source.type)) {
                url = source.src;
                break;
            }
        }
        if (!url) {
            url = possibleSources[0].src;
        }
    }
    else {
        url = el.src;
    }
    const a = el.closest("a");
    const originalHref = a && a.href;
    return { thumbUrl: url, originalHref };
}
function gatherAllThumbnails({ thumbnailSelector, }) {
    const imageSelector = thumbnailSelector || "[src]";
    return Array.from(document.querySelectorAll(imageSelector))
        .filter((el) => {
        return !REDUNDANT_ELEMENTS.includes(el.nodeName);
    })
        .map((img) => {
        const a = img.closest("a");
        return {
            thumbnail: {
                url: img.src,
                href: document.location.href,
                title: document.title,
            },
            original: {
                href: a && a.href,
            },
        };
    });
}


/***/ },

/***/ "./src/page/ui/helpers.ts"
/*!********************************!*\
  !*** ./src/page/ui/helpers.ts ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   input: () => (/* binding */ input),
/* harmony export */   select: () => (/* binding */ select)
/* harmony export */ });
function input(binding, attrs) {
    const label = attrs.label ? `<p>${attrs.label}</p>` : "";
    const type = attrs.type ? "" : "type='text'";
    delete attrs.label;
    const attrsStr = Object.entries(attrs)
        .map(([key, value]) => ` ${key}="${value}"`)
        .join(" ");
    return `
    ${label}
    <p .option-input>
      <input @${binding} ${type} name="${binding}" ${attrsStr} />
    </p>`;
}
function select(binding, options, attrs) {
    const label = attrs.label ? `<p>${attrs.label}</p>` : "";
    delete attrs.label;
    const attrsStr = Object.entries(attrs)
        .map(([key, value]) => ` ${key}="${value}"`)
        .join(" ");
    return `
    ${label}
    <p .option-input>
      <select @${binding} name="${binding}" ${attrsStr}>
        ${options
        .map((option) => {
        const [name, value] = option.length === 2 ? option : [option, option];
        return `<option value="${value}">${name}</option>`;
    })
        .join("")}
      </select>
    </p>`;
}


/***/ },

/***/ "./src/options/index.js"
/*!******************************!*\
  !*** ./src/options/index.js ***!
  \******************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common_state__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @common/state */ "./src/common/state.ts");
/* harmony import */ var _common_messages__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @common/messages */ "./src/common/messages/index.ts");
/* harmony import */ var _page_script__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../page-script */ "./src/page-script.ts");
/* harmony import */ var _common_helpers__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @common/helpers */ "./src/common/helpers.ts");
/* harmony import */ var _common_markup__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @common/markup */ "./src/common/markup.ts");
/* harmony import */ var _common_consts__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @common/consts */ "./src/common/consts.ts");
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_common_state__WEBPACK_IMPORTED_MODULE_0__, _page_script__WEBPACK_IMPORTED_MODULE_2__, _common_helpers__WEBPACK_IMPORTED_MODULE_3__]);
([_common_state__WEBPACK_IMPORTED_MODULE_0__, _page_script__WEBPACK_IMPORTED_MODULE_2__, _common_helpers__WEBPACK_IMPORTED_MODULE_3__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);







const NEW_FOLDER_INPUT = document.querySelector('.newFolder');
const FOLDERS_LIST = document.querySelector('.saveFoldersList');
const SPECIAL_RULES_LIST = document.querySelector('.specialRulesList');
const UPLOAD_RULES_INPUT = document.querySelector(".uploadRulesInput");

const RULES_KEYS = ['url', 'thumbImg', 'image', 'naming', 'folder'];
const NAMING_OPTIONS = ['Title', 'URL', 'Original'];

(0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.setupEventHandler)(FOLDERS_LIST, "click", handleFolder);
(0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.setupEventHandler)(SPECIAL_RULES_LIST, "click", handleSpecialRules);
(0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.setupEventHandler)(".addNew", "click", saveNewFolder);
(0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.setupEventHandler)(".saveRulesButton", "click", saveSpecialRules);
(0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.setupEventHandler)(".downloadRules", "click", downloadSpecialRules);
(0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.setupEventHandler)(".uploadRulesButton", "click", () =>
  UPLOAD_RULES_INPUT.click(),
);
(0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.setupEventHandler)(UPLOAD_RULES_INPUT, "change", uploadSpecialRules);

setupOptions();

async function setupOptions () {
  await setupFoldersList();
  await setupSpecialRules();
}

async function setupSpecialRules () {
  const { specialRules } = _common_state__WEBPACK_IMPORTED_MODULE_0__["default"].get();
  (0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.emptyNode)(SPECIAL_RULES_LIST);

  specialRules.forEach((params, rowIdx) => {
    const row = (0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.createElement)("tr", "");
    
    params.forEach((value, i) => {
      const name = RULES_KEYS[i];
      let input;

      switch (name) {
        case "naming":
          input = (0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.createSelect)(value, NAMING_OPTIONS, [name]);
          break;
        default:
          input = (0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.createElement)("input", value, [name]);
          break;
      }

      const cell = document.createElement("td");
      cell.appendChild(input);

      row.appendChild(cell);
    });

    if (rowIdx !== specialRules.length - 1) {
      const removeButton = (0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.createElement)("button", "Remove", [
        "remove",
        "attentionButton",
      ]);
      removeButton.dataset.index = rowIdx;
      row.appendChild(removeButton);
    }

    SPECIAL_RULES_LIST.appendChild(row);
  });
}

async function setupFoldersList() {
  const { saveFolders } = _common_state__WEBPACK_IMPORTED_MODULE_0__["default"].get();
  (0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.emptyNode)(FOLDERS_LIST);

  saveFolders.forEach((folder, i) => {
    if (!i) {
      return;
    }

    const item = document.createElement('li');
    const folderPath = (0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.createElement)('span', '/' + folder, ['folderPath']);
    const editButton = (0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.createElement)('button', 'Edit', ['edit']);
    editButton.dataset.folder = folder;
    const removeButton = (0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.createElement)('button', 'Forget', ['remove', 'attentionButton']);
    removeButton.dataset.folder = folder;
    item.appendChild(folderPath);
    item.appendChild(editButton);
    item.appendChild(removeButton);

    FOLDERS_LIST.appendChild(item);
  });
}

function saveNewFolder () {
  const newFolder = (0,_common_helpers__WEBPACK_IMPORTED_MODULE_3__.createSafeFolderName)(NEW_FOLDER_INPUT.value);

  const { saveFolders } = _common_state__WEBPACK_IMPORTED_MODULE_0__["default"].get();

  if (!saveFolders.includes(newFolder)) {
    saveFolders.push(newFolder);
    saveFolders.sort();
  }

  _common_state__WEBPACK_IMPORTED_MODULE_0__["default"].set({ saveFolders, saveFolder: newFolder });

  NEW_FOLDER_INPUT.value = '';
}

function handleFolder (e) {
  const el = e.target;

  if (el.classList.contains('edit')) {
    editFolder( el.dataset.folder );
    return;
  }

  if (el.classList.contains('remove')) {
    removeFolder( el.dataset.folder );
  }
}

function handleSpecialRules (e) {
  const el = e.target;

  if (el.classList.contains("remove")) {
    removeRule(el.dataset.index);
  }
}

function removeRule (index) {
  const { specialRules } = _common_state__WEBPACK_IMPORTED_MODULE_0__["default"].get();

  specialRules.splice(index, 1);

  _common_state__WEBPACK_IMPORTED_MODULE_0__["default"].set({ specialRules });
}

function editFolder (folder) {
  NEW_FOLDER_INPUT.value = folder;
  setTimeout(() => NEW_FOLDER_INPUT.focus());
}

function removeFolder (folder) {
  const { saveFolders, saveFolder } = _common_state__WEBPACK_IMPORTED_MODULE_0__["default"].get();

  saveFolders.splice( saveFolders.indexOf(folder), 1 );
  
  _common_state__WEBPACK_IMPORTED_MODULE_0__["default"].set({ saveFolders, saveFolder: folder === saveFolder ? _common_state__WEBPACK_IMPORTED_MODULE_0__["default"].rootFolder() : saveFolder });
}

function saveSpecialRules () {
  const newSpecialRules = [];

  Array.from(SPECIAL_RULES_LIST.children).forEach((rulesRow) => {
    const newRules = [];

    Array.from(rulesRow.children).forEach((ruleCell) => {
      const input = ruleCell.querySelector("[value]");

      if (!input) {
        return;
      }

      if ((0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.hasClass)(input, "folder")) {
        newRules.push((0,_common_helpers__WEBPACK_IMPORTED_MODULE_3__.createSafeFolderName)(input.value));
        return;
      }

      newRules.push(input.value);
    });

    newSpecialRules.push(newRules);
  });

  if (newSpecialRules[newSpecialRules.length - 1][0]) {
    newSpecialRules.push(["", "", "", "", ""]);
  }

  _common_state__WEBPACK_IMPORTED_MODULE_0__["default"].set({ specialRules: newSpecialRules });

  return newSpecialRules;
}

function downloadSpecialRules () {
  const newSpecialRules = saveSpecialRules();

  const text = newSpecialRules.reduce(
    (a, str) => a + str.join(_common_consts__WEBPACK_IMPORTED_MODULE_5__.DELIMITER.H) + _common_consts__WEBPACK_IMPORTED_MODULE_5__.DELIMITER.V,
    "",
  );

  (0,_common_markup__WEBPACK_IMPORTED_MODULE_4__.downloadFile)(text, "text/plain", "Save on Click Rules.txt");
}

function uploadSpecialRules (e) {
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    const specialRules = reader.result.split(_common_consts__WEBPACK_IMPORTED_MODULE_5__.DELIMITER.V).map((str) => str.split(_common_consts__WEBPACK_IMPORTED_MODULE_5__.DELIMITER.H));
    specialRules.pop();
    _common_state__WEBPACK_IMPORTED_MODULE_0__["default"].set({ specialRules });
  });

  if (e.target.files.length) {
    const text = e.target.files[0];
    reader.readAsText(text);
  }
}

_common_state__WEBPACK_IMPORTED_MODULE_0__["default"].onChange(["saveFolders", "specialRules"], () => {
  const { saveFolders, specialRules } = _common_state__WEBPACK_IMPORTED_MODULE_0__["default"].get();
  _common_messages__WEBPACK_IMPORTED_MODULE_1__["default"].updateState({ saveFolders, specialRules });

  setupFoldersList();
  setupSpecialRules();
});

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ },

/***/ "./src/page/ui/components/LogItem/LogItem.js"
/*!***************************************************!*\
  !*** ./src/page/ui/components/LogItem/LogItem.js ***!
  \***************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var simple_els__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! simple-els */ "../simple-els/dist/simple-els.js");
/* harmony import */ var simple_els__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(simple_els__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _common_messages_popup__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @common/messages/popup */ "./src/common/messages/popup.ts");
/* harmony import */ var _common_helpers__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @common/helpers */ "./src/common/helpers.ts");
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_common_helpers__WEBPACK_IMPORTED_MODULE_2__]);
var __webpack_async_dependencies_result__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
_common_helpers__WEBPACK_IMPORTED_MODULE_2__ = __webpack_async_dependencies_result__[0];




/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (simple_els__WEBPACK_IMPORTED_MODULE_0___default()(
  `
  <li @item>
    <span @bullet></span>
    <div @text-container >
      <p @text></p>
      <p @subtext ></p>
    </div>
  </li>
`,
  {
    item_class: (downloadId) => (downloadId ? ["success"] : ["error"]),
    text_html: (text) =>
      text &&
      text
        .map((text) =>
          (0,_common_helpers__WEBPACK_IMPORTED_MODULE_2__.isHTTPUrl)(text)
            ? `<a href="${text}" target="_blank">${text}</a>`
            : `<span>${text}</span>`,
        )
        .join("</br>"),
    textContainer_click: (e, { get }) => {
      const { downloadId } = get();
      if (get().downloadId) {
        _common_messages_popup__WEBPACK_IMPORTED_MODULE_1__.MessagePopup.showDownload({ downloadId });
        return;
      }
    },
    bullet_class: (downloadId) => (downloadId ? ["checkmark"] : ["circle"]),
    subtext_html: (subtext) =>
      subtext
        ? subtext.map((text) => `<span>${text}</span>`).join("</br>")
        : "",
    subtext_style: (subtext) => ({ display: subtext ? "block" : "none" }),
    subtext_click: () => _common_messages_popup__WEBPACK_IMPORTED_MODULE_1__.MessagePopup.openSettings(),
  },
  `.item {
      padding: 5px;
      margin-left: 23px;
      position: relative;
      color: #005A9C;
      font-size: 14px;
      line-height: 1.4;
      list-style: none;
    }

    .checkmark {
      display: inline-block;
      transform: rotate(45deg);
      height: 10px;
      width: 4px; 
      border-bottom: 3px solid #78b13f;
      border-right: 3px solid #78b13f;
      position: absolute;
      top: 6px;
      left: -12px;
    }

    .circle {
      height: 8px;
      width: 8px;
      background-color: #7C0A02;
      border-radius: 50%;
      position: absolute;
      top: 12px;
      left: -13px;
    }

    .text-container {
      margin: 0;
    }

    .text, .subtext {
      margin: 0;
    }

    .subtext {
      margin-top: 5px;
    }

    .error {
      color: #7C0A02;
    }

    .error a {
      color: #CE2029;
    }

    .success:hover .text, .subtext:hover {
      text-decoration: underline;
      cursor: pointer;
    }
  `,
));

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ },

/***/ "./src/page/ui/components/Popup/Popup.js"
/*!***********************************************!*\
  !*** ./src/page/ui/components/Popup/Popup.js ***!
  \***********************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var varstor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! varstor */ "../varstor/dist/varstor.js");
/* harmony import */ var varstor__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(varstor__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var simple_els__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! simple-els */ "../simple-els/dist/simple-els.js");
/* harmony import */ var simple_els__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(simple_els__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _common_messages_popup__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @common/messages/popup */ "./src/common/messages/popup.ts");
/* harmony import */ var _common_consts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @common/consts */ "./src/common/consts.ts");
/* harmony import */ var _LogItem_LogItem__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../LogItem/LogItem */ "./src/page/ui/components/LogItem/LogItem.js");
/* harmony import */ var _page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @page/ui/helpers */ "./src/page/ui/helpers.ts");
/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./styles.css */ "./src/page/ui/components/Popup/styles.css");
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_LogItem_LogItem__WEBPACK_IMPORTED_MODULE_4__]);
var __webpack_async_dependencies_result__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
_LogItem_LogItem__WEBPACK_IMPORTED_MODULE_4__ = __webpack_async_dependencies_result__[0];








function closePopup() {
  varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ open: false, total: 0, log: [], ..._common_consts__WEBPACK_IMPORTED_MODULE_3__.DEFAULT_DOWNLOAD_SETTINGS });
}

function closeSettings() {
  varstor__WEBPACK_IMPORTED_MODULE_0___default().set(_common_consts__WEBPACK_IMPORTED_MODULE_3__.DEFAULT_DOWNLOAD_SETTINGS);
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (simple_els__WEBPACK_IMPORTED_MODULE_1___default()(
  (_) =>
    `<div @container>
    <div .topbar>
      <p .header .download-header>
        Download All
        <select @as-archive>
          <option value="true">As Archive</option>
          <option value="">Raw</option>
        </select>
      </p>
      <p .header .gallery-header>Find and show images in a separate page</p>
      <p .header .default-header>${_common_consts__WEBPACK_IMPORTED_MODULE_3__.EXTENSION_NAME}</p>
      <div @close title="Close"></div>
    </div>
    <ul @log>
      ${_(_LogItem_LogItem__WEBPACK_IMPORTED_MODULE_4__["default"], (log) => log)}
    </ul>
    <div @options>
      <div>
        <div .option .starting-number title='if naming options is not "Original"'>
          <p>Add numeric <select @prefix ><option value="false">suffixes</option><option value="true">prefixes</option></select> starting from:</p>
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("starting-number", { placeholder: 1, type: "number" })}
        </div>
        <div .option .fileposition>
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("position-from", { placeholder: "first", type: "number", label: "Download found files from:" })}
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("position-to", { placeholder: "last", type: "number", label: "to: " })}
        </div>
        <div .option .filetypes title="comma or space separated file extensions, like: svg, gif...">
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("types-exclude", { placeholder: "comma separated", label: "File types ignore:" })}
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("types-include", { placeholder: "file extensions", label: "include:" })}
        </div>
        <div .option .filesize>
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("size-min", { placeholder: "0 bytes", type: "number", label: "File size from:" })}
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("size-max", { placeholder: "indefinite", type: "number", label: "to:" })}
        </div>
        <div .option .url-parts>
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("urls-exclude", { placeholder: "comma separated parts of original image URL", label: "Image URL exclude:" })}
        </div>
        <div .option .url-parts .include>
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("urls-include", { placeholder: "comma separated parts of original image URL", label: "include:" })}
        </div>

        <div .option .thumbnail-url-parts>
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("thumbnail-urls-exclude", { placeholder: "comma separated parts of thumbnail image URL", label: "Thumbnail image URL exclude:" })}
        </div>
        <div .option .thumbnail-url-parts .include>
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("thumbnail-urls-include", { placeholder: "comma separated parts of thumbnail image URL", label: "include:" })}
        </div>
        <div .option .original-href>
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("original-href-exclude", { placeholder: "comma separated parts of thumbnail link", label: "Thumbnail link exclude:" })}
        </div>
        <div .option .original-href .include>
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("original-href-include", { placeholder: "comma separated parts of thumbnail link", label: "include:" })}
        </div>

        <div .option .thumbnail-selector>
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("thumbnail-selector", { placeholder: "CSS for a thumbnail if it can't be found automatically", label: "Thumbnail selector:" })}
        </div>
        <div .option .original-selector>
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("original-selector", { placeholder: "CSS for an original image if a thumbnail links to a HTML page", title: "Required for cases when the thumbnail refers to a full HTML page instead of a media resource", label: "Original image selector:" })}
        </div>
        <div .option .file-naming>
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.select)("file-naming", ["Title", "URL", "Original"], { label: "File naming:" })}
        </div>
        <div .option .save-folder>
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("save-folder", { placeholder: "in addition to already defined", label: "Save folder:" })}
        </div>
        <div .option .filename-length>
          ${(0,_page_ui_helpers__WEBPACK_IMPORTED_MODULE_5__.input)("filename-length", { placeholder: "100", type: "number", label: "Max filename length:" })}
        </div>
      </div>
      <div .options-buttons>
        <button @start>Start</button>
        <button @find>Show</button>
        <button @cancel>Cancel</button>
      </div>
    </div>
    <div @progress-container>
      <span @current-file></span>
      <span @progress-spinner></span>
      <p>
        <span @current-count></span>
        /
        <span @total></span>
      </p>
      
      <button @stop>Stop</button>
    </div>
  </div>`,
  {
    open: false,
    log: {
      _: [],
      onChange: (change, state, el) => {
        el.scrollTop = el.scrollHeight;
      },
    },
    id: 0,
    currentFile: "",
    currentCount: 0,
    total: 0,
    startingNumber: "",
    prefix: false,
    suffix: false,
    positionFrom: "",
    positionTo: "",
    typesExclude: "",
    typesInclude: "",
    urlsExclude: "",
    urlsInclude: "",
    thumbnailUrlsExclude: "",
    thumbnailUrlsInclude: "",
    originalHrefExclude: "",
    originalHrefInclude: "",
    sizeMin: "",
    sizeMax: "",
    thumbnailSelector: "",
    originalSelector: "",
    fileNaming: "",
    saveFolder: "",
    container_style: (open) => ({ display: open ? "block" : "none" }),
    options_style: (isPreparingDownload, isPreparingGallery) => ({
      display: isPreparingDownload || isPreparingGallery ? "block" : "none",
    }),
    container_class: (isPreparingDownload, isPreparingGallery) =>
      isPreparingGallery
        ? ["gallery"]
        : isPreparingDownload
          ? ["download"]
          : ["default"],
    asArchive_change: (e) => varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ asArchive: !!e.target.value }),
    fileNaming_change: (e) => varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ fileNaming: e.target.value }),
    prefix_change: (e) => {
      const prefix = !!e.target.value;
      varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ suffix: !prefix, prefix });
    },
    startingNumber_keyup: (e) =>
      varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ startingNumber: e.target.value }),
    positionFrom_keyup: (e) => varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ positionFrom: e.target.value }),
    positionTo_keyup: (e) => varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ positionTo: e.target.value }),
    typesExclude_keyup: (e) => varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ typesExclude: e.target.value }),
    typesInclude_keyup: (e) => varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ typesInclude: e.target.value }),
    urlsExclude_keyup: (e) => varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ urlsExclude: e.target.value }),
    urlsInclude_keyup: (e) => varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ urlsInclude: e.target.value }),
    thumbnailUrlsExclude_keyup: (e) =>
      varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ thumbnailUrlsExclude: e.target.value }),
    thumbnailUrlsInclude_keyup: (e) =>
      varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ thumbnailUrlsInclude: e.target.value }),
    originalHrefExclude_keyup: (e) =>
      varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ originalHrefExclude: e.target.value }),
    originalHrefInclude_keyup: (e) =>
      varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ originalHrefInclude: e.target.value }),
    sizeMin_keyup: (e) => varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ sizeMin: e.target.value }),
    sizeMax_keyup: (e) => varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ sizeMax: e.target.value }),
    filenameLength_keyup: (e) =>
      varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ filenameLength: e.target.value }),
    originalSelector_keyup: (e) =>
      varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ originalSelector: e.target.value }),
    thumbnailSelector_keyup: (e) =>
      varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ thumbnailSelector: e.target.value }),
    saveFolder_keyup: (e) => varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ saveFolder: e.target.value }),
    find_click: (e, { get }) => {
      _common_messages_popup__WEBPACK_IMPORTED_MODULE_2__.MessagePopup.openGalleryPage({
        ...get(),
        imagesData: varstor__WEBPACK_IMPORTED_MODULE_0___default().get().imagesData,
      });
      closePopup();
    },
    start_click: (e, { get }) => {
      _common_messages_popup__WEBPACK_IMPORTED_MODULE_2__.MessagePopup.downloadAllOriginalImages({
        ...get(),
        imagesData: varstor__WEBPACK_IMPORTED_MODULE_0___default().get().imagesData,
      });
      closePopup();
    },
    cancel_click: (e, { get }) =>
      get().log.length ? closeSettings() : closePopup(),
    progressContainer_style: (total) => ({ display: total ? "flex" : "none" }),
    close_click: closePopup,
    stop_click: (e, { get }) => {
      const { id, log } = get();
      _common_messages_popup__WEBPACK_IMPORTED_MODULE_2__.MessagePopup.stopDownloading({ id });
      log.length ? varstor__WEBPACK_IMPORTED_MODULE_0___default().set({ total: 0 }) : closePopup();
    },
    onChange: (changes, { set }) => {
      if (changes > 0) {
        set(varstor__WEBPACK_IMPORTED_MODULE_0___default().get());

        varstor__WEBPACK_IMPORTED_MODULE_0___default().onChange(() => {
          set(varstor__WEBPACK_IMPORTED_MODULE_0___default().get());
        });
      }
    },
  },
  _styles_css__WEBPACK_IMPORTED_MODULE_6__["default"].toString(),
));

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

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
/******/ 			id: moduleId,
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
/******/ 	/* webpack/runtime/async module */
/******/ 	(() => {
/******/ 		const hasSymbol = typeof Symbol === "function";
/******/ 		const webpackQueues = hasSymbol ? Symbol("webpack queues") : "__webpack_queues__";
/******/ 		const webpackExports = hasSymbol ? Symbol("webpack exports") : "__webpack_exports__";
/******/ 		const webpackError = hasSymbol ? Symbol("webpack error") : "__webpack_error__";
/******/ 		
/******/ 		const resolveQueue = (queue) => {
/******/ 			if(queue?.d < 1) {
/******/ 				queue.d = 1;
/******/ 				queue.forEach((fn) => (fn.r--));
/******/ 				queue.forEach((fn) => (fn.r-- ? fn.r++ : fn()));
/******/ 			}
/******/ 		}
/******/ 		const wrapDeps = (deps) => (deps.map((dep) => {
/******/ 			if(dep !== null && typeof dep === "object") {
/******/ 		
/******/ 				if(dep[webpackQueues]) return dep;
/******/ 				if(dep.then) {
/******/ 					const queue = [];
/******/ 					queue.d = 0;
/******/ 					dep.then((r) => {
/******/ 						obj[webpackExports] = r;
/******/ 						resolveQueue(queue);
/******/ 					}, (e) => {
/******/ 						obj[webpackError] = e;
/******/ 						resolveQueue(queue);
/******/ 					});
/******/ 					const obj = {};
/******/ 		
/******/ 					obj[webpackQueues] = (fn) => (fn(queue));
/******/ 					return obj;
/******/ 				}
/******/ 			}
/******/ 			const ret = {};
/******/ 			ret[webpackQueues] = x => {};
/******/ 			ret[webpackExports] = dep;
/******/ 			return ret;
/******/ 		}));
/******/ 		__webpack_require__.a = (module, body, hasAwait) => {
/******/ 			let queue;
/******/ 			hasAwait && ((queue = []).d = -1);
/******/ 			const depQueues = new Set();
/******/ 			const exports = module.exports;
/******/ 			let currentDeps;
/******/ 			let outerResolve;
/******/ 			let reject;
/******/ 			const promise = new Promise((resolve, rej) => {
/******/ 				reject = rej;
/******/ 				outerResolve = resolve;
/******/ 			});
/******/ 			promise[webpackExports] = exports;
/******/ 			promise[webpackQueues] = (fn) => (queue && fn(queue), depQueues.forEach(fn), promise["catch"](x => {}));
/******/ 			module.exports = promise;
/******/ 			const handle = (deps) => {
/******/ 				currentDeps = wrapDeps(deps);
/******/ 				let fn;
/******/ 				const getResult = () => (currentDeps.map((d) => {
/******/ 		
/******/ 					if(d[webpackError]) throw d[webpackError];
/******/ 					return d[webpackExports];
/******/ 				}))
/******/ 				const promise = new Promise((resolve) => {
/******/ 					fn = () => (resolve(getResult));
/******/ 					fn.r = 0;
/******/ 					const fnQueue = (q) => (q !== queue && !depQueues.has(q) && (depQueues.add(q), q && !q.d && (fn.r++, q.push(fn))));
/******/ 					currentDeps.map((dep) => (dep[webpackQueues](fnQueue)));
/******/ 				});
/******/ 				return fn.r ? promise : getResult();
/******/ 			}
/******/ 			const done = (err) => ((err ? reject(promise[webpackError] = err) : outerResolve(exports)), resolveQueue(queue))
/******/ 			body(handle, done);
/******/ 			queue?.d < 0 && (queue.d = 0);
/******/ 		};
/******/ 	})();
/******/ 	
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
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module used 'module' so it can't be inlined
/******/ 	let __webpack_exports__ = __webpack_require__("./src/options/index.js");
/******/ 	
/******/ })()
;