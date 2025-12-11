import express from "express"


const app = express()
const PORT = 3000


app.get("/api/products", (req, res) => {
    const products = [
        {
            id: 1,
            name: "Wooden Dining Table",
            image: "https://example.com/images/wooden-dining-table.jpg",
            price: 250
        },
        {
            id: 2,
            name: "Glass Coffee Table",
            image: "https://example.com/images/glass-coffee-table.jpg",
            price: 150
        },
        {
            id: 3,
            name: "Office Work Table",
            image: "https://example.com/images/office-work-table.jpg",
            price: 300
        },
        {
            id: 4,
            name: "Round Side Table",
            image: "https://example.com/images/round-side-table.jpg",
            price: 120
        },
        {
            id: 5,
            name: "Foldable Laptop Table",
            image: "https://example.com/images/foldable-laptop-table.jpg",
            price: 80
        }
    ];

    if (req.query.search) {
        const filteredProducts = products.filter(proudct => proudct.name.toLowerCase().includes(req.query.search))

        return res.send(filteredProducts)
    }

    setTimeout(() => {
        return res.send(products)
    }, 3000);
})


app.listen(PORT, () => {
    console.log(`app is listening on http://localhost:${PORT}`)
})