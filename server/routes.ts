import type { Express } from "express";
import { createServer, type Server } from "http";
import cookieParser from "cookie-parser";
import { storage } from "./storage";
import { hashPassword, comparePassword, generateToken, authMiddleware, adminMiddleware } from "./auth";
import { loginSchema, registerSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.use(cookieParser());

  app.post("/api/auth/register", async (req, res) => {
    try {
      const data = registerSchema.parse(req.body);
      const existing = await storage.getUserByEmail(data.email);
      if (existing) {
        return res.status(400).json({ message: "Email already registered" });
      }
      const passwordHash = await hashPassword(data.password);
      const user = await storage.createUser({
        fullName: data.fullName,
        email: data.email,
        passwordHash,
        role: "customer",
        phone: data.phone || null,
      });
      const token = generateToken(user.id, user.role);
      res.cookie("token", token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000, sameSite: "lax" });
      return res.json({ user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role } });
    } catch (err: any) {
      return res.status(400).json({ message: err.message || "Registration failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const data = loginSchema.parse(req.body);
      const user = await storage.getUserByEmail(data.email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      const valid = await comparePassword(data.password, user.passwordHash);
      if (!valid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      const token = generateToken(user.id, user.role);
      res.cookie("token", token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000, sameSite: "lax" });
      return res.json({ user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role } });
    } catch (err: any) {
      return res.status(400).json({ message: err.message || "Login failed" });
    }
  });

  app.post("/api/auth/logout", (_req, res) => {
    res.clearCookie("token");
    return res.json({ message: "Logged out" });
  });

  app.get("/api/auth/me", authMiddleware, async (req, res) => {
    const user = await storage.getUser(req.userId!);
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.json({ id: user.id, fullName: user.fullName, email: user.email, role: user.role, phone: user.phone });
  });

  app.get("/api/products", async (req, res) => {
    const { category, featured, gender } = req.query;
    const filters: any = { active: true };
    if (category) filters.category = category as string;
    if (featured === "true") filters.featured = true;
    if (gender) filters.gender = gender as string;
    const prods = await storage.getProducts(filters);
    return res.json(prods);
  });

  app.get("/api/products/:slug", async (req, res) => {
    const product = await storage.getProductBySlug(req.params.slug);
    if (!product) return res.status(404).json({ message: "Product not found" });
    return res.json(product);
  });

  app.get("/api/cart", authMiddleware, async (req, res) => {
    const items = await storage.getCartItems(req.userId!);
    return res.json(items);
  });

  app.post("/api/cart", authMiddleware, async (req, res) => {
    const { productId, quantity } = req.body;
    const item = await storage.addToCart({ userId: req.userId!, productId, quantity: quantity || 1 });
    return res.json(item);
  });

  app.patch("/api/cart/:id", authMiddleware, async (req, res) => {
    const { quantity } = req.body;
    if (!quantity || quantity < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }
    const cartItems = await storage.getCartItems(req.userId!);
    const item = cartItems.find(i => i.id === parseInt(req.params.id));
    if (!item) return res.status(404).json({ message: "Cart item not found" });
    const updated = await storage.updateCartItem(parseInt(req.params.id), quantity);
    return res.json(updated);
  });

  app.delete("/api/cart/:id", authMiddleware, async (req, res) => {
    const cartItems = await storage.getCartItems(req.userId!);
    const item = cartItems.find(i => i.id === parseInt(req.params.id));
    if (!item) return res.status(404).json({ message: "Cart item not found" });
    await storage.removeFromCart(parseInt(req.params.id));
    return res.json({ message: "Removed" });
  });

  app.post("/api/orders", authMiddleware, async (req, res) => {
    try {
      const { shippingAddress, paymentMethod, discountCode } = req.body;
      const cartItems = await storage.getCartItems(req.userId!);
      if (cartItems.length === 0) {
        return res.status(400).json({ message: "Cart is empty" });
      }

      let subtotal = 0;
      for (const item of cartItems) {
        const price = parseFloat(item.product.price);
        const discount = item.product.discountPercentage || 0;
        const finalPrice = price * (1 - discount / 100);
        subtotal += finalPrice * item.quantity;
      }

      let discountPercent = 0;
      if (discountCode) {
        const dc = await storage.getDiscountCode(discountCode);
        if (dc && dc.active) {
          discountPercent = dc.percentage;
        }
      }

      const totalAmount = (subtotal * (1 - discountPercent / 100)).toFixed(2);

      const order = await storage.createOrder({
        userId: req.userId!,
        status: "pending",
        paymentMethod: paymentMethod || "cod",
        paymentStatus: paymentMethod === "cod" ? "pending" : "pending",
        totalAmount,
        shippingAddress,
      });

      for (const item of cartItems) {
        const price = parseFloat(item.product.price);
        const discount = item.product.discountPercentage || 0;
        const finalPrice = price * (1 - discount / 100);
        await storage.createOrderItem({
          orderId: order.id,
          productId: item.productId!,
          quantity: item.quantity,
          priceSnapshot: finalPrice.toFixed(2),
        });
      }

      await storage.clearCart(req.userId!);
      return res.json(order);
    } catch (err: any) {
      return res.status(400).json({ message: err.message || "Order failed" });
    }
  });

  app.get("/api/orders", authMiddleware, async (req, res) => {
    const userOrders = await storage.getOrders(req.userId!);
    return res.json(userOrders);
  });

  app.get("/api/orders/:id", authMiddleware, async (req, res) => {
    const order = await storage.getOrder(parseInt(req.params.id));
    if (!order) return res.status(404).json({ message: "Order not found" });
    if (order.userId !== req.userId && req.userRole !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }
    const items = await storage.getOrderItems(order.id);
    return res.json({ ...order, items });
  });

  app.post("/api/discount/validate", async (req, res) => {
    const { code } = req.body;
    const dc = await storage.getDiscountCode(code);
    if (!dc || !dc.active) {
      return res.status(404).json({ message: "Invalid discount code" });
    }
    if (dc.expiresAt && new Date(dc.expiresAt) < new Date()) {
      return res.status(400).json({ message: "Discount code expired" });
    }
    return res.json({ percentage: dc.percentage });
  });

  app.get("/api/admin/products", authMiddleware, adminMiddleware, async (_req, res) => {
    const prods = await storage.getProducts();
    return res.json(prods);
  });

  app.post("/api/admin/products", authMiddleware, adminMiddleware, async (req, res) => {
    try {
      const product = await storage.createProduct(req.body);
      return res.json(product);
    } catch (err: any) {
      return res.status(400).json({ message: err.message || "Failed to create product" });
    }
  });

  app.patch("/api/admin/products/:id", authMiddleware, adminMiddleware, async (req, res) => {
    const product = await storage.updateProduct(parseInt(req.params.id), req.body);
    return res.json(product);
  });

  app.delete("/api/admin/products/:id", authMiddleware, adminMiddleware, async (req, res) => {
    await storage.deleteProduct(parseInt(req.params.id));
    return res.json({ message: "Deleted" });
  });

  app.get("/api/admin/orders", authMiddleware, adminMiddleware, async (_req, res) => {
    const allOrders = await storage.getOrders();
    return res.json(allOrders);
  });

  app.patch("/api/admin/orders/:id", authMiddleware, adminMiddleware, async (req, res) => {
    const order = await storage.updateOrder(parseInt(req.params.id), req.body);
    return res.json(order);
  });

  app.get("/api/admin/users", authMiddleware, adminMiddleware, async (_req, res) => {
    const allUsers = await storage.getAllUsers();
    return res.json(allUsers.map(u => ({ id: u.id, fullName: u.fullName, email: u.email, role: u.role, phone: u.phone, createdAt: u.createdAt })));
  });

  app.get("/api/admin/discount-codes", authMiddleware, adminMiddleware, async (_req, res) => {
    const codes = await storage.getDiscountCodes();
    return res.json(codes);
  });

  app.post("/api/admin/discount-codes", authMiddleware, adminMiddleware, async (req, res) => {
    try {
      const code = await storage.createDiscountCode(req.body);
      return res.json(code);
    } catch (err: any) {
      return res.status(400).json({ message: err.message || "Failed to create code" });
    }
  });

  app.get("/api/admin/stats", authMiddleware, adminMiddleware, async (_req, res) => {
    const allOrders = await storage.getOrders();
    const allUsers = await storage.getAllUsers();
    const allProducts = await storage.getProducts();

    const totalRevenue = allOrders
      .filter(o => o.paymentStatus === "paid" || o.status === "delivered")
      .reduce((sum, o) => sum + parseFloat(o.totalAmount), 0);

    const ordersByStatus: Record<string, number> = {};
    allOrders.forEach(o => {
      ordersByStatus[o.status] = (ordersByStatus[o.status] || 0) + 1;
    });

    return res.json({
      totalRevenue,
      totalOrders: allOrders.length,
      totalCustomers: allUsers.filter(u => u.role === "customer").length,
      totalProducts: allProducts.length,
      ordersByStatus,
      recentOrders: allOrders.slice(0, 5),
    });
  });

  return httpServer;
}
