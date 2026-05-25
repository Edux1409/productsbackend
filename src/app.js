import express from 'express';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import productRoutes from './routes/products.routes.js';
//Importamos las rutas para usuarios
import authRoutes from './routes/auth.routes.js';
import cors from 'cors';
import dotenv from 'dotenv';
import { sanitizeMongoInput }  from 'express-v5-mongo-sanitize';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit'

//Configuramos la lectura de las variables de ambiente para leer la variable de ambiente en paquete
dotenv.config();

console.log('BackEnd ' , process.env.BASE_URL_BACKEND);


//Importamos las rutas para las ordenes
import orderRoutes from './routes/order.routes.js';


const app = express();

//denegar cualquier tipo de framing

app.use ((req,res,next)=>{
    res.setHeader('X-Frame-Options','DENY');
    next();
});
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());
app.use(sanitizeMongoInput);
app.use(cookieParser());
app.use(cors({ credentials: true,
            origin: [process.env.BASE_URL_BACKEND,process.env.BASE_URL_FRONTEND],
            methods: ['GET', 'POST', 'PUT', 'DELETE'],
            allowedHeaders: ['Content-Type'],
            credentials: true,
        }));
app.use(express.urlencoded({ extended: false}));

//Configuraciones estrictas para prevenir escaneos
const scanLimiter =rateLimit({
    windowMs: 15 * 60 + 1000, //15 minutos
    max: 100,                   //maximo de 100 peticiones
    message: { error: ['Demasiadoas peticiones, intente mas tarde']},
    standardHeaders: true,
    legacyHeaders: false,
    //Bloquea Ip que excedan el limite
    skip: (req) => false, //No saltar ninguna peticion
})
app.use(scanLimiter);

//Indicamos el servidor que utilice las rutas del onjeto AuthRoutes
app.use('/api/', authRoutes);
app.use('/api/', productRoutes);
app.use('/api/', orderRoutes);
app.get('/', (req, res)=>{
  res.json({
    message: "Bienvenido al API REST de Productos",
    version: "1.0.0",
    rutasDisponibles: [
      { endpoint: "/api/register", method:"POST", description: "Registrar un nuevo usuario" },
      { endpoint: "/api/login", method:"POST", description: "Iniciar sesión" },
      { endpoint: "/", method: "GET", description: "Ruta inicial de la aplicación"}
    ]
  });
}); //Fin de app.get /
// Health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'ProductosApp API se está ejecutando correctamente'
  });
});
// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

export default app;