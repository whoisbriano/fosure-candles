---
name: lucide-react
category: Icons
docs: https://lucide.dev
---

# lucide-react

## Zweck
Konsistentes SVG-Icon-Set als React-Komponenten. Tree-shakeable (nur importierte Icons im Bundle).

## Wann einsetzen
Default-Iconset für UI. Von shadcn/ui standardmäßig verwendet.

## Konventionen
- Named-Imports: `import { Search, X } from "lucide-react"`
- Größe via Prop: `<Search className="size-4" />` (Tailwind) oder `size={16}`
- Stroke-Width einheitlich halten (default 2)
- Keine gemischten Icon-Sets, außer spezifischer Grund

## Beispiel
```tsx
import { ArrowRight } from "lucide-react";

<Button>
  Weiter <ArrowRight className="ml-2 size-4" />
</Button>
```

## Integration
- **shadcn/ui**: nutzt Lucide intern — keine Extra-Config nötig
- **Tailwind**: `size-*`, `text-*` für Farbe (Icons erben `currentColor`)

## Alternativen
- Heroicons, Radix Icons, Tabler Icons — nur wenn spezifischer Stil gebraucht

## Links
- Icon-Browser: https://lucide.dev
