import express from "express"
import {router as userRoutes} from './routes/healthRoutes'
const app = express()
const PORT = 4000
app.use(express.json())

app.use("/users", userRoutes);

app.listen(PORT,() => {
    console.log(`Server running on http://localhost:${PORT}`);
})