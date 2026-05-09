"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getConnection = exports.createConnection = void 0;
const lowdb_1 = __importDefault(require("lowdb"));
const FileSync_1 = __importDefault(require("lowdb/adapters/FileSync"));
let db;
const createConnection = () => {
    const adapter = new FileSync_1.default('db.json'); // crea un adaptador para el archivo db.json que se usará para almacenar los datos
    db = lowdb_1.default(adapter); // establece la conexión con el archivo db.json y lo asigna a la variable db
    // @ts-ignore
    db.defaults({ tasks: [] }).write(); // Si el archivo no existe, lo crea con esta estructura 
};
exports.createConnection = createConnection;
const getConnection = () => db;
exports.getConnection = getConnection;
//# sourceMappingURL=db.js.map