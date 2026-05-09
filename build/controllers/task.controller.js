"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTask = exports.deleteTask = exports.count = exports.getTask = exports.createTask = exports.getTasks = void 0;
const db_1 = require("../db");
const nanoid_1 = require("nanoid");
const getTasks = (req, res) => {
    const data = db_1.getConnection().get('tasks').value();
    return res.json(data);
};
exports.getTasks = getTasks;
const createTask = (req, res) => {
    const { name, description } = req.body;
    const newTask = {
        name,
        description,
        id: nanoid_1.nanoid(),
    };
    try {
        db_1.getConnection().get('tasks').push(newTask).write();
    }
    catch (error) {
        res.status(500).send(`Ha ocurrido un error al crear la tarea: ${error}`);
    }
    res.json(newTask);
};
exports.createTask = createTask;
const getTask = (req, res) => {
    const { id } = req.params;
    const taskFounnd = db_1.getConnection().get('tasks').find({ id }).value();
    if (!taskFounnd) {
        return res.status(404).json({ message: 'Tarea no encontrada' });
    }
    res.json(taskFounnd);
};
exports.getTask = getTask;
const count = (req, res) => {
    const taskLength = db_1.getConnection().get('tasks').value().length;
    res.json({ count: taskLength });
};
exports.count = count;
const deleteTask = (req, res) => {
    const { id } = req.params;
    const taskFounnd = db_1.getConnection().get('tasks').find({ id }).value();
    if (!taskFounnd) {
        return res.status(404).json({ message: 'Tarea no encontrada' });
    }
    const deletedTask = db_1.getConnection().get('tasks').remove({ id }).write();
    res.json(deletedTask[0]);
};
exports.deleteTask = deleteTask;
const updateTask = (req, res) => {
    const { id } = req.params;
    const taskFounnd = db_1.getConnection().get('tasks').find({ id }).value();
    if (!taskFounnd) {
        return res.status(404).json({ message: 'Tarea no encontrada' });
    }
    const updatedTask = db_1.getConnection().get('tasks').find({ id }).assign(req.body).write();
    res.json(updatedTask);
};
exports.updateTask = updateTask;
//# sourceMappingURL=task.controller.js.map