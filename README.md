macintosh-portfolio

### install
``` npm install ```

### start dev project
``` npm run dev ```

### build project
``` npm run build ```

The built files will be in the dist directory.


### description
A nostalgic, interactive portfolio website inspired by the classic Macintosh UI. This project recreates the iconic look and feel of early Mac OS systems, featuring draggable windows, a menu bar, and a nostalgic retro design.
### Portfolio profiles

Opening `/` restores the last profile used in this browser, defaulting to `/FE`. Query parameters and project hashes are preserved. Each explicit profile URL takes precedence.

The preference is stored in local storage and a first-party cookie (one year, renewed on visit). Only the profile code and last visit time are stored. If the copies differ, the newer valid one wins. If neither store is available, direct links still work and `/` defaults to `/FE`.

Open `/clean` to remove both copies and display `/FE` without immediately saving the default. Notes and review decisions are untouched.

| Path | Emphasis |
| --- | --- |
| `/FE` | Agency and freelance frontend development |
| `/SD` | Software development, agile teamwork and university projects |
| `/GD` | Gameplay programming and interactive prototypes |

Edit the text, skills and project priorities in `src/profiles.ts`. The first three project IDs in each priority list appear in the welcome window. The same order applies to the menu, project browser and previous/next buttons. Project links retain the profile path, for example `/SD#work/dotnet`.

The Vite build writes an index page per profile for static hosting. Run `npm run build` and `npm run preview` to check the built pages. Local approval sheets and screenshots live in `docs/review/` and are excluded from the build.
