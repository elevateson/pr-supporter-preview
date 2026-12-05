"use client";

import { useState, type FormEvent } from "react";

type TextField = {
  name: string;
  type: "text" | "email" | "textarea";
  label: string;
  required?: boolean;
  autoComplete?: string;
};

type SelectField = {
  name: string;
  type: "select";
  label: string;
  required?: boolean;
  placeholder: string;
  options: { value: string; label: string }[];
};

type CheckField = {
  name: string;
  type: "checkbox";
  label: string;
  required?: boolean;
};

export type FormField = TextField | SelectField | CheckField;

type TestFormProps = {
  fields: FormField[];
  submitLabel: string;
  notice: string;
  requiredError: string;
  consentError: string;
};

/**
 * Test version only.
 * Never calls fetch, never invokes a server action, and never writes storage.
 * Values are checked and then discarded.
 */
export function TestForm({
  fields,
  submitLabel,
  notice,
  requiredError,
  consentError,
}: TestFormProps) {
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    for (const field of fields) {
      if (!field.required) continue;
      if (field.type === "checkbox") {
        if (data.get(field.name) !== "on") {
          setStatus("error");
          setError(consentError);
          return;
        }
        continue;
      }
      const value = String(data.get(field.name) ?? "").trim();
      if (!value || (field.type === "email" && !value.includes("@"))) {
        setStatus("error");
        setError(requiredError);
        return;
      }
    }

    form.reset();
    setError("");
    setStatus("ok");
  }

  return (
    <form method="post" action="javascript:void(0)" onSubmit={onSubmit} noValidate className="space-y-4">
      {fields.map((field) => {
        if (field.type === "checkbox") {
          return (
            <label key={field.name} className="flex items-start gap-3 text-sm leading-relaxed">
              <input
                type="checkbox"
                name={field.name}
                className="mt-1 h-4 w-4 accent-navy"
              />
              <span>{field.label}</span>
            </label>
          );
        }

        if (field.type === "select") {
          return (
            <label key={field.name} className="block text-sm">
              <span className="font-medium text-ink">{field.label}</span>
              <select
                name={field.name}
                defaultValue=""
                className="mt-1 w-full border border-line bg-white px-3 py-2"
              >
                <option value="">{field.placeholder}</option>
                {field.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          );
        }

        if (field.type === "textarea") {
          return (
            <label key={field.name} className="block text-sm">
              <span className="font-medium text-ink">{field.label}</span>
              <textarea
                name={field.name}
                rows={5}
                autoComplete={field.autoComplete}
                className="mt-1 w-full border border-line bg-white px-3 py-2"
              />
            </label>
          );
        }

        return (
          <label key={field.name} className="block text-sm">
            <span className="font-medium text-ink">{field.label}</span>
            <input
              type={field.type}
              name={field.name}
              autoComplete={field.autoComplete}
              className="mt-1 w-full border border-line bg-white px-3 py-2"
            />
          </label>
        );
      })}

      {status === "error" ? (
        <p role="alert" className="text-sm font-medium text-navy">
          {error}
        </p>
      ) : null}
      {status === "ok" ? (
        <p role="status" className="border border-navy bg-paper px-4 py-3 text-sm">
          {notice}
        </p>
      ) : null}

      <button type="submit" className="bg-gold px-5 py-2.5 text-sm font-semibold text-ink">
        {submitLabel}
      </button>
    </form>
  );
}
