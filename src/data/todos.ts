import { v4 as uuidv4 } from "uuid";
 
export const todos = [
    {
        id: uuidv4(),
        title: "Learn React",
        completed: false,
        dueDate: new Date("2026-07-01"),
    },
    {
        id: uuidv4(),
        title: "Learn Zustand",
        completed: false,
        dueDate: new Date("2026-07-01"),
    },
    {
        id: uuidv4(),
        title: "Learn Linux",
        completed: false,
        dueDate: new Date("2026-07-01"),
    }
];