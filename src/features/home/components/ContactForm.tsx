"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import { fieldClass, textareaClass } from "@/lib/form";
import { contactSchema, type ContactFormValues } from "../home.schema";

// No contact API yet: after validation the message opens in the visitor's email app
export const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = (values: ContactFormValues) => {
    const body = `${values.message}\n\nFrom: ${values.name} <${values.email}>`;
    const mailto = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;

    window.location.assign(mailto);
    toast.success("Your email app is opening with the message ready to send.");
    reset();
  };

  return (
    <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="cs_card gap-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-name" className="cs_form_label">
            Your name
          </Label>
          <Input id="contact-name" className={fieldClass} autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
          {errors.name && <p className="cs_form_error">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="contact-email" className="cs_form_label">
            Email
          </Label>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && <p className="cs_form_error">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="contact-subject" className="cs_form_label">
          Subject
        </Label>
        <Input id="contact-subject" className={fieldClass} aria-invalid={!!errors.subject} {...register("subject")} />
        {errors.subject && <p className="cs_form_error">{errors.subject.message}</p>}
      </div>

      <div>
        <Label htmlFor="contact-message" className="cs_form_label">
          Message
        </Label>
        <Textarea id="contact-message" rows={5} className={textareaClass} aria-invalid={!!errors.message} {...register("message")} />
        {errors.message && <p className="cs_form_error">{errors.message.message}</p>}
      </div>

      <button type="submit" className="cs_btn cs_btn_style_1 self-start">
        <Send className="size-4" /> Send message
      </button>
    </form>
  );
};
