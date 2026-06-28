"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";

interface FormData {
  navn: string;
  epost: string;
  telefon: string;
  melding: string;
}

interface FormErrors {
  navn?: string;
  epost?: string;
  melding?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    navn: "",
    epost: "",
    telefon: "",
    melding: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (!formData.navn.trim()) errs.navn = "Navn er påkrevd";
    if (!formData.epost.trim()) {
      errs.epost = "E-post er påkrevd";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.epost)) {
      errs.epost = "Ugyldig e-postadresse";
    }
    if (!formData.melding.trim()) errs.melding = "Melding er påkrevd";
    return errs;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <Card className="border-emerald-200 bg-emerald-50/50">
        <CardContent className="flex flex-col items-center py-10 text-center">
          <CheckCircle2 className="mb-4 size-12 text-brand-success" />
          <CardTitle className="text-xl text-brand-navy">
            Takk for din henvendelse!
          </CardTitle>
          <CardDescription className="mt-2 text-base">
            Vi tar kontakt med deg innen 24 timer.
          </CardDescription>
        </CardContent>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="navn">
          Navn <span className="text-destructive">*</span>
        </Label>
        <Input
          id="navn"
          value={formData.navn}
          onChange={(e) => setFormData({ ...formData, navn: e.target.value })}
          aria-invalid={!!errors.navn}
          aria-describedby={errors.navn ? "navn-error" : undefined}
          className="min-h-11"
        />
        {errors.navn && (
          <p id="navn-error" className="text-xs text-destructive">
            {errors.navn}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="epost">
          E-post <span className="text-destructive">*</span>
        </Label>
        <Input
          id="epost"
          type="email"
          value={formData.epost}
          onChange={(e) => setFormData({ ...formData, epost: e.target.value })}
          aria-invalid={!!errors.epost}
          aria-describedby={errors.epost ? "epost-error" : undefined}
          className="min-h-11"
        />
        {errors.epost && (
          <p id="epost-error" className="text-xs text-destructive">
            {errors.epost}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="telefon">Telefon</Label>
        <Input
          id="telefon"
          type="tel"
          value={formData.telefon}
          onChange={(e) =>
            setFormData({ ...formData, telefon: e.target.value })
          }
          className="min-h-11"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="melding">
          Melding <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="melding"
          rows={5}
          value={formData.melding}
          onChange={(e) =>
            setFormData({ ...formData, melding: e.target.value })
          }
          aria-invalid={!!errors.melding}
          aria-describedby={errors.melding ? "melding-error" : undefined}
        />
        {errors.melding && (
          <p id="melding-error" className="text-xs text-destructive">
            {errors.melding}
          </p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        className="min-h-11 w-full"
        disabled={submitting}
      >
        {submitting ? "Sender..." : "Send melding"}
      </Button>
    </form>
  );
}
