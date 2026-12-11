---
name: react-hook-form
category: Forms
docs: https://react-hook-form.com
---

# react-hook-form

## Zweck
Performante, uncontrolled Form-Library mit wenig Re-Renders.

## Wann einsetzen
Default für alle nicht-trivialen Formulare.

## Konventionen
- Validation via Zod: `@hookform/resolvers/zod`
- Mit shadcn/ui: `<Form>`-Komponente aus shadcn benutzen
- Submit: Server Actions oder `fetch` — Fehler via `setError`
- Default Values immer setzen (vermeidet uncontrolled → controlled Warnings)
- Async Submit: `formState.isSubmitting` für Loading-State

## Beispiel-Pattern
```ts
const schema = z.object({ email: z.email() });
type Form = z.infer<typeof schema>;

const form = useForm<Form>({
  resolver: zodResolver(schema),
  defaultValues: { email: "" },
});
```

## Integration
- **Zod** — Validation
- **shadcn/ui** — Form-Primitives (`Form`, `FormField`, `FormItem`, …)

## Links
- Docs: https://react-hook-form.com
- shadcn Form: https://ui.shadcn.com/docs/components/form
