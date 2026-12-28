# Recipe Vault

JD's personal cookbook: all recipes in one place, a tried log, a cooking mode with timers, a portion calculator, a grocery list and "What can I make?". EU and US units, English and Dutch, works offline.

- **Recipes:** `recipes.js` (the notes at the top explain the format)
- **Look:** an Italian holiday cookbook. Styles in `app.css`, cover and page turning in `app.js`, paintings, fruit, tiles and cloth in `img/`, app icon in `tools/icon.png` (scaled to `icons/`; a phone only sees a new icon under a new file name)
- **Credits:** paintings by William de Leftwich Dodge and Cass Gilbert (Smithsonian American Art Museum, CC0), fruit and herbs from Köhler's Medizinal-Pflanzen (public domain, Biodiversity Heritage Library), linen by Caleb (Flickr, CC BY 2.0, edited). The tiles, border and cloth were made for this app. The app lists the credits under Backup.
- **After any change:** run `python3 tools/release.py`, then push. Phones pick up the update the next time they're online.

The tried log, notes and grocery list are saved on each device, not in this repository.

## Later

- Weekly meal planner that fills the grocery list
- Your own pictures of the dishes
- "Add recipe" form in the app
- A grocery list that syncs with someone else
