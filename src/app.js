import express from 'express';
import uploadRoutes from './routes/upload.routes.js';
import supplierRoutes from "./routes/supplier.routes.js";

const app = express();
app.use(express.json());

app.use(uploadRoutes);
app.use(supplierRoutes);

export default app;