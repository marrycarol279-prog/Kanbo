import express from 'express'

const Router = express.Router()

Router.get('/signup',(req,res,next) => {
    res.send('signup')
})

Router.get('/login',(req,res) => {
    res.send('login')
})
export default Router