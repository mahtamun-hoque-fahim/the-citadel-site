# The Citadel site

Static site for [The Citadel](https://github.com/mahtamun-hoque-fahim/The-Citadel), the Claude skills collection. Plain HTML, CSS and JavaScript, served by GitHub Pages from `main`. No build step.

## Update the skill list

The skill cards and the pipeline come from `skills.js`, generated from The Citadel's zips (front matter of each `SKILL.md`, the phase column of compass's skill map, and compass's launch sequence).

```bash
git clone https://github.com/mahtamun-hoque-fahim/The-Citadel ../The-Citadel
python scripts/sync_skills.py ../The-Citadel
```

Commit the new `skills.js`. Python 3 standard library only.

## Files

| File | What it is |
|---|---|
| `index.html` | The page |
| `styles.css` | Styles, light and dark themes |
| `app.js` | Pipeline, filters, search, theme toggle |
| `skills.js` | Generated skill data. Do not edit by hand |
| `scripts/sync_skills.py` | Regenerates `skills.js` |

## Licence

MIT, like The Citadel.
