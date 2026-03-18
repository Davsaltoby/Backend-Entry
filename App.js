import express from "express";
import userRoutes from "./Routes/user.js";
import cors from "cors";

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://127.0.0.1:5500",
  }),
);

app.use("/users", userRoutes);

app.listen(3000, () => {
  console.log(`Server is running on http://localhost:3000`);
});
