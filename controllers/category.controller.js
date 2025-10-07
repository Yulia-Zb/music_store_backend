import { Category } from "../models/Category.js";

class CategoryController {
  async create(req, res) {
    try {
      const { name, description } = req.body;
      const newCategory = await new Category({ name, description }).save();
      res.status(201).json({ message: "Новая категория успешно создана", category: newCategory });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const categories = await Category.find().select("-__v");
      if (!categories.length) {
        return res.status(404).json({ message: "Список категорий пуст" });
      }
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;
      const category = await Category.findById(id).select("-__v");
      if (!category) {
        return res.status(404).json({ message: `Категория товара с id: ${id} не найдена` });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { name, description } = req.body;
      const updatedCategory = await Category.findByIdAndUpdate(
        id,
        { name, description },
        { new: true }
      );
      if (!updatedCategory) {
        return res.status(404).json({ message: `Категория товара с id: ${id} не найдена` });
      }
      res.json({ message: "Категория товара успешно обновлена", category: updatedCategory });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  async delete(req, res) {
    try {
      const { id } = req.params;
      const categoryDeleted = await Category.findByIdAndDelete(id);
      if (!categoryDeleted) {
        return res.status(404).json({ message: `Категория с id: ${id} не найдена` });
      }
      res.json({ message: "Категория успешно удалена" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new CategoryController();
