"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const db_1 = require("./db");
db_1.createConnection();
app_1.default.listen(app_1.default.get('port'));
console.log(`Server is running on http://localhost:${app_1.default.get('port')}`);
//# sourceMappingURL=index.js.map