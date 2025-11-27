/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css":
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=Roboto&display=swap);\"]);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `/*Imports*/\r\n*, *::before, *::after {\r\n  box-sizing: border-box;\r\n  margin: 0;\r\n}\r\n/*Variables*/\r\n:root{\r\n    --Sidebar-Color: #d8e4e5;\r\n    --Logo-And-ButtonsText-Color: white;\r\n    --Content-Blue: #1992d4;\r\n\r\n    /*Sizes*/\r\n    --Rounded-Corners: 10px;\r\n}\r\n*{\r\n    font-family: \"Roboto\",serif;\r\n    box-sizing: border-box;\r\n    margin: 0px;\r\n    padding: 0px;\r\n}\r\nbody {\r\n    min-height: 100vh;\r\n}\r\n#fullContainer{\r\n    display: grid;\r\n    height: 100vh;\r\n    min-height: inherit;\r\n    grid-template: 160px 5fr / 1.25fr 5fr;\r\n    grid-template-areas:\r\n        \"sidebar header\"\r\n        \"sidebar main-content\"\r\n}\r\n#sidebarContainer{\r\n    padding-left: 25px;\r\n    background-color: var(--Sidebar-Color);\r\n    grid-area: sidebar;\r\n    color: white;\r\n    display: grid;  \r\n    grid-template-rows: 1fr 5fr;\r\n    gap: 25px;\r\n}\r\n.filter-white{\r\n    filter: invert(100%) sepia(0%) saturate(0%) hue-rotate(267deg) brightness(107%) contrast(101%);\r\n}\r\n#brandingContainer{\r\n    color: var(--Logo-And-ButtonsText-Color);\r\n    align-items: center;\r\n    display: flex;\r\n    gap: 6px;\r\n}\r\n#navigationContainer{\r\n    display: flex;\r\n    gap: 10px;\r\n    font-size: 20px;\r\n    flex-direction: column;\r\n    align-items: flex-start;\r\n}\r\n#projectListHeader.active{\r\n    color: var(--Logo-And-ButtonsText-Color);\r\n    align-items: center;\r\n    display: flex;\r\n    gap: 30px;\r\n}\r\n#projectListHeader{\r\n    display: none;\r\n}\r\n#projectList{\r\n    padding-left: 8px;\r\n}\r\n#newProjectContainer{\r\n    display: none;\r\n}\r\n#newProjectContainer.active{\r\n    display: flex;\r\n    padding-top: 14px;\r\n    padding-bottom: 14px;\r\n}\r\n#newProject:focus-within{\r\n    outline: 3px solid var(--Content-Blue);\r\n    border-radius: var(--Rounded-Corners);\r\n}\r\n#newProject{\r\n    display: flex;\r\n}\r\n#prjName{\r\n    padding: 5px;\r\n    border-radius: 8px 0px 0px 8px;\r\n    border: hidden;\r\n}\r\n#confirmAddProjectBtn{\r\n    border-radius: 0px 8px 8px 0px;\r\n}\r\n#newProject > button{\r\n    border: hidden;\r\n    padding: 10px;\r\n}\r\n#newProject > button:active{\r\n    background-color: var(--Content-Blue);\r\n    color: var(--Logo-And-ButtonsText-Color);\r\n}\r\n#headerContainer{\r\n    padding-top: 25px;\r\n    grid-area: header;\r\n    margin: 10px;\r\n    background-color: white;\r\n}\r\n#mainContentContainer{\r\n    background-color: #1992d4;\r\n    grid-area: main-content;\r\n    display: grid;\r\n    padding-top: 15px;\r\n    padding-left: 10px;\r\n}\r\n\r\n#addBtn{\r\n    border: none;\r\n    background-color: #d9e5e6;\r\n    padding: 5px 10px;\r\n}   \r\n#addBtn:hover{\r\n    cursor: pointer;\r\n    background-color: black;\r\n    border-radius: var(--Rounded-Corners);\r\n}\r\n#newTask{\r\n    border-radius: var(--Rounded-Corners);\r\n    background-color: #1992d4;\r\n    padding: 5px 10px;\r\n    color: var(--Logo-And-ButtonsText-Color);\r\n}\r\n\r\n#tasksContainer{\r\n    margin-top: 10px;\r\n    display: grid;\r\n    grid-template: 1fr 1fr 1fr/ 1fr 1fr 1fr 1fr;\r\n    grid-auto-rows:  1fr\r\n}\r\n#tasksContainer .task{\r\n    background-color: #e2e8f0;\r\n    border-radius: 10px;\r\n    margin: 5px;\r\n    padding: 10px;\r\n    height: 180px;\r\n    display: flex;\r\n    flex-direction: column;\r\n    justify-content: space-between;\r\n}\r\n#tasksContainer .task .delete{\r\n    align-self: flex-end;\r\n    border: none;\r\n    background-color: red;\r\n    color: white;\r\n    border-radius: 5px;\r\n    width: 25px;\r\n    height: 25px;\r\n    font-weight: bold;\r\n}\r\n#tasksContainer .task .delete:hover{\r\n    cursor: pointer;\r\n    background-color: darkred;\r\n}\r\n#tasksContainer .task p{\r\n    margin-bottom: 10px;\r\n    flex-grow: 1;\r\n}\r\n.project-button{\r\n    padding-top: 10px;\r\n    text-align: left;\r\n    background-color: #e2e8f0;\r\n    color: black;\r\n    border: none;\r\n    background: none;\r\n    border-radius: 10px;\r\n    width: 100%;\r\n    font-size: 20px;\r\n}\r\n\r\n#taskDialogContainer{\r\n    display: flex;\r\n    position: absolute;\r\n    width: 100%;\r\n    height: 100%;\r\n    min-height: inherit;\r\n    top: 0;\r\n    z-index: -1;\r\n}\r\n#taskDialog:open{\r\n    display: flex;\r\n    align-self: center;\r\n    justify-self: center;\r\n    border-radius: 10px;\r\n}\r\n#newTaskForm{\r\n    display: flex;\r\n    gap: 15px;\r\n    flex-direction: column;\r\n    padding: 15px;\r\n    min-width: 600px;\r\n    border-radius: 8px;\r\n}\r\n#formInputs > *{\r\n    width: 100%;\r\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://restaurant-page/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js":
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
/***/ ((module) => {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ }),

/***/ "./src/classes/projects.js":
/*!*********************************!*\
  !*** ./src/classes/projects.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Project: () => (/* binding */ Project),\n/* harmony export */   ProjectList: () => (/* binding */ ProjectList)\n/* harmony export */ });\nclass Project {\r\n    constructor(name) {\r\n        this.name = name;\r\n        this.tasks = [];\r\n    } \r\n    addTask(task) {\r\n        this.tasks.push(task);\r\n    }\r\n    deleteTask(taskId) {    \r\n        console.log(\"Deleting task with ID:\", taskId);\r\n        this.tasks = this.tasks.filter(task => task.id !== taskId);\r\n    } \r\n}\r\n\r\nclass ProjectList {\r\n    constructor() {\r\n        this.projects = [];\r\n    }\r\n\r\n    addProject(project) {\r\n        this.projects.push(project);\r\n    }\r\n\r\n    deleteProject(projectName) {    \r\n        this.projects = this.projects.filter(project => project.name !== projectName);\r\n    }\r\n}\n\n//# sourceURL=webpack://restaurant-page/./src/classes/projects.js?\n}");

/***/ }),

/***/ "./src/classes/tasks.js":
/*!******************************!*\
  !*** ./src/classes/tasks.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Task: () => (/* binding */ Task)\n/* harmony export */ });\nclass Task { \r\n    constructor(name, description, dueDate, priority) {\r\n        this.name = name;\r\n        this.description = description;\r\n        this.dueDate = dueDate;\r\n        this.priority = priority;\r\n        this.id = crypto.randomUUID();\r\n    }\r\n}\n\n//# sourceURL=webpack://restaurant-page/./src/classes/tasks.js?\n}");

/***/ }),

/***/ "./src/display/displayProjects.js":
/*!****************************************!*\
  !*** ./src/display/displayProjects.js ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   displayAllProjects: () => (/* binding */ displayAllProjects)\n/* harmony export */ });\nfunction displayAllProjects(projectList) {\r\n    const projectDiv = document.getElementById('projectList');\r\n    projectDiv.innerHTML = ''; // Clear existing projects\r\n    for (const project in projectList) {\r\n        const projectBtn = document.createElement('button');\r\n        projectBtn.textContent = projectList[project].name;\r\n        projectBtn.classList.add('project-button');\r\n        projectDiv.appendChild(projectBtn);\r\n    }\r\n}\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/display/displayProjects.js?\n}");

/***/ }),

/***/ "./src/display/displayTasks.js":
/*!*************************************!*\
  !*** ./src/display/displayTasks.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   displayAllTasks: () => (/* binding */ displayAllTasks)\n/* harmony export */ });\nfunction displayAllTasks(taskList) {\r\n    const tasksContainerDiv = document.getElementById('tasksContainer');\r\n    tasksContainerDiv.innerHTML = ''; // Clear existing projects\r\n    for (var i = 0; i < taskList.length; i++) {\r\n        const taskDiv = document.createElement('div');\r\n        taskDiv.classList.add('task');\r\n        const title = document.createElement('h3');\r\n        title.textContent = taskList[i].name;\r\n        const description = document.createElement('p');\r\n        description.textContent = taskList[i].description;\r\n        const dueDate = document.createElement('p');\r\n        dueDate.textContent = `Due Date: ${taskList[i].dueDate}`;\r\n        const priority = document.createElement('p');\r\n        priority.textContent = `Priority: ${taskList[i].priority}`;\r\n        const deleteButton = document.createElement('button');\r\n        deleteButton.textContent = \"X\";\r\n        taskDiv.setAttribute(\"id\", taskList[i].id);\r\n        deleteButton.classList.add(\"delete\")\r\n        taskDiv.appendChild(title);\r\n        taskDiv.appendChild(description);\r\n        taskDiv.appendChild(dueDate);\r\n        taskDiv.appendChild(priority);\r\n        taskDiv.appendChild(deleteButton);\r\n        tasksContainerDiv.appendChild(taskDiv);\r\n    }\r\n}\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/display/displayTasks.js?\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n/* harmony import */ var _classes_tasks_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./classes/tasks.js */ \"./src/classes/tasks.js\");\n/* harmony import */ var _classes_projects_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./classes/projects.js */ \"./src/classes/projects.js\");\n/* harmony import */ var _display_displayProjects_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./display/displayProjects.js */ \"./src/display/displayProjects.js\");\n/* harmony import */ var _display_displayTasks_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./display/displayTasks.js */ \"./src/display/displayTasks.js\");\n\r\n\r\n\r\n\r\n\r\n\r\n\r\nfunction createDefaultProject() {\r\n    const defaultProject = new _classes_projects_js__WEBPACK_IMPORTED_MODULE_2__.Project(\"My Project\");\r\n    return defaultProject;\r\n}\r\n\r\nfunction render(currentProject) {\r\n    (0,_display_displayTasks_js__WEBPACK_IMPORTED_MODULE_4__.displayAllTasks)(currentProject.tasks);\r\n    let taskDeletes = document.querySelectorAll(\".delete\");\r\n    taskDeletes.forEach((taskDelete) => {\r\n        console.log(\"Adding delete event listener to task delete button\");\r\n        taskDelete.addEventListener(\"click\", (event) => {\r\n            handleDeleteTask(event, currentProject);\r\n        });\r\n    });\r\n}\r\nfunction handleDeleteTask(event, currentProject) {\r\n    console.log(\"Delete button clicked\");\r\n    const taskId = event.target.parentElement.id;\r\n    currentProject.deleteTask(taskId);\r\n    (0,_display_displayTasks_js__WEBPACK_IMPORTED_MODULE_4__.displayAllTasks)(currentProject.tasks);\r\n    render(currentProject);\r\n}\r\n// Initial Setup\r\nconst setup = (() => {\r\n    const projectList = new _classes_projects_js__WEBPACK_IMPORTED_MODULE_2__.ProjectList();\r\n    let currentProject;\r\n    if (projectList.projects.length === 0) {\r\n        console.log(\"No projects found, creating default project.\");\r\n        currentProject = createDefaultProject();\r\n        projectList.addProject(currentProject);\r\n    }\r\n    (0,_display_displayProjects_js__WEBPACK_IMPORTED_MODULE_3__.displayAllProjects)(projectList.projects);\r\n    let addBtn = document.getElementById(\"addBtn\");\r\n    let newPrjContainer = document.getElementById(\"newProjectContainer\");\r\n    let projectListHeader = document.getElementById(\"projectListHeader\");\r\n    addBtn.addEventListener(\"click\", () => {\r\n        console.log(\"Add button clicked\");\r\n        // adding project logic here\r\n        newPrjContainer.classList.toggle(\"active\");\r\n        projectListHeader.classList.toggle(\"active\");\r\n    });\r\n    let newPrjForm = document.getElementById(\"newProject\");\r\n    newPrjForm.addEventListener(\"submit\", (event) => {\r\n        event.preventDefault();\r\n        const name = document.getElementById(\"prjName\").value;\r\n        const newProject = new _classes_projects_js__WEBPACK_IMPORTED_MODULE_2__.Project(name);\r\n        projectList.addProject(newProject);\r\n        (0,_display_displayProjects_js__WEBPACK_IMPORTED_MODULE_3__.displayAllProjects)(projectList.projects);\r\n        newPrjForm.reset();\r\n        newPrjContainer.classList.toggle(\"active\");\r\n        projectListHeader.classList.toggle(\"active\");\r\n    });\r\n    const taskDialog = document.getElementById(\"taskDialog\");\r\n    let newTask = document.getElementById(\"newTask\");\r\n    newTask.addEventListener(\"click\", () => {\r\n        console.log(\"New Task button clicked\");\r\n        // Show task creation form logic here\r\n        taskDialog.showModal();\r\n    });\r\n    let newTaskButton = document.getElementById(\"confirmAddTaskBtn\");\r\n    newTaskButton.addEventListener(\"click\", (event) => {\r\n        event.preventDefault();\r\n        const title = document.getElementById(\"title\").value;\r\n        const description = document.getElementById(\"description\").value;\r\n        const dueDate = document.getElementById(\"dueDate\").value;\r\n        const priority = document.getElementById(\"priority\").value;\r\n        const newTask = new _classes_tasks_js__WEBPACK_IMPORTED_MODULE_1__.Task(title, description, dueDate, priority);\r\n        console.log(\"Creating new task:\", newTask);\r\n        currentProject.addTask(newTask);\r\n        taskDialog.close();\r\n        render(currentProject)\r\n    });\r\n})();\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/index.js?\n}");

/***/ }),

/***/ "./src/styles.css":
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://restaurant-page/./src/styles.css?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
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
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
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
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;