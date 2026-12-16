# Forms & Validation (TanStack Form + Zod)

## Rules

- **ALWAYS** use `@tanstack/react-form` with a Zod schema. Don't mirror field values in `useState`.
- **ALWAYS** share one schema between the form and the server action, in `src/features/<feature>/schemas/<name>-schema.ts`.
- **ALWAYS** validate again on the server. Client validation is only for the user's convenience.
- **ALWAYS** check authentication and permissions inside protected server actions.
- **ALWAYS** build fields with Base UI `Field` for labels and errors.
- **ALWAYS** give every field a default value, and disable submit while submitting.
- Validate on submit first, then on change (`revalidateLogic`).

## Setup

```bash
pnpm add @tanstack/react-form zod @base-ui/react
```

## Schema

```ts
// src/features/contact/schemas/contact-schema.ts
import { z } from "zod";

export const contactSchema = z.object({
  email: z.email("Enter a valid email"),
});

export type ContactValues = z.infer<typeof contactSchema>;
```

## Server Action

```ts
// src/features/contact/actions/send-contact.ts
"use server";

import { createContact } from "../queries/create-contact";
import { contactSchema } from "../schemas/contact-schema";

export async function sendContact(input: unknown) {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, message: "Check the form and try again." };
  }

  await createContact(parsed.data);
  return { ok: true as const };
}
```

## Form

```tsx
// src/features/contact/components/contact-form.tsx
"use client";

import { Field } from "@base-ui/react/field";
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { useState } from "react";

import { sendContact } from "../actions/send-contact";
import { type ContactValues, contactSchema } from "../schemas/contact-schema";

const defaultValues: ContactValues = { email: "" };

export function ContactForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const form = useForm({
    defaultValues,
    validationLogic: revalidateLogic(),
    validators: { onDynamic: contactSchema },
    onSubmit: async ({ value }) => {
      setServerError(null);
      try {
        const result = await sendContact(value);
        if (!result.ok) {
          setServerError(result.message);
          return;
        }
        form.reset();
      } catch {
        setServerError("Something went wrong. Try again.");
      }
    },
  });

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        form.handleSubmit();
      }}
    >
      <form.Field name="email">
        {(field) => (
          <Field.Root name={field.name} invalid={!field.state.meta.isValid}>
            <Field.Label>Email</Field.Label>
            <Field.Control
              type="email"
              value={field.state.value}
              onValueChange={field.handleChange}
              onBlur={field.handleBlur}
            />
            <Field.Error match={!field.state.meta.isValid}>
              {field.state.meta.errors[0]?.message}
            </Field.Error>
          </Field.Root>
        )}
      </form.Field>

      {serverError && <p role="alert">{serverError}</p>}

      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <button type="submit" disabled={isSubmitting}>
            Send
          </button>
        )}
      </form.Subscribe>
    </form>
  );
}
```

For other controls (select, checkbox, slider), read `node_modules/@base-ui/react/docs/react/handbook/forms.md`.
