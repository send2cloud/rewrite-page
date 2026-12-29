# Make replacing a link effortless

The landing page currently starts with a long sample link and offers no Clear or Paste controls. Keep the sample links, but make replacing them easy without selecting and deleting text manually.

## Proposed experience

```text
Sample link in the field
       |
       +-- Clear --> Empty field, ready for your link
       |
       +-- Paste --> Clipboard link replaces the entire sample
                          |
                    Choose a style
                          |
                       Rewrite
```

## Changes

1. Add a visible “Page URL” label and a large Clear control beside the link. Clear empties the field and puts the cursor back in it; it never submits the form.
2. Add a “Paste link” button that replaces the entire field with clipboard text, trims surrounding spaces, and focuses the field. Read the clipboard only after the user presses the button. If the browser refuses access, keep the existing link and show brief instructions for pasting directly into the field. Normal keyboard and long-press paste remain available.
3. Give the style field a visible label. Keep the existing presets and sample links, and use “Rewrite” instead of “Go” for the submit button.
4. Keep controls easy to tap on phones, with no crowded input/button row or sideways scrolling. Avoid changing the rest of the design or the rewrite service.
5. Ensure Clear, typing, and Paste all update the same link state and validity. Empty or whitespace-only links must disable Rewrite and must not trigger a rewrite through a preset.

## Technical details

- Update `src/components/home/UrlForm.tsx` for labeled inputs, explicit non-submit Clear/Paste buttons, focus handling, and inline clipboard feedback.
- Update `src/pages/Index.tsx` so every link change uses the same state/validation path.
- Keep validation in `src/core/url.ts`; verify blank values are rejected and supported links with or without a protocol still work.
- Preserve the current direct-link navigation and Cloudflare processing.

## Verification

- Add small tests for blank-link rejection and valid link handling.
- Exercise Clear, successful clipboard replacement, denied clipboard access, manual paste, and Rewrite navigation in the browser.
- Check the phone-sized view and desktop view for usable controls, visible labels, and no horizontal overflow.
- Run the affected tests, review the latest build check, and check rendered UI quality before reporting completion.
