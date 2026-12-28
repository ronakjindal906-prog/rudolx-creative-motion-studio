import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { z } from "zod";

const optional = (max: number) => z.string().trim().max(max).default("");

const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.email().max(200),
  phone: optional(40),
  message: z.string().trim().min(1).max(4000),
  trap: optional(200),
});

export const sendContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, email, phone, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, email, phone: phone || null, message });
    if (error) {
      console.error("contact insert failed", error.message);
      return { ok: false };
    }
    if (trap) return { ok: true };
    const result = await notifyOwner(
      {
        subject: "New message from the RudolX website",
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });

const workshopSchema = z.object({
  firstName: z.string().trim().min(1).max(120),
  lastName: z.string().trim().min(1).max(120),
  email: z.email().max(200),
  phone: optional(40),
  organisation: optional(200),
  describesYou: optional(100),
  question: optional(2000),
  trap: optional(200),
});

export const joinWorkshop = createServerFn({ method: "POST" })
  .inputValidator((d) => workshopSchema.parse(d))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("workshop_registrations").insert({
      id,
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      phone: data.phone || null,
      organisation: data.organisation || null,
      describes_you: data.describesYou || null,
      question: data.question || null,
    });
    if (error) {
      console.error("workshop insert failed", error.message);
      return { ok: false };
    }
    if (data.trap) return { ok: true };
    const result = await notifyOwner(
      {
        subject: "New workshop sign-up on the RudolX website",
        text: `Name: ${data.firstName} ${data.lastName}\nEmail: ${data.email}\nPhone: ${data.phone || "-"}\nOrganisation: ${data.organisation || "-"}\nDescribes them: ${data.describesYou || "-"}\n\n${data.question}`,
        replyTo: data.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `workshop-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });
