import { File } from "../models/File.js";

class FileController {
  async create(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "Вы можете загружать только изображение" });
      }
      const { filename } = req.file;
      const imageUrl = `/uploads/${filename}`;
      const newFile = await new File({ filename, imageUrl }).save();
      res.status(201).json({ message: "Файл успешно загружен", file: newFile });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
  async getAll(req, res) {
    try {
      const files = await File.find();
      if (!files.length) {
        return res.status(404).json({ message: "Список файлов пуст" });
      }
      res.json(files);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;
      const file = await File.findById(id);
      if (!file) {
        return res.status(404).json({ message: `Файл с id ${id} не найден` });
      }
      res.json(file);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const updatedFile = await File.findByIdAndUpdate(
        id,
        {
          filename: req.file.filename,
          imageUrl: `/uploads/${req.file.filename}`,
        },
        { new: true }
      );
      if (!updatedFile) {
        return res.status(404).json({ message: `Файл с id: ${id} не найден` });
      }
      res.json({ message: "Файл успешно обновлён", file: updatedFile });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deletedFile = await File.findByIdAndDelete(id);
      if (!deletedFile) {
        return res.status(404).json({ message: `Файл с id: ${id} не найден` });
      }
      res.json({ message: "Файл успешно удален" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

export default new FileController();
