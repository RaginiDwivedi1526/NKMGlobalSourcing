import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Loader2, Mail, Building, MapPin, Calendar, Inbox } from "lucide-react";
import { format } from "date-fns";

export const Route = createFileRoute("/admin/contacts")({
  component: AdminContacts,
});

function AdminContacts() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchContacts = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/contacts");
      const data = await res.json();
      if (data.contacts) setContacts(data.contacts);
    } catch (error) {
      console.error("Failed to fetch contacts", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy">Contact Inquiries</h1>
        <p className="text-muted-foreground mt-1">Review messages submitted through the Contact Us form.</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-gold" />
        </div>
      ) : contacts.length === 0 ? (
        <div className="bg-white border border-border border-dashed rounded-xl p-12 text-center">
          <Inbox className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-navy">No messages yet</h3>
          <p className="text-muted-foreground mt-1">When clients submit the contact form, their messages will appear here.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {contacts.map((c) => (
            <div key={c._id} className="bg-white border border-border rounded-xl p-6 shadow-sm flex flex-col md:flex-row gap-6">
              {/* Left Column: Details */}
              <div className="md:w-1/3 flex-shrink-0 space-y-4 border-r border-border/50 pr-6">
                <div>
                  <h3 className="font-bold text-lg text-navy">{c.firstName} {c.lastName}</h3>
                  {c.company && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                      <Building className="h-3.5 w-3.5" /> {c.company}
                    </div>
                  )}
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4 text-gold" />
                    <a href={`mailto:${c.email}`} className="hover:underline text-navy">{c.email}</a>
                  </div>
                  {c.interest && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4 text-gold" />
                      <span className="text-navy font-medium">{c.interest}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4 text-gold" />
                    <span className="text-navy">{format(new Date(c.createdAt), "MMM d, yyyy • h:mm a")}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Message */}
              <div className="md:w-2/3 flex flex-col">
                <div className="mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Message</span>
                </div>
                <div className="bg-muted/30 p-4 rounded-lg text-sm text-foreground leading-relaxed whitespace-pre-wrap flex-1 border border-border/50">
                  {c.message}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
