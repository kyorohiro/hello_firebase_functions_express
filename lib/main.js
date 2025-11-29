"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const app = (0, app_1.createApp)();
app.listen(3000, () => {
    console.log('Express server is running on http://localhost:3000');
});
