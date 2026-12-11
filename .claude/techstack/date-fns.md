---
name: date-fns
category: Datums-Handling
docs: https://date-fns.org/docs
---

# date-fns

## Zweck
Funktionale, modulare Datums-Library. Tree-shakeable, immutabel, TypeScript-First.

## Wann einsetzen
Default für Datums-Arithmetik, Formatierung, Parsing. Statt Moment (legacy) oder Luxon.

## Konventionen
- Named-Imports: `import { format, addDays } from "date-fns"`
- Locale separat importieren: `import { de } from "date-fns/locale"`
- UTC vs. lokal bewusst handhaben — Inputs als ISO-String bevorzugen
- Formate in `lib/date.ts` zentralisieren, nicht überall inline

## Beispiel
```ts
import { format, formatDistanceToNow } from "date-fns";
import { de } from "date-fns/locale";

format(new Date(), "dd.MM.yyyy", { locale: de });
formatDistanceToNow(date, { addSuffix: true, locale: de });
```

## Integration
- **Supabase/Postgres**: Timestamps als ISO-String aus DB, mit `parseISO` einlesen
- **Zod**: `z.string().datetime()` + Konvertierung am Boundary

## Alternativen
- **Luxon** — OO-Style, stärker für Timezones
- **dayjs** — kleiner, Moment-kompatibel

## Links
- Docs: https://date-fns.org/docs
