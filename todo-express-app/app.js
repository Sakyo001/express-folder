import express from "express";
import cors from "cors";

import todoRoutes from "./routes/todo.routes.js";
const PORT = process.env.PORT;
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Todo API is running",
  });
});

app.listen(PORT, () => {
    console.log(`API SERVER RUNNING ON PORT: ${PORT}`);
})

app.use("/api/todos", todoRoutes);

export default app;