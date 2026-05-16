import {createToDo, deleteToDo, getAllToDos, updateToDo} from "../repository/ToDoRepository.js";

export const createToDoService = async (toDoData) => {  
    try {
        const newToDo = await createToDo(toDoData);
        return newToDo;
    } catch (error) {
        throw new Error("Error creating ToDo: " + error.message);
    }   };

export const getAllToDosService = async () => {
    try {
        const toDos = await getAllToDos();
        return toDos;
    } catch (error) {
        throw new Error("Error fetching ToDos: " + error.message);
    }
};

export const getToDoByIdService = async (id) => {
    try {
        const toDo = await getToDoById(id);
        return toDo;
    } catch (error) {
        throw new Error("Error fetching ToDo: " + error.message);
    }
};

export const updateToDoService = async (id, toDoData) => {
    try {
        const updatedToDo = await updateToDo(id, toDoData);
        return updatedToDo;
    } catch (error) {
        throw new Error("Error updating ToDo: " + error.message);
    }
};

export const deleteToDoService = async (id) => {
    try {
        const deletedToDo = await deleteToDo(id);
        return deletedToDo;
    } catch (error) {
        throw new Error("Error deleting ToDo: " + error.message);
    }
};