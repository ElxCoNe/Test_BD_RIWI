import { Router } from 'express';
import multer from 'multer';
import * as up from '../controllers/upload.controller.js';

const router = Router();
const upload = multer({ dest: 'uploads/' });

// endpoint logs
router.get('/logs', up.listarLogs);

// TABLAS FUERTES
router.post('/api/upload/suppliers', upload.single('archivo'), up.uploadSuppliers);
router.post('/api/upload/categories', upload.single('archivo'), up.uploadCategories);
router.post('/api/upload/customers', upload.single('archivo'), up.uploadCustomers);


// TABLAS DEBILES
router.post('/api/upload/products', upload.single('archivo'), up.uploadProducts);
router.post('/api/upload/transactionPrincipal', upload.single('archivo'), up.uploadTransactionPrincipal);
router.post('/api/upload/transactionDetails', upload.single('archivo'), up.uploadTransactionDetails);

export default router;