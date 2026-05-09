"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { createProduct, updateProduct, deleteProduct } from "@/actions/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatPrice } from "@/lib/utils";
import { Plus, Pencil, Trash2, X } from "lucide-react";

interface Product {
  id: string;
  name: string;
  nameTh: string;
  description: string;
  descriptionTh: string;
  price: number;
  stock: number;
  imageUrl: string;
  categoryId: string;
  featured: boolean;
  category: { id: string; name: string; nameTh: string };
}

interface Category {
  id: string;
  name: string;
  nameTh: string;
}

interface Props {
  initialProducts: Product[];
  categories: Category[];
}

const emptyForm = {
  name: "",
  nameTh: "",
  description: "",
  descriptionTh: "",
  price: 0,
  stock: 0,
  imageUrl: "/placeholder.jpg",
  categoryId: "",
  featured: false,
};

export default function AdminProductsClient({
  initialProducts,
  categories,
}: Props) {
  const t = useTranslations("admin");
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  const openCreate = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const openEdit = (product: Product) => {
    setForm({
      name: product.name,
      nameTh: product.nameTh,
      description: product.description,
      descriptionTh: product.descriptionTh,
      price: product.price,
      stock: product.stock,
      imageUrl: product.imageUrl,
      categoryId: product.categoryId,
      featured: product.featured,
    });
    setEditingId(product.id);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      };
      if (editingId) {
        await updateProduct(editingId, data);
      } else {
        await createProduct(data);
      }
      setShowForm(false);
      setEditingId(null);
      router.refresh();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(t("confirmDelete"))) return;
    await deleteProduct(id);
    router.refresh();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-extralight tracking-wide">{t("products")}</h1>
        <Button
          onClick={openCreate}
          className="gap-2 tracking-wider uppercase text-xs"
          size="sm"
        >
          <Plus className="h-4 w-4" />
          {t("addProduct")}
        </Button>
      </div>

      {/* Product Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-background border border-border w-full max-w-xl max-h-[90vh] overflow-y-auto p-8 relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-lg font-light mb-6">
              {editingId ? t("editProduct") : t("addProduct")}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs">{t("productName")}</Label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">{t("productNameTh")}</Label>
                  <Input
                    value={form.nameTh}
                    onChange={(e) => setForm({ ...form, nameTh: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs">{t("productDescription")}</Label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                  required
                  className="flex w-full border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs">{t("productDescriptionTh")}</Label>
                <textarea
                  value={form.descriptionTh}
                  onChange={(e) =>
                    setForm({ ...form, descriptionTh: e.target.value })
                  }
                  rows={3}
                  className="flex w-full border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs">{t("productPrice")}</Label>
                  <Input
                    type="number"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: parseFloat(e.target.value) || 0 })
                    }
                    min="0"
                    step="1"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">{t("productStock")}</Label>
                  <Input
                    type="number"
                    value={form.stock}
                    onChange={(e) =>
                      setForm({ ...form, stock: parseInt(e.target.value) || 0 })
                    }
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs">{t("productImage")}</Label>
                <Input
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  placeholder="https://..."
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs">{t("productCategory")}</Label>
                <Select
                  value={form.categoryId}
                  onValueChange={(val) => setForm({ ...form, categoryId: val })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({ ...form, featured: e.target.checked })
                  }
                  className="rounded border-border"
                />
                <Label htmlFor="featured" className="text-xs">
                  {t("productFeatured")}
                </Label>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                  className="flex-1 text-xs uppercase tracking-wider"
                >
                  {t("cancel") || "Cancel"}
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 text-xs uppercase tracking-wider"
                >
                  {loading ? "..." : t("saveProduct")}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Product Table */}
      {initialProducts.length === 0 ? (
        <p className="text-muted-foreground text-center py-16">{t("noProducts")}</p>
      ) : (
        <div className="border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="text-left p-3 text-xs uppercase tracking-wider font-medium text-muted-foreground">
                  {t("productName")}
                </th>
                <th className="text-left p-3 text-xs uppercase tracking-wider font-medium text-muted-foreground">
                  {t("productCategory")}
                </th>
                <th className="text-right p-3 text-xs uppercase tracking-wider font-medium text-muted-foreground">
                  {t("productPrice")}
                </th>
                <th className="text-right p-3 text-xs uppercase tracking-wider font-medium text-muted-foreground">
                  {t("productStock")}
                </th>
                <th className="text-right p-3 text-xs uppercase tracking-wider font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {initialProducts.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-border last:border-0"
                >
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-secondary flex-shrink-0" />
                      <div>
                        <p className="font-medium">{product.name}</p>
                        {product.featured && (
                          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                            Featured
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="p-3 text-muted-foreground">
                    {product.category.name}
                  </td>
                  <td className="p-3 text-right">
                    {formatPrice(product.price)}
                  </td>
                  <td className="p-3 text-right">{product.stock}</td>
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => openEdit(product)}
                        className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
