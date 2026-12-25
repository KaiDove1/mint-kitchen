import { Container } from "./ui/container";

/** Simple, consistent top section for inner pages. */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <Container className="pt-14 pb-10 md:pt-20 md:pb-14">
      {eyebrow ? (
        <p className="text-sm font-bold tracking-[0.14em] text-forest uppercase">{eyebrow}</p>
      ) : null}
      <h1 className="mt-2 max-w-3xl text-4xl font-extrabold sm:text-6xl">{title}</h1>
      {children ? <div className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{children}</div> : null}
    </Container>
  );
}
