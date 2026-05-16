import e from "express";
import { createToDo, deleteToDo, getAllToDos, getToDoById, updateToDo } from "../controllers/ToDoController.js";
const toDoRouter = e.Router();

toDoRouter.get("/", async (req, res) => {
    try {
        const toDos = await getAllToDos();
        res.json(toDos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

toDoRouter.get("/:id", async (req, res) => {
    try {
        const toDo = await getToDoById(req.params.id);      
        res.json(toDo);
    } catch (error) {     
        res.status(500).json({ error: error.message });
    }
});

toDoRouter.post("/", async (req, res) => {
    try {
        const newToDo = await createToDo(req.body);
        res.status(201).json(newToDo);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

toDoRouter.put("/:id", async (req, res) => {
    try {
        const updatedToDo = await updateToDo(req.params.id, req.body);
        res.json(updatedToDo);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

toDoRouter.delete("/:id", async (req, res) => {
    try {
        const deletedToDo = await deleteToDo(req.params.id);
        res.json(deletedToDo);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default toDoRouter;