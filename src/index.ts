import express from "express";
import  eventRoutes from "./routes/eventRoutes"

const app= express();

app.use(express.json());

app.use('/api/events', eventRoutes);

app.listen(3000, ()=>{
    console.log('Server started on port 3000');
})
