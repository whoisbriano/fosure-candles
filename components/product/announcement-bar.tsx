const MESSAGES = [
  "Kostenloser Versand ab 50 € (DE)",
  "Handgegossen in Deutschland",
  "Vegan & phthalatfrei",
] as const;

export function AnnouncementBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <ul className="container mx-auto flex max-w-7xl items-center justify-center gap-8 py-2 font-mono text-xs tracking-widest uppercase">
        {MESSAGES.map((message, index) => (
          <li
            key={message}
            className={index > 0 ? "hidden md:block" : undefined}
          >
            {message}
          </li>
        ))}
      </ul>
    </div>
  );
}
