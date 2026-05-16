import { createToDoService, getAllToDosService, getToDoByIdService, updateToDoService, deleteToDoService } from "../servicer/ToDoservice.js";

export const createToDo = async (toDoData) => {
    return await createToDoService(toDoData);
};

export const getAllToDos = async () => {
    return await getAllToDosService();
};

export const getToDoById = async (id) => {
    return await getToDoByIdService(id);
};

export const updateToDo = async (id, toDoData) => {
    return await updateToDoService(id, toDoData);
};

export const deleteToDo = async (id) => {
    return await deleteToDoService(id);
};
