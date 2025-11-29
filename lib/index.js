"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.api = void 0;
// functions/src/index.ts
const https_1 = require("firebase-functions/v2/https");
const app_1 = require("./app");
// Express アプリを作成
const app = (0, app_1.createApp)();
// v2 の onRequest にそのまま渡す
exports.api = (0, https_1.onRequest)(app);
