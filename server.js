import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import DBConect from "./dal/MongoConect.js";
import toDoRouter from "./routes/ToDoRouter.js";

 const PORT = process.env.PORT || 3000;
const app = express();
app.use(cors());
app.use(express.json());
app.use("/todos", toDoRouter);
app.get('/', (req, res) => {
  res.send('Hello, World!');
});
DBConect();

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));