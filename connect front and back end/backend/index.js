import express from "express"
import cors from "cors"

const app = express()
const PORT = 3000

app.use(express.static("./dist"))

app.get("/", (req, res) => {
    res.send("server is running")
})

// app.use(cors({ origin: "*"}))

app.get("/api/jokes", (req, res) => {
    const jokes = [
        {
            id: 1,
            title: "Joke One",
            content: "Why don’t skeletons fight each other? They don’t have the guts."
        },
        {
            id: 2,
            title: "Joke Two",
            content: "I told my computer I needed a break, and now it won’t stop sending me Kit-Kats."
        },
        {
            id: 3,
            title: "Joke Three",
            content: "Why did the scarecrow win an award? Because he was outstanding in his field."
        },
        {
            id: 4,
            title: "Joke Four",
            content: "Parallel lines have so much in common… it’s a shame they’ll never meet."
        },
        {
            id: 5,
            title: "Joke Five",
            content: "I asked my dog what’s two minus two. He said nothing."
        }
    ];

    res.send(jokes)
})


app.listen(PORT, () => {
    console.log(`app is listening on http://localhost:${PORT}`)
})