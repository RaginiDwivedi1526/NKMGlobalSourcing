import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { connectDB } from "@/db/mongoose";
import Contact from "@/db/models/Contact";

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json();
          await connectDB();

          const contact = new Contact({
            firstName: body.firstName,
            lastName: body.lastName,
            email: body.email,
            company: body.company,
            interest: body.interest,
            message: body.message,
          });

          await contact.save();

          return new Response(JSON.stringify({ success: true }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        } catch (error) {
          console.error("Error saving contact:", error);
          return new Response(JSON.stringify({ success: false, error: "Internal Server Error" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
    },
  },
});
