import { PageTitle } from "@/shared/ui/page-title/page-title";
import { PRIVACY_CONTACT, PRIVACY_POLICY } from "./privacy.content.ts";

export const PrivacyPage = () => (
  <article className="mx-auto flex max-w-2xl flex-col gap-10 pb-24">
    <div className="flex flex-col gap-4">
      <PageTitle>{PRIVACY_POLICY.title}</PageTitle>
      <p>{PRIVACY_POLICY.intro}</p>
    </div>
    {PRIVACY_POLICY.sections.map(({ heading, paragraphs }) => (
      <section className="flex flex-col gap-2" key={heading}>
        <h2 className="text-lg font-semibold">{heading}</h2>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>
    ))}
    <div className="-mt-8 flex flex-col gap-6">
      <a
        className="self-start underline underline-offset-4"
        href={`mailto:${PRIVACY_CONTACT}`}
      >
        {PRIVACY_CONTACT}
      </a>
      <p className="text-sm text-muted-foreground">{PRIVACY_POLICY.date}</p>
    </div>
  </article>
);
