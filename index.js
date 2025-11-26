import express from 'express';
import cors from "cors";
import { PORT } from './src/config/config.js';
import { RouterUser } from './src/router/userRouter.js';
import { QuoteRouter } from './src/router/quoteRouter.js';
import { sequelize } from "./src/db/conexion.js";
import './src/relations/relationsTables.js';

const _PORT = PORT || 3000;
const app = express();

app.use(cors({
    origin: [
        'http://localhost:5173',
        'https://quotes-espam.netlify.app',
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true })); 

app.use('/api', RouterUser);
app.use('/api', QuoteRouter);

const main = async () => {
    try {
        await sequelize.authenticate();
        console.log('Base de datos conectada.'); 
        await sequelize.sync({ alter: false });
        
        app.listen(_PORT, '0.0.0.0', () => {
            console.log(`Servidor corriendo en el puerto => ${_PORT}`); 
        });
    } catch (error) {
        console.log(`Error ${error}`); 
    }
}

main();