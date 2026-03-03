import pool from "../db.js";
import { saveLog } from "../mongo.js";

// GET /api/supplier
export const listSupplier = async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM supplier ORDER BY id DESC");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: "internal server error", detail: err.message });
    }
};

// GET /api/supplier/:id  
export const getSupplier = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query("SELECT * FROM supplier WHERE id = ?", [id]);

        if (!rows.length) return res.status(404).json({ error: "supplier not found" });

        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: "internal server error", detail: err.message });
    }
};

// POST /api/supplier 
export const createSupplier = async (req, res) => {
    try {
        const { id, name, email } = req.body;

    
        if (!id || !name || !email) {
            return res.status(400).json({ error: "id, name and email are required" });
        }

        await pool.query("INSERT INTO supplier (id, name, email) VALUES (?, ?, ?)", [id, name, email]);
        await saveLog("CREATE supplier");

        res.status(201).json({ ok: true, message: "supplier created" });
    } catch (err) {
        res.status(500).json({ error: "Error creating supplier", detail: err.message });
    }
};

// PUT /api/supplier/:id  
export const updateSupplier = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;
        

        if (!name) {
            return res.status(400).json({ error: "name is required" });
        }

        const [result] = await pool.query(
            "UPDATE supplier SET name = ? WHERE id = ?",
            [name, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "supplier not found" });
        }

        await saveLog("UPDATE supplier");
        res.json({ ok: true, message: "supplier updated" });
    } catch (err) {
        res.status(500).json({ error: "Error updating supplier", detail: err.message });
    }
};

// DELETE /api/supplier/:id  
export const deleteSupplier = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await pool.query("DELETE FROM supplier WHERE id = ?", [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "supplier not found" });
        }

        await saveLog("DELETE supplier");
        res.json({ ok: true, message: "supplier deleted" });
    } catch (err) {
        res.status(500).json({ error: "Error deleting supplier", detail: err.message });
    }
};