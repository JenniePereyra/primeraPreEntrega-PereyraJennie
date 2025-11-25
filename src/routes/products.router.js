import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const router = Router();
const manager = new ProductManager();

router.get("/", async (req, res) => {
    const products = await manager.getAll();
    res.json(products);
});

router.get("/:id", async (req, res) => {
    const product = await manager.getById(req.params.id);
    if (!product) return res.status(404).json({ error: "Producto no encontrado" });
    res.json(product);
});

router.post("/", async (req, res) => {
    const newProduct = await manager.add(req.body);
    res.status(201).json(newProduct);
});

router.put("/:id", async (req, res) => {
    const updated = await manager.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "Producto no encontrado" });
    res.json(updated);
});

router.delete("/:id", async (req, res) => {
    const deleted = await manager.delete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Producto no encontrado" });
    res.json({ message: "Producto eliminado correctamente" });
});

export default router;