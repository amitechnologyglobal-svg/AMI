import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useLocation } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  BarChart3,
  Package,
  ShoppingCart,
  Users,
  Plus,
  Pencil,
  Trash2,
  Tag,
  DollarSign,
  TrendingUp,
} from "lucide-react";
import type { Product, Order, DiscountCode } from "@shared/schema";

export default function Admin() {
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();

  if (loading) return <div className="min-h-screen" />;

  if (!user || user.role !== "admin") {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-12">
          <p className="text-xs tracking-luxe text-muted-foreground uppercase mb-4">Administration</p>
          <h1 className="font-display text-4xl" data-testid="text-admin-title">Dashboard</h1>
        </motion.div>

        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="bg-muted/30 p-1 rounded-none" data-testid="admin-tabs">
            <TabsTrigger value="overview" className="rounded-none text-xs tracking-wider" data-testid="tab-overview">
              <BarChart3 className="w-4 h-4 mr-2" />Overview
            </TabsTrigger>
            <TabsTrigger value="products" className="rounded-none text-xs tracking-wider" data-testid="tab-products">
              <Package className="w-4 h-4 mr-2" />Products
            </TabsTrigger>
            <TabsTrigger value="orders" className="rounded-none text-xs tracking-wider" data-testid="tab-orders">
              <ShoppingCart className="w-4 h-4 mr-2" />Orders
            </TabsTrigger>
            <TabsTrigger value="customers" className="rounded-none text-xs tracking-wider" data-testid="tab-customers">
              <Users className="w-4 h-4 mr-2" />Customers
            </TabsTrigger>
            <TabsTrigger value="discounts" className="rounded-none text-xs tracking-wider" data-testid="tab-discounts">
              <Tag className="w-4 h-4 mr-2" />Discounts
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview"><OverviewTab /></TabsContent>
          <TabsContent value="products"><ProductsTab /></TabsContent>
          <TabsContent value="orders"><OrdersTab /></TabsContent>
          <TabsContent value="customers"><CustomersTab /></TabsContent>
          <TabsContent value="discounts"><DiscountsTab /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function OverviewTab() {
  const { data: stats } = useQuery<{
    totalRevenue: number;
    totalOrders: number;
    totalCustomers: number;
    totalProducts: number;
    ordersByStatus: Record<string, number>;
  }>({ queryKey: ["/api/admin/stats"] });

  const metrics = [
    { label: "Revenue", value: `$${(stats?.totalRevenue || 0).toFixed(2)}`, icon: DollarSign },
    { label: "Orders", value: stats?.totalOrders || 0, icon: ShoppingCart },
    { label: "Customers", value: stats?.totalCustomers || 0, icon: Users },
    { label: "Products", value: stats?.totalProducts || 0, icon: Package },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="border border-border p-6"
            data-testid={`stat-${m.label.toLowerCase()}`}
          >
            <div className="flex items-center gap-2 mb-3">
              <m.icon className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs tracking-wider text-muted-foreground uppercase">{m.label}</span>
            </div>
            <p className="font-display text-2xl">{m.value}</p>
          </motion.div>
        ))}
      </div>

      {stats?.ordersByStatus && Object.keys(stats.ordersByStatus).length > 0 && (
        <div className="border border-border p-6">
          <h3 className="text-xs tracking-wider text-muted-foreground uppercase mb-4">Orders by Status</h3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {Object.entries(stats.ordersByStatus).map(([status, count]) => (
              <div key={status}>
                <p className="text-2xl font-display">{count}</p>
                <p className="text-xs text-muted-foreground capitalize">{status}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ProductsTab() {
  const { toast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: "", slug: "", description: "", price: "", discountPercentage: 0,
    stockQuantity: 0, category: "Eau de Parfum", featured: false, active: true,
    topNotes: "", heartNotes: "", baseNotes: "", volume: "100ml",
    seoTitle: "", seoDescription: "", mainImage: "",
  });

  const { data: products } = useQuery<Product[]>({ queryKey: ["/api/admin/products"] });

  const createProduct = useMutation({
    mutationFn: async () => {
      const slug = form.slug || form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+$/, "");
      const body = { ...form, slug, price: form.price, discountPercentage: form.discountPercentage || 0 };
      if (editId) {
        await apiRequest("PATCH", `/api/admin/products/${editId}`, body);
      } else {
        await apiRequest("POST", "/api/admin/products", body);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      setShowForm(false);
      setEditId(null);
      resetForm();
      toast({ title: editId ? "Product updated" : "Product created" });
    },
    onError: (err: Error) => toast({ title: "Error", description: err.message, variant: "destructive" }),
  });

  const deleteProduct = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({ title: "Product deleted" });
    },
  });

  function resetForm() {
    setForm({
      name: "", slug: "", description: "", price: "", discountPercentage: 0,
      stockQuantity: 0, category: "Eau de Parfum", featured: false, active: true,
      topNotes: "", heartNotes: "", baseNotes: "", volume: "100ml",
      seoTitle: "", seoDescription: "", mainImage: "",
    });
  }

  function editProduct(p: Product) {
    setEditId(p.id);
    setForm({
      name: p.name, slug: p.slug, description: p.description, price: p.price,
      discountPercentage: p.discountPercentage || 0, stockQuantity: p.stockQuantity,
      category: p.category, featured: p.featured || false, active: p.active !== false,
      topNotes: p.topNotes || "", heartNotes: p.heartNotes || "", baseNotes: p.baseNotes || "",
      volume: p.volume || "100ml", seoTitle: p.seoTitle || "", seoDescription: p.seoDescription || "",
      mainImage: p.mainImage || "",
    });
    setShowForm(true);
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center gap-4">
        <h3 className="font-display text-xl">Products ({products?.length || 0})</h3>
        <Button
          variant="outline"
          className="rounded-none text-xs tracking-wider"
          onClick={() => { resetForm(); setEditId(null); setShowForm(!showForm); }}
          data-testid="button-add-product"
        >
          <Plus className="w-4 h-4 mr-2" />{showForm ? "Cancel" : "Add Product"}
        </Button>
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="border border-border p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs tracking-wider uppercase text-muted-foreground">Name</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-none mt-1" data-testid="input-product-name" />
            </div>
            <div>
              <Label className="text-xs tracking-wider uppercase text-muted-foreground">Slug</Label>
              <Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto-generated" className="rounded-none mt-1" />
            </div>
            <div>
              <Label className="text-xs tracking-wider uppercase text-muted-foreground">Price</Label>
              <Input type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="rounded-none mt-1" data-testid="input-product-price" />
            </div>
            <div>
              <Label className="text-xs tracking-wider uppercase text-muted-foreground">Discount %</Label>
              <Input type="number" value={form.discountPercentage} onChange={(e) => setForm({ ...form, discountPercentage: parseInt(e.target.value) || 0 })} className="rounded-none mt-1" />
            </div>
            <div>
              <Label className="text-xs tracking-wider uppercase text-muted-foreground">Stock</Label>
              <Input type="number" value={form.stockQuantity} onChange={(e) => setForm({ ...form, stockQuantity: parseInt(e.target.value) || 0 })} className="rounded-none mt-1" />
            </div>
            <div>
              <Label className="text-xs tracking-wider uppercase text-muted-foreground">Category</Label>
              <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                <SelectTrigger className="rounded-none mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Eau de Parfum">Eau de Parfum</SelectItem>
                  <SelectItem value="Parfum">Parfum</SelectItem>
                  <SelectItem value="Eau de Toilette">Eau de Toilette</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs tracking-wider uppercase text-muted-foreground">Volume</Label>
              <Input value={form.volume} onChange={(e) => setForm({ ...form, volume: e.target.value })} className="rounded-none mt-1" />
            </div>
            <div className="flex items-center gap-6 pt-6">
              <div className="flex items-center gap-2">
                <Switch checked={form.featured} onCheckedChange={(v) => setForm({ ...form, featured: v })} />
                <Label className="text-xs">Featured</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={form.active} onCheckedChange={(v) => setForm({ ...form, active: v })} />
                <Label className="text-xs">Active</Label>
              </div>
            </div>
          </div>
          <div>
            <Label className="text-xs tracking-wider uppercase text-muted-foreground">Description</Label>
            <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="rounded-none mt-1 min-h-[100px]" data-testid="input-product-description" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label className="text-xs tracking-wider uppercase text-muted-foreground">Top Notes</Label>
              <Input value={form.topNotes} onChange={(e) => setForm({ ...form, topNotes: e.target.value })} className="rounded-none mt-1" />
            </div>
            <div>
              <Label className="text-xs tracking-wider uppercase text-muted-foreground">Heart Notes</Label>
              <Input value={form.heartNotes} onChange={(e) => setForm({ ...form, heartNotes: e.target.value })} className="rounded-none mt-1" />
            </div>
            <div>
              <Label className="text-xs tracking-wider uppercase text-muted-foreground">Base Notes</Label>
              <Input value={form.baseNotes} onChange={(e) => setForm({ ...form, baseNotes: e.target.value })} className="rounded-none mt-1" />
            </div>
          </div>
          <Button
            onClick={() => createProduct.mutate()}
            disabled={createProduct.isPending || !form.name || !form.price || !form.description}
            className="rounded-none text-xs tracking-wider"
            data-testid="button-save-product"
          >
            {createProduct.isPending ? "Saving..." : editId ? "Update Product" : "Create Product"}
          </Button>
        </motion.div>
      )}

      <div className="space-y-2">
        {products?.map((product) => (
          <div key={product.id} className="border border-border p-4 flex flex-wrap items-center justify-between gap-4" data-testid={`admin-product-${product.id}`}>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <h4 className="font-medium text-sm">{product.name}</h4>
                {product.featured && <span className="text-[10px] tracking-wider uppercase bg-foreground text-background px-2 py-0.5">Featured</span>}
                {!product.active && <span className="text-[10px] tracking-wider uppercase bg-muted text-muted-foreground px-2 py-0.5">Inactive</span>}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {product.category} — ${product.price} — Stock: {product.stockQuantity}
              </p>
            </div>
            <div className="flex gap-2">
              <Button size="icon" variant="ghost" onClick={() => editProduct(product)} data-testid={`button-edit-${product.id}`}>
                <Pencil className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" onClick={() => deleteProduct.mutate(product.id)} data-testid={`button-delete-${product.id}`}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrdersTab() {
  const { toast } = useToast();
  const { data: orders } = useQuery<Order[]>({ queryKey: ["/api/admin/orders"] });

  const updateOrder = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      await apiRequest("PATCH", `/api/admin/orders/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({ title: "Order updated" });
    },
  });

  const statuses = ["pending", "paid", "preparing", "shipped", "delivered", "cancelled"];

  return (
    <div className="space-y-6">
      <h3 className="font-display text-xl">Orders ({orders?.length || 0})</h3>
      <div className="space-y-2">
        {orders?.map((order) => (
          <div key={order.id} className="border border-border p-4 flex flex-wrap items-center justify-between gap-4" data-testid={`admin-order-${order.id}`}>
            <div>
              <p className="text-sm font-medium">Order #{order.id}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {new Date(order.createdAt!).toLocaleDateString()} — {order.paymentMethod.toUpperCase()} — ${parseFloat(order.totalAmount).toFixed(2)}
              </p>
            </div>
            <Select value={order.status} onValueChange={(v) => updateOrder.mutate({ id: order.id, status: v })}>
              <SelectTrigger className="w-36 rounded-none text-xs" data-testid={`select-status-${order.id}`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statuses.map((s) => (
                  <SelectItem key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ))}
        {(!orders || orders.length === 0) && (
          <p className="text-center py-12 text-muted-foreground font-light">No orders yet</p>
        )}
      </div>
    </div>
  );
}

function CustomersTab() {
  const { data: customers } = useQuery<any[]>({ queryKey: ["/api/admin/users"] });

  return (
    <div className="space-y-6">
      <h3 className="font-display text-xl">Customers ({customers?.length || 0})</h3>
      <div className="space-y-2">
        {customers?.map((c: any) => (
          <div key={c.id} className="border border-border p-4 flex flex-wrap items-center justify-between gap-4" data-testid={`admin-customer-${c.id}`}>
            <div>
              <p className="text-sm font-medium">{c.fullName}</p>
              <p className="text-xs text-muted-foreground mt-1">{c.email}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] tracking-wider uppercase bg-muted px-2 py-0.5">{c.role}</span>
              <span className="text-xs text-muted-foreground">
                {new Date(c.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DiscountsTab() {
  const { toast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [code, setCode] = useState("");
  const [percentage, setPercentage] = useState("");

  const { data: codes } = useQuery<DiscountCode[]>({ queryKey: ["/api/admin/discount-codes"] });

  const createCode = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/admin/discount-codes", {
        code: code.toUpperCase(),
        percentage: parseInt(percentage),
        active: true,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/discount-codes"] });
      setShowForm(false);
      setCode("");
      setPercentage("");
      toast({ title: "Discount code created" });
    },
    onError: (err: Error) => toast({ title: "Error", description: err.message, variant: "destructive" }),
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center gap-4">
        <h3 className="font-display text-xl">Discount Codes ({codes?.length || 0})</h3>
        <Button
          variant="outline"
          className="rounded-none text-xs tracking-wider"
          onClick={() => setShowForm(!showForm)}
          data-testid="button-add-discount"
        >
          <Plus className="w-4 h-4 mr-2" />{showForm ? "Cancel" : "Add Code"}
        </Button>
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border border-border p-6 flex flex-wrap gap-4 items-end">
          <div>
            <Label className="text-xs tracking-wider uppercase text-muted-foreground">Code</Label>
            <Input value={code} onChange={(e) => setCode(e.target.value)} className="rounded-none mt-1 w-48" data-testid="input-discount-code-name" />
          </div>
          <div>
            <Label className="text-xs tracking-wider uppercase text-muted-foreground">Discount %</Label>
            <Input type="number" value={percentage} onChange={(e) => setPercentage(e.target.value)} className="rounded-none mt-1 w-32" data-testid="input-discount-percentage" />
          </div>
          <Button
            onClick={() => createCode.mutate()}
            disabled={!code || !percentage}
            className="rounded-none text-xs tracking-wider"
            data-testid="button-save-discount"
          >
            Create
          </Button>
        </motion.div>
      )}

      <div className="space-y-2">
        {codes?.map((dc) => (
          <div key={dc.id} className="border border-border p-4 flex items-center justify-between" data-testid={`discount-${dc.id}`}>
            <div>
              <p className="text-sm font-mono font-medium">{dc.code}</p>
              <p className="text-xs text-muted-foreground mt-1">{dc.percentage}% off</p>
            </div>
            <span className={`text-[10px] tracking-wider uppercase px-2 py-0.5 ${dc.active ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" : "bg-muted text-muted-foreground"}`}>
              {dc.active ? "Active" : "Inactive"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
