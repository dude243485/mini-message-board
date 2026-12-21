
import path from "path"
import express from "express"

const PORT = 3000;
const app = express();



app.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`App is running on port : ${PORT}`)
})