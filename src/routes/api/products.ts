import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { connectDB } from "@/db/mongoose";
import Product from "@/db/models/Product";

export const Route = createFileRoute("/api/products")({
  server: {
    handlers: {
      GET: async () => {
        try {
          await connectDB();
          const products = await Product.find({}).lean();
          return new Response(JSON.stringify({ products }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        } catch (error) {
          console.error("Error fetching products:", error);
          return new Response(JSON.stringify({ products: [], error: "Internal Server Error" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
      POST: async ({ request }) => {
        try {
          await connectDB();
          const body = await request.json();
          const newProduct = new Product({
            title: body.title,
            text: body.text,
            img: body.img,
            category: body.category || "General",
          });
          await newProduct.save();
          return new Response(JSON.stringify({ success: true, product: newProduct }), {
            status: 201,
            headers: { "Content-Type": "application/json" },
          });
        } catch (error) {
          console.error("Error creating product:", error);
          return new Response(JSON.stringify({ success: false, error: "Internal Server Error" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
      DELETE: async ({ request }) => {
        try {
          await connectDB();
          const url = new URL(request.url);
          const id = url.searchParams.get("id");
          if (!id) {
            return new Response(JSON.stringify({ success: false, error: "Missing ID" }), {
              status: 400,
            });
          }
          await Product.findByIdAndDelete(id);
          return new Response(JSON.stringify({ success: true }), { status: 200 });
        } catch (error) {
          console.error("Error deleting product:", error);
          return new Response(JSON.stringify({ success: false, error: "Internal Server Error" }), {
            status: 500,
          });
        }
      },
    },
  },
});
