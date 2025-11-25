import fs from "fs";

class ProductManager {
    constructor(path = "./products.json") {
        this.path = path;
        if (!fs.existsSync(this.path)) {
            fs.writeFileSync(this.path, JSON.stringify([]));
        }
    }

    async getAll() {
        const data = await fs.promises.readFile(this.path, "utf-8");
        return JSON.parse(data);
    }

    async getById(id) {
        const products = await this.getAll();
        return products.find(p => p.id === Number(id)) || null;
    }

    async add(product) {
        const products = await this.getAll();
        const newProduct = {
            id: products.length > 0 ? products[products.length - 1].id + 1 : 1,
            ...product
        };
        products.push(newProduct);
        await fs.promises.writeFile(this.path, JSON.stringify(products, null, 2));
        return newProduct;
    }

    async update(id, updatedProduct) {
        const products = await this.getAll();
        const index = products.findIndex(p => p.id === Number(id));
        if (index === -1) return null;
        products[index] = { ...products[index], ...updatedProduct };
        await fs.promises.writeFile(this.path, JSON.stringify(products, null, 2));
        return products[index];
    }

    async delete(id) {
        const products = await this.getAll();
        const index = products.findIndex(p => p.id === Number(id));
        if (index === -1) return null;
        const deleted = products.splice(index, 1);
        await fs.promises.writeFile(this.path, JSON.stringify(products, null, 2));
        return deleted[0];
    }
}

export default ProductManager;

