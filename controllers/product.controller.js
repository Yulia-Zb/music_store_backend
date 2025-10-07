import { Product } from "../models/Product.js";

function formatProduct(product) {
  return {
    id: product._id,
    title: product.title,
    price: product.price,
    brand: product.brand,
    description: product.description,
    imageUrl: product.file.imageUrl,
    category: product.category.name,
  };
}

class ProductController {
  async create(req, res) {
    try {
      const { title, price, brand, description, file, category } = req.body;
      const newProduct = await new Product({
        title,
        price,
        brand,
        description,
        file,
        category,
      }).save();
      res.status(201).json({ message: "Новый продукт успешно создан", product: newProduct });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const products = await Product.find()
        .populate("category", "name -_id")
        .populate("file", "imageUrl -_id");
      if (!products.length) {
        return res.status(404).json({ message: "Список товаров пуст" });
      }
      const formattedProduct = products.map(formatProduct);
      res.json(formattedProduct);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;
      const product = await Product.findById(id)
        .populate("category", "name -_id")
        .populate("file", "imageUrl -_id");
      if (!product) {
        return res.status(404).json({ message: `Товар с id: ${id} не найден` });
      }
      res.json(formatProduct(product));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  async update(req, res) {
    try {
      const { id } = req.params;
      const { title, price, brand, description, file, category } = req.body;
      const updatedProduct = await Product.findByIdAndUpdate(
        id,
        { title, price, brand, description, category },
        { new: true }
      );
      if (!updatedProduct) {
        return res.status(404).json({ message: `Товар с id: ${id} не найден` });
      }
      res.json({ message: "Товар успешно обновлен", product: updatedProduct });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  async delete(req, res) {
    try {
      const { id } = req.params;
      const productDeleted = await Product.findByIdAndDelete(id);
      if (!productDeleted) {
        return res.status(404).json({ message: `Товар с id: ${id} не найден` });
      }
      res.json({ message: "Товар успешно удален" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new ProductController();
