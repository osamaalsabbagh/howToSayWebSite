# How To Say website

## Generated lesson snapshots

The published version 23 app reads the existing unversioned paths under `generated/`. Keep those files unchanged so its bundled sentences continue to match its lessons.

Starting with app API version 24, lessons live under `generated/v<apiVersion>/`. Keep every published snapshot unchanged and retain older snapshots for users who have not updated.

Prepare a new snapshot from the sibling app repository:

```bash
cd ../howToSay
npm run generated-lessons:sync -- --dry-run
npm run generated-lessons:sync
```

The command uses `constants/Constants.ts` as the version source and refuses to overwrite an existing version. Review and commit the new version directory in this website repository, then deploy it before releasing the matching app. Never run a sync with `--delete` against the entire website `generated/` directory.

## Languages

Every page that exists in more than one language shows language links at the top (`<nav class="lang-switch">`, styled by `lang-switch.css`) and lists its translations as `<link rel="alternate" hreflang>` in the head, with `x-default` pointing to the Arabic page. Owner, 2026-12-12: a visitor who opens any page in a language that isn't theirs must be able to switch language from that page.

When a new learner language is added, add its pages, and add its link to the `lang-switch` nav and its `hreflang` line on every page of the same group (index, download, privacy-policy, terms-of-use), in the same order everywhere.
