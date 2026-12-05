import express from 'express'

const app = express()

app.get('/kanbo',(req,res) => {
    res.send("Hello kanbos")
})

app.listen(3000)