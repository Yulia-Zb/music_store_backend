import { User, Roles } from "../models/User.js";

class UserController {
  async makeManager(req, res) {
    try {
      const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
        {
          $set: { role: Roles.MANAGER },
        },
        { new: true }
      );
      res.json(updatedUser);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const users = await User.find({ role: { $ne: Roles.ADMIN } }).select("-__v");
      if (!users.length) {
        return res.status(404).json({ message: "Список пользователей пуст" });
      }
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  async getMe(req, res) {
    try {
      const user = await User.findById(req.userId).select("-__v");
      if (!user) {
        return res.status(404).json({ message: `Пользователь с id: ${req.userId} не найден` });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  async getById(req, res) {
    try {
      const { id } = req.params;
      const user = await User.findById(id).select("-__v");
      if (!user) {
        return res.status(404).json({ message: `Пользователь с id: ${id} не найден` });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { firstName, lastName, email, password } = req.body;
      const updatedUser = await User.findByIdAndUpdate(
        id,
        { firstName, lastName, email, password },
        { new: true }
      );
      if (!updatedUser) {
        return res.status(404).json({ message: `Пользователь с id: ${id} не найден` });
      }

      res.json({ message: "Пользователь успешно обновлен", user: updatedUser });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const userDeleted = await User.findByIdAndDelete(id);
      if (!userDeleted) {
        return res.status(404).json({ message: `Пользователь с id: ${id} не найден` });
      }
      res.json({ message: "Пользователь успешно удален" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new UserController();
