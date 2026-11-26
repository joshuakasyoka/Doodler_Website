import { Container, Link, Reveal, Section } from "@/components/ui";
import type { SectionProps } from "./types";

export function ContactSection({ section }: SectionProps<"contact">) {
  return (
    <Section id={section.id} space="after">
      <Container align="center">
        <Reveal>
          <div className="mt-xl flex flex-col items-center gap-lg text-center font-display text-manifest-lead">
            <Link href={`mailto:${section.email}`} variant="inline">
              {section.email}
            </Link>
            <address className="text-text-muted not-italic">
              {section.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
