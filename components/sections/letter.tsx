import {
  Container,
  DrawnRule,
  Heading,
  Image,
  Link,
  PencilSign,
  Reveal,
  RichText,
  Section,
  Text,
  Thread,
} from "@/components/ui";
import { headingLevel, type SectionProps } from "./types";

/** The founder's letter: the text with the quotes set apart as call-outs, and the writer's name in a column beside it that stays in view while scrolling. */
export function LetterSection({ section, context }: SectionProps<"letter">) {
  const { signature } = section;
  const name = signature.href ? (
    <Link href={signature.href} variant="inline">
      {signature.name}
    </Link>
  ) : (
    signature.name
  );
  return (
    <Section id={section.id} space="top">
      <Container align="center">
        {section.sign && <PencilSign name={section.sign} />}
        <Reveal>
          {section.eyebrow && (
            <div className="mb-sm">
              <Text as="span" size="eyebrow" tone="muted" text={section.eyebrow} />
            </div>
          )}
          <Heading level={headingLevel(context)} size="manifest" align="center" text={section.title} />
        </Reveal>
        {section.thread ? (
          <Thread name={section.thread} />
        ) : section.rule === "drawn" ? (
          <DrawnRule />
        ) : (
          <hr className="my-2xl w-full border-border md:my-4xl" />
        )}
        <div
          className={`grid w-full gap-xl text-left md:grid-cols-3 md:gap-2xl ${section.rule === "drawn" ? "after-rule" : section.sign ? "after-sign" : ""}`}
        >
          {section.writtenBy && (
            <aside className="flex flex-col gap-2xs md:sticky md:top-header md:self-start">
              <span className="font-body text-fine text-text-muted">{section.writtenBy}</span>
              <span className="font-display text-ui font-medium">{name}</span>
              <span className="font-body text-fine text-text-muted">{signature.role}</span>
            </aside>
          )}
          <div className="md:col-span-2 md:col-start-2">
            <div className="flex max-w-manifest-text flex-col gap-lg font-body text-letter text-text">
              {section.standfirst && (
                <p className="text-text-muted italic">
                  <RichText value={section.standfirst} />
                </p>
              )}
              {section.blocks.map((block, i) =>
                "divider" in block ? (
                  <hr key={i} className="my-sm border-border" />
                ) : "quote" in block ? (
                  <blockquote
                    key={i}
                    className="my-md border-l-2 border-text pl-lg font-display text-subhead text-balance italic"
                  >
                    <RichText value={block.quote} />
                  </blockquote>
                ) : (
                  <p key={i} className={block.bold ? "font-semibold text-pretty" : "text-pretty"}>
                    <RichText value={block.paragraph} />
                  </p>
                ),
              )}
              {section.closing && (
                <p className="mt-md">
                  <RichText value={section.closing} />
                </p>
              )}
              {section.closing && (
                <div className="flex items-center gap-md">
                  {signature.image && (
                    <div className="size-16 shrink-0 overflow-hidden rounded-full">
                      <Image
                        image={signature.image}
                        sizes="64px"
                        quality="portrait"
                        photosHidden={context.photosHidden}
                      />
                    </div>
                  )}
                  <div className="flex flex-col">
                    <span className="font-display text-ui font-medium">{name}</span>
                    <span className="font-body text-fine text-text-muted">{signature.role}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
