# Synthetic résumés (test build only)

Inputs for exercising `/careers/apply` against the local fixture intake. They
describe no real person and are never imported by the site, so they are not
part of any build.

- `synthetic-resume.pdf`: a valid one-page PDF.
- `synthetic-resume.docx`: a valid Word document.

The test run also creates, at run time:

- an oversized PDF (over 5 MB), to check the size limit;
- a `.png` and a `.exe` renamed to `.pdf`, to check type and content checks;
- a PDF containing `TGS-FIXTURE-MALWARE-MARKER`, which the fixture scanner
  treats as infected.
