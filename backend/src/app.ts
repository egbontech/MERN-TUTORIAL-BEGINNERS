import express from "express";
import cors from "cors"
import noteRoutes from "./routes/note.route"
import rateLimiter from "./middlewares/rateLimiter";
import path from "node:path";

const app = express();


//middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/api",rateLimiter);

app.use("/api/notes",noteRoutes)



// app.get("/", (_req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "Welcome to NoteFlow API!",
//   });
// });

app.use(express.static(path.join(__dirname,"../../frontend/dist")));

app.get("*splat",(_req,res) => {
  res.sendFile(path.resolve(__dirname,"../../frontend/dist/index.html"))
})

export default app;
