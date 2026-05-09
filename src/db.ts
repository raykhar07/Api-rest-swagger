import lowdb from 'lowdb';
import fileSync from 'lowdb/adapters/FileSync';

type Task = {
  id: string;
  name: string;
  description: string;
}

type Schema = {
  tasks: Task[]
}

let db: lowdb.LowdbSync<Schema>;

export const createConnection = ()=>{
  const adapter = new fileSync<Schema>('db.json') // crea un adaptador para el archivo db.json que se usará para almacenar los datos
  db = lowdb(adapter)// establece la conexión con el archivo db.json y lo asigna a la variable db
  // @ts-ignore
  db.defaults({tasks: []}).write(); // Si el archivo no existe, lo crea con esta estructura 
}

export const getConnection = () => db;
