import { Router } from "express"
import { randomUUID } from "node:crypto"

const indexRouter = Router();

const messages = [
    {
        id: randomUUID(),
        text: "Hi there!",
        user: "Amando",
        added: new Date()
    },
    {
        id: randomUUID(),
        text: "Hello World!",
        user: "Charles",
        added: new Date()
    }
];

indexRouter.get("/", (req, res) => {
    res.render("index", { title: "Mini Messageboard", messages })
})

indexRouter.get("/new", (req, res) => {
    res.render("form")
})

indexRouter.post("/new", (req, res) => {
    messages.push({
        id: randomUUID(),
        text: req.body.messageText,
        user: req.body.messageUser,
        added: new Date()
    })
    res.redirect("/")
})

indexRouter.get("/messages/:id", (req, res) => {
    const message = messages.find((m) => m.id === req.params.id)

    if (!message){
        return res.status(404).send("Message not found");
    }

    res.render("message", { message })
})

export { indexRouter };


