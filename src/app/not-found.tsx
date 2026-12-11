import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageIntro } from "@/components/ui/PageIntro";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="page-end">
      <PageIntro title="This page can’t be found" label="Not found">
        <p>The link may be out of date, or the page may not be published yet.</p>
        <div>
          <ButtonLink href="/projects" variant="text">
            View projects
          </ButtonLink>
        </div>
        <div>
          <ButtonLink href="/" variant="text">
            Go to the homepage
          </ButtonLink>
        </div>
      </PageIntro>
    </main>
  );
}
