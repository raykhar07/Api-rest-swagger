import lowdb from 'lowdb';
declare type Task = {
    id: string;
    name: string;
    description: string;
};
declare type Schema = {
    tasks: Task[];
};
export declare const createConnection: () => void;
export declare const getConnection: () => lowdb.LowdbSync<Schema>;
export {};
//# sourceMappingURL=db.d.ts.map