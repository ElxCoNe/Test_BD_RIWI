import { Router } from "express";
import * as supplier from "../controllers/supplier.controller.js";

const router = Router();

// CRUD suppliers
router.get("/api/supplier", supplier.listSupplier);
router.get("/api/supplier/:id", supplier.getSupplier);
router.post("/api/supplier", supplier.createSupplier);
router.put("/api/supplier/:id", supplier.updateSupplier);
router.delete("/api/supplier/:id", supplier.deleteSupplier);

export default router;