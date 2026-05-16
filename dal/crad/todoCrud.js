import ToDoModel from "../models/todomodel.js";

export const createToDo = async (toDoData) => {
    try {
        const newToDo = new ToDoModel(toDoData);
        const savedToDo = await newToDo.save();
        return savedToDo;
    } catch (error) {
        throw new Error("Error creating ToDo: " + error.message);
    }   };

export const getAllToDos = async () => {
    try {
        const toDos = await ToDoModel.find();
        return toDos;
    } catch (error) {
        throw new Error("Error fetching ToDos: " + error.message);

    }
};
    export const getToDoById = async (id) => {
    try {
        const toDo = await ToDoModel.findById(id);
        if (!toDo) {
            throw new Error("ToDo not found");
        }
        return toDo;
    } catch (error) {
        throw new Error("Error fetching ToDo: " + error.message);
    }
};
    export const updateToDo = async (id, toDoData) => {
    try {
        const updatedToDo = await ToDoModel.findByIdAndUpdate(id, toDoData, { new: true });
        if (!updatedToDo) {
            throw new Error("ToDo not found");
        }
        return updatedToDo;
    } catch (error) {
        throw new Error("Error updating ToDo: " + error.message);
    }
    }
    export const deleteToDo = async (id) => {
    try {
        const deletedToDo = await ToDoModel.findByIdAndDelete(id);
        if (!deletedToDo) {
            throw new Error("ToDo not found");
        }     return deletedToDo;       }
         catch (error) {
        throw new Error("Error deleting ToDo: " + error.message);
    }}
