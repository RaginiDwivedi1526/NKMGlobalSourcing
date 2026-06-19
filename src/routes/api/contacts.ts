import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { connectDB } from "@/db/mongoose";
import Contact from "@/db/models/Contact";

export const Route = createFileRoute("/api/contacts")({
  server: {
    handlers: {
      GET: async () => {
        try {
          await connectDB();
          const contacts = await Contact.find({}).sort({ createdAt: -1 }).lean();
          return new Response(JSON.stringify({ contacts }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        } catch (error) {
          console.error("Error fetching contacts:", error);
          return new Response(JSON.stringify({ contacts: [], error: "Internal Server Error" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
    },
  },
});
