import express from 'express';
import dotenv from 'dotenv';
import apiRoutes from './routes/auth.route.js'
import messageRoutes from './routes/message.route.js'

const app = express();
const PORT = process.env.PORT || 3000;

app.use("/api/auth", apiRoutes);
app.use('/api/messages', messageRoutes);


app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`)
});