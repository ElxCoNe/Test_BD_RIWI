import fs from 'fs';
import { parse } from 'csv-parse';
import pool from '../db.js';
import { saveLog, getLogs } from '../mongo.js';


// GET /logs
export const listarLogs = async (req, res) => {
    try {
        const logs = await getLogs();
        res.json(logs);
    } catch (err) {
        res.status(500).json({ error: 'internal server error mongoDB', detail: err.message });
    }
};


//TABLAS FUERTES

// POST /api/upload/suppliers
export const uploadSuppliers = (req, res) => {
    const rows = [];

    fs.createReadStream(req.file.path)
        .pipe(parse({ columns: true, trim: true }))
        .on('data', (row) => rows.push(row))
        .on('end', async () => {
            try {
                if (rows.length) {
                    const values = rows.map(r => `('${r.id}','${r.name}','${r.email}')`).join(',');
                    await pool.query(`INSERT INTO supplier (id,name,email) VALUES ${values}`);

                    await saveLog('INSERT supplier'); // ✅ log
                }
                res.json({ ok: true, total: rows.length });
            } catch (err) {
                res.status(500).json({ error: 'Error insertando datos', detail: err.message });
            } finally {
                fs.unlink(req.file.path, () => { });
            }
        });
};

// POST /api/upload/categories
export const uploadCategories = (req, res) => {
    const rows = [];

    fs.createReadStream(req.file.path)
        .pipe(parse({ columns: true, trim: true }))
        .on('data', (row) => rows.push(row))
        .on('end', async () => {
            try {
                if (rows.length) {
                    const values = rows.map(r => `('${r.id}','${r.name}')`).join(',');
                    await pool.query(`INSERT INTO category (id,name) VALUES ${values}`);

                    await saveLog('INSERT category'); 
                }
                res.json({ ok: true, total: rows.length });
            } catch (err) {
                res.status(500).json({ error: 'Error insertando datos', detail: err.message });
            } finally {
                fs.unlink(req.file.path, () => { });
            }
        });
};

// POST /api/upload/customers
export const uploadCustomers = (req, res) => {
    const rows = [];

    fs.createReadStream(req.file.path)
        .pipe(parse({ columns: true, trim: true }))
        .on('data', (row) => rows.push(row))
        .on('end', async () => {
            try {
                if (rows.length) {
                    const values = rows.map(r => `('${r.id}','${r.name}','${r.email}','${r.address}','${r.phone}')`).join(',');
                    await pool.query(`INSERT INTO customer (id,name,email,address,phone) VALUES ${values}`);

                    await saveLog('INSERT customer'); 
                }
                res.json({ ok: true, total: rows.length });
            } catch (err) {
                res.status(500).json({ error: 'Error insertando datos', detail: err.message });
            } finally {
                fs.unlink(req.file.path, () => { });
            }
        });
};


// POST /api/upload/products
export const uploadProducts = (req, res) => {
    const rows = [];

    fs.createReadStream(req.file.path)
        .pipe(parse({ columns: true, trim: true }))
        .on('data', (row) => rows.push(row))
        .on('end', async () => {
            try {
                if (rows.length) {
                    const values = rows.map(r => `('${r.id}','${r.name}','${r.category_id}','${r.sku}','${r.unit_price}','${r.supplier_id}')`).join(',');
                    await pool.query(`INSERT INTO product (id,name,category_id,sku,unit_price,supplier_id) VALUES ${values}`);

                    await saveLog('INSERT product'); 
                }
                res.json({ ok: true, total: rows.length });
            } catch (err) {
                res.status(500).json({ error: 'Error insertando datos', detail: err.message });
            } finally {
                fs.unlink(req.file.path, () => { });
            }
        });
};

// TABLAS DEBILES
// POST /api/upload/transactionPrincipal
export const uploadTransactionPrincipal = (req, res) => {
    const rows = [];

    fs.createReadStream(req.file.path)
        .pipe(parse({ columns: true, trim: true }))
        .on('data', (row) => rows.push(row))
        .on('end', async () => {
            try {
                if (rows.length) {
                    const values = rows.map(r => `('${r.id}','${r.date}','${r.customer_id}')`).join(',');
                    await pool.query(`INSERT INTO transaction_principal (id,date,customer_id) VALUES ${values}`);

                    await saveLog('INSERT transaction_principal'); 
                }
                res.json({ ok: true, total: rows.length });
            } catch (err) {
                res.status(500).json({ error: 'Error insertando datos', detail: err.message });
            } finally {
                fs.unlink(req.file.path, () => { });
            }
        });
};


// POST /api/upload/transactionDetails
export const uploadTransactionDetails = (req, res) => {
    const rows = [];

    fs.createReadStream(req.file.path)
        .pipe(parse({ columns: true, trim: true }))
        .on('data', (row) => rows.push(row))
        .on('end', async () => {
            try {
                if (rows.length) {
                    const values = rows.map(r => `('${r.id}','${r.transaction_id}','${r.product_id}','${r.quantity}','${r.total_line_value}')`).join(',');
                    await pool.query(`INSERT INTO transaction_detail (id,transaction_id,product_id,quantity,total_line_value) VALUES ${values}`);

                    await saveLog('INSERT transaction_detail'); 
                }
                res.json({ ok: true, total: rows.length });
            } catch (err) {
                res.status(500).json({ error: 'Error insertando datos', detail: err.message });
            } finally {
                fs.unlink(req.file.path, () => { });
            }
        });
};

