import { Container } from "./ui/container";

/** Top section for inner pages: kolam texture, title, intro, and an optional side slot (photos, badge). */
export function PageHeader({
  eyebrow,
  title,
  children,
  aside,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <div className="bg-kolam border-b border-line">
      <Container className="grid items-center gap-8 py-10 md:grid-cols-[1.2fr_1fr] md:py-14">
        <div>
          {eyebrow ? (
            <p className="text-sm font-bold tracking-[0.14em] text-forest uppercase">{eyebrow}</p>
          ) : null}
          <h1 className="mt-2 text-4xl font-extrabold sm:text-6xl">{title}</h1>
          {children ? <div className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{children}</div> : null}
        </div>
        {aside ? <div>{aside}</div> : null}
      </Container>
    </div>
  );
}
