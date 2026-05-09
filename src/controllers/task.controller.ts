import {Handler} from 'express';
import { getConnection } from '../db';
import {nanoid} from 'nanoid';

export const getTasks: Handler = (req, res) => {
  const data = getConnection().get('tasks').value();
  return res.json(data);
}

export const createTask: Handler = (req,res)=>{
  const {name, description} = req.body;
  const newTask = {
    name, 
    description,
    id: nanoid(),
  }

  try {
    getConnection().get('tasks').push(newTask).write();
  } catch (error) {
    res.status(500).send(`Ha ocurrido un error al crear la tarea: ${error}`);
  }

  res.json(newTask)
}

export const getTask: Handler = (req, res)=>{
  const {id} = req.params as {
    id: string;
  }
  const taskFounnd = getConnection().get('tasks').find({id}).value();

  if (!taskFounnd) {
    return res.status(404).json({message: 'Tarea no encontrada'});
  }

  res.json(taskFounnd)
}

export const count: Handler = (req, res) => {
  const taskLength = getConnection().get('tasks').value().length;
  res.json({ count: taskLength });
}

export const deleteTask: Handler = (req, res)=>{
  const {id} = req.params as {
    id: string;
  }
  const taskFounnd = getConnection().get('tasks').find({id}).value();

  if (!taskFounnd) {
    return res.status(404).json({message: 'Tarea no encontrada'});
  }
  const deletedTask = getConnection().get('tasks').remove({id}).write();

  res.json(deletedTask[0])
}

export const updateTask: Handler = (req, res)=>{
  const {id} = req.params as {
    id: string;
  }
  const taskFounnd = getConnection().get('tasks').find({id}).value();

  if (!taskFounnd) {
    return res.status(404).json({message: 'Tarea no encontrada'});
  }

  const updatedTask = getConnection().get('tasks').find({id}).assign(req.body).write();
  res.json(updatedTask)
}