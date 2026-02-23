import express from 'express'

const router = express.Router()

router.get('/me', (req,res) => {
    res.send("I am a Server running on port 4000...")
})

export {router}