import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";

function formattedOrder(order) {
  return {
    user: {
      fullName: `${order.user.firstName} ${order.user.lastName}`,
    },
    products: order.products.map(item => {
      return {
        title: item.product.title,
        price: item.product.price,
        brand: item.product.brand,
        quantity: item.quantity,
      };
    }),
    totalPrice: order.totalPrice,
    orderDate: order.createdAt,
    id: order._id,
  };
}

class OrderController {
  async create(req, res) {
    try {
      const { user, products } = req.body;
      let totalPrice = 0;

      for (const item of products) {
        const product = await Product.findById(item.product);
        if (!product) {
          return res.status(404).json({ message: "Товар не найден" });
        }
        totalPrice += product.price * item.quantity;
      }
      const newOrder = await new Order({ user, products, totalPrice }).save();
      res.status(201).json({ message: "Новый заказ успешно создан", order: newOrder });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  async getAll(req, res) {
    try {
      const orders = await Order.find()
        .select("-__v")
        .populate("user", "firstName lastName -_id")
        .populate("products.product", "title price brand -_id");
      if (!orders.length) {
        return res.status(404).json({ message: "Список заказов пуст" });
      }
      const formattedOrders = orders.map(formattedOrder);
      res.json(formattedOrders);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getMyOrders(req, res) {
    try {
      const userId = req.userId;
      const orders = await Order.find({ user: userId })
        .select("-__v")
        .populate("user", "firstName lastName -_id")
        .populate("products.product", "title price")
        .sort({ createdAt: -1 });
      if (!orders.length) {
        return res.status(404).json({ message: "У вас пока нет заказов" });
      }

      const formattedOrders = orders.map(formattedOrder);
      res.json(formattedOrders);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  async getById(req, res) {
    try {
      const { id } = req.params;
      const order = await Order.findById(id)
        .select("-__v")
        .populate("user", "firstName lastName -_id")
        .populate("products.product", "title price brand -_id");
      if (!order) {
        return res.status(404).json({ message: `Заказ с id: ${id} не найден` });
      }
      res.json(formattedOrder(order));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  async update(req, res) {
    try {
      const { id } = req.params;
      const { user, products } = req.body;

      let totalPrice = 0;
      for (const item of products) {
        const product = await Product.findById(item.product);
        if (!product) {
          return res.status(404).json({ message: "Товар не найден" });
        }
        totalPrice += product.price * item.quantity;
      }
      const updatedOrder = await Order.findByIdAndUpdate(
        id,
        { user, products, totalPrice },
        { new: true }
      );
      if (!updatedOrder) {
        return res.status(404).json({ message: `Заказ с id: ${id} не найден` });
      }
      res.json({ message: "Заказ успешно обновлён", order: updatedOrder });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  async delete(req, res) {
    try {
      const { id } = req.params;
      const orderDeleted = await Order.findByIdAndDelete(id);
      if (!orderDeleted) {
        return res.status(404).json({ message: `Заказ с id: ${id} не найден` });
      }
      res.json({ message: "Заказ успешно удален" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new OrderController();
