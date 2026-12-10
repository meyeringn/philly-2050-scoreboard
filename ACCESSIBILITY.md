# Accessibility statement

The Philly 2050 Scoreboard is built Disabled-led and aims to meet **WCAG 2.2 AA**. Disabled Philadelphians are primary users, not an afterthought.

## What's in place

- Every page works by keyboard, with a visible focus ring and a skip link.
- Status is never shown by color alone: every badge has a word and a shape (▲ On track, ▼ Behind, ◆ Mixed, → In progress, ★ Done, ? Not reported, … Can't check).
- Every text color pairing was checked: the lowest is 5.2:1.
- Progress bars are decorative; the same numbers are written out in text above them.
- The scoreboard and guides are in the page's HTML, so they read without JavaScript.
- English and Spanish, with the page language set for screen readers.
- Atkinson Hyperlegible Next for body text; 44-pixel minimum touch targets.
- Reduced-motion and forced-colors (Windows High Contrast) support.
- Discussion guides print one per page, black on white, with link addresses written out.

## How it's tested

- **Automated, on every change:** before a change goes live, axe-core checks each page against WCAG 2.2 A and AA rules at phone (375px) and desktop (1280px) widths. Any failure is flagged on the pull request. [See the latest results](https://github.com/meyeringn/philly-2050-scoreboard/actions/workflows/accessibility.yml).

Automated tools catch only some barriers. Disabled people still need to test.

## Known issues

| Issue | Who it affects | Workaround | Status |
| --- | --- | --- | --- |
| Spanish text hasn't been reviewed by a native speaker yet | Spanish readers | Report awkward wording through an issue or email | Planned |
| Linked City PDFs have their own accessibility problems | Screen reader users | Email us and we'll summarize the page you need | Outside this tool |

## Report a barrier

[Open an issue](https://github.com/meyeringn/philly-2050-scoreboard/issues/new?title=%5BACCESS%5D%20) or email meyeringn@gmail.com with "Accessibility" in the subject. Tell me what you were trying to do and what device, browser, or assistive technology you use. I aim to reply within 5 business days.

**Last updated:** December 2026
