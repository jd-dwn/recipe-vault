# Recipe Vault

JD's personal cookbook: all recipes in one place, a tried log, a cooking mode with timers, a portion calculator, a grocery list and "What can I make?". EU and US units, English and Dutch, works offline.

- **Recipes:** `recipes.js` (the notes at the top explain the format)
- **Look:** a printed cookbook. Styles in `app.css`, page turning in `app.js`, paper, linen, wood and the drawing in `img/`, app icon in `tools/icon.html`
- **Credits:** drawing from Science in the Kitchen (public domain, Project Gutenberg 12238), wooden table by Ben Hosking and linen by Caleb (Flickr, CC BY 2.0, edited). The app lists them under Backup.
- **After any change:** run `python3 tools/release.py`, then push. Phones pick up the update the next time they're online.

The tried log, notes and grocery list are saved on each device, not in this repository.

## Later

- Weekly meal planner that fills the grocery list
- Your own pictures of the dishes
- "Add recipe" form in the app
- A grocery list that syncs with someone else
