"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = void 0;
// functions/src/app.ts
const express_1 = __importDefault(require("express"));
const createApp = () => {
    const app = (0, express_1.default)();
    app.use(express_1.default.json());
    app.get('/hello', (req, res) => {
        res.json({ message: 'Hello from Express on v2!' });
    });
    app.get('/world', (req, res) => {
        res.json({ message: 'World from Express on v2!' });
    });
    return app;
};
exports.createApp = createApp;
