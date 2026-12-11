# TGS Construction website: first release, content request

Please fill in the blanks and return this file. Only approved, publishable answers, please: anything left blank stays off the site.
Field names in brackets show where each answer goes; you can ignore them.

To review the design, use the test build (`npm run build:test && npm run start:test`, http://localhost:4318). Its striped banner marks every project, service, contact detail and claim as synthetic. None of it reaches production.

## A. Identity and contact (required)

| # | Question | Answer |
| --- | --- | --- |
| A1 | Public web address the site will use, starting `https://` (`SITE_ORIGIN`) | |
| A2 | Public business name, exactly as it should appear (now "TGS Construction") | |
| A3 | Registered business name and registration number, for the privacy notice | |
| A4 | Public email for enquiries (`contact-details.ts` `email`) | |
| A5 | Public telephone, with country code (`phone`) | |
| A6 | Office address to publish, one line per row, or "none" (`address`) | |
| A7 | Show a map? If yes, give the map link (`map`) | |
| A8 | Contact for privacy requests, and how quickly you reply | |
| A9 | Privacy law and regulator that apply to TGS | |
| A10 | Hosting provider, and how long it keeps server logs | |

You need at least one of A4 and A5, so that visitors can reach you.

## B. Company and first service (required)

| # | Question | Answer |
| --- | --- | --- |
| B1 | Homepage headline. Approve "Built true." or give a replacement | |
| B2 | Homepage introduction. Approve "TGS Construction plans and builds with the precision of a drawing — every line set out, checked and carried through to site." or replace it | |
| B3 | Homepage label. Approve "Plan · Build · Handover" or replace it | |
| B4 | Homepage philosophy heading and text. Approve "Every line has a purpose." and its paragraph, or replace them | |
| B5 | Company overview, one to three short paragraphs, plus a one-line title for the About page (`about.title`, `about.overview`). Leave blank to keep About unpublished for now | |
| B6 | First service: its name (`title`) and a one-sentence summary (`summary`) | |
| B7 | Its scope: the areas it covers, as a short list (`areas`) | |
| B8 | TGS's role in this service, one or two paragraphs (`contribution`), and one opening sentence for the page (`statement`) | |
| B9 | Optional: a photograph for the service, with filename, alt text and permission (as in C7–C9) | |

## C. First project (required)

| # | Question | Answer |
| --- | --- | --- |
| C1 | Project title | |
| C2 | Status: ongoing, completed or upcoming | |
| C3 | Year (completion or expected), if cleared to publish | |
| C4 | Location, if cleared to publish, plus any other facts that are cleared (sector, client, architect) | |
| C5 | One-sentence summary, and one to three paragraphs of approved description | |
| C6 | TGS's scope on this project, as a short list | |
| C7 | Photographs: the filename of the cover photo, plus up to 10 gallery photos | |
| C8 | For each photo: alt text (what it shows), an optional caption, and the main subject if it must stay in a phone crop (e.g. "left third") | |
| C9 | Confirmation that TGS owns or has licensed each photo for this website: yes / no per file | |
| C10 | Separately, per photo: may it appear in link previews on social media and messaging apps? yes / no (`clearedForSharing`) | |
| C11 | Does this project come under the service in B6? yes / no (links the two pages) | |

## D. Enquiries (choose one)

| # | Question | Answer |
| --- | --- | --- |
| D1 | How should visitors contact you? (a) directly, by the email and phone in A4–A5; or (b) through the enquiry form as well | |
| D2 | If (b): which service receives the form (e.g. form-to-email, CRM)? Who answers? | |
| D3 | If (b): where that service stores enquiries, and how long you keep them | |

For (b), your operator sets two private settings on the server: `ENQUIRY_WEBHOOK_URL` and `ENQUIRY_WEBHOOK_TOKEN` (see `docs/enquiry-delivery.md`). Never send these values by email or put them in this file.

## E. Optional, each independent (leave blank to keep off)

| Option | Inputs that switch it on |
| --- | --- |
| Careers and job applications | Careers copy and job records. For online applications: applicant privacy wording, an HR destination, private storage, a malware scanner, spam-protection keys and a retention period (`docs/feature-map.md` §7.4, `docs/applications.md`) |
| Recognition | Per award or press item: year, title, awarding body or publication, evidence. Optionally certificate images and a press link (§7.4) |
| Community | An approved programme: title, description, and optionally a partner (with their agreement) and a photo. It needs B5 (About) published |
| Social profiles | The full https address of each official TGS profile |
| Analytics | Whether to use analytics; if yes, the provider and its privacy facts (§8.9). Off until then |
