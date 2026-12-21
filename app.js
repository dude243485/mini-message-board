import path from "path"
import express from "express"
import { indexRouter } from "./routes/indexRouter.js";

const PORT = 3000;
const app = express();

app.set("views", path.join(import.meta.dirname, "./views"))
app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use("/", indexRouter)

app.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`App is running on port : ${PORT}`)
})