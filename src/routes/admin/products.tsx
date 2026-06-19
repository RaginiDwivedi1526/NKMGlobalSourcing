import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Plus, Trash2, Loader2, Image as ImageIcon } from "lucide-react";

export const Route = createFileRoute("/admin/products")({
  component: AdminProducts,
});

function AdminProducts() {
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/products");
      const data = await res.json();
      if (data.products) setProducts(data.products);
    } catch (error) {
      console.error("Failed to fetch products", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await fetch(`/api/products?id=${id}`, { method: "DELETE" });
      fetchProducts();
    } catch (error) {
      console.error("Failed to delete product", error);
    }
  };

  const handleAddSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    try {
      await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      setIsAdding(false);
      fetchProducts();
    } catch (error) {
      console.error("Failed to add product", error);
      alert("Failed to create product");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-navy">Manage Products</h1>
          <p className="text-muted-foreground mt-1">Add, review, and remove product categories.</p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 bg-gold text-gold-foreground px-5 py-2.5 rounded-lg font-bold hover:bg-gold/90 transition-colors shadow-sm"
        >
          {isAdding ? "Cancel" : <><Plus className="h-4 w-4" /> Add Product</>}
        </button>
      </div>

      {isAdding && (
        <div className="bg-white border border-border p-6 rounded-xl shadow-sm mb-8 animate-in fade-in slide-in-from-top-4">
          <h2 className="text-lg font-bold mb-4">Add New Product Category</h2>
          <form onSubmit={handleAddSubmit} className="space-y-4 max-w-2xl">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Title</label>
                <input required name="title" placeholder="e.g. ELECTRONICS" className="w-full px-4 py-2 rounded border border-input focus:border-gold outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Category Keyword</label>
                <input required name="category" placeholder="e.g. electronics" className="w-full px-4 py-2 rounded border border-input focus:border-gold outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Image URL</label>
              <input required name="img" placeholder="https://..." className="w-full px-4 py-2 rounded border border-input focus:border-gold outline-none" />
              <p className="text-xs text-muted-foreground mt-1">Paste a valid URL for the product image.</p>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Description</label>
              <textarea required name="text" rows={3} placeholder="A short description of the category..." className="w-full px-4 py-2 rounded border border-input focus:border-gold outline-none" />
            </div>
            <div className="flex justify-end pt-2">
              <button disabled={isSubmitting} type="submit" className="bg-navy text-white px-6 py-2 rounded-lg font-bold hover:bg-navy-deep disabled:opacity-50 flex items-center gap-2">
                {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Save Product
              </button>
            </div>
          </form>
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-gold" />
        </div>
      ) : products.length === 0 ? (
        <div className="bg-white border border-border border-dashed rounded-xl p-12 text-center">
          <ImageIcon className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-navy">No products found</h3>
          <p className="text-muted-foreground mt-1">Your database is currently empty. Add a product to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <div key={p._id} className="bg-white border border-border rounded-xl overflow-hidden shadow-sm flex flex-col">
              <div className="h-48 bg-muted relative">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-bold text-lg mb-1">{p.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">{p.text}</p>
                <div className="flex justify-between items-center border-t border-border pt-4 mt-auto">
                  <span className="text-xs font-semibold bg-muted px-2.5 py-1 rounded-md text-muted-foreground">
                    {p.category || "General"}
                  </span>
                  <button onClick={() => handleDelete(p._id)} className="text-red-500 hover:text-red-600 hover:bg-red-50 p-2 rounded-md transition-colors" title="Delete Product">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
