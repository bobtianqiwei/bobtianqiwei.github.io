# Work Content System

`content/works-index.js`

- Central source for `/works/` homepage ordering and section placement.
- Each `entry` controls one work card or lightbox item on the works index.

`content/design-index.js`

- Central source for `/design/` homepage sections and card ordering.
- `featureRows` controls the large two-up cards.
- `columns` controls the three-column project stacks.

`content/design-legacy-items.js`

- Shared source for design homepage items that are not yet modeled in [`content/works-index.js`](/Volumes/Disk/Programming/bobtianqiwei.github.io/content/works-index.js).
- Keeps lightbox-only and external-link design items out of the old per-file `content/works/*.js` dependency path.

`content/swe-index.js`

- Central source for `/swe/classic/` homepage content.
- `trustedBy` controls the logo row.
- `essentials` controls the featured project table.
- `selectedProjects` controls the lower project list.

`content/music/`

- One file per music card.
- Use [`_template.js`](/Volumes/Disk/Programming/bobtianqiwei.github.io/content/music/_template.js) as the starting point.
- `column` controls which of the 3 music columns the item belongs to.
- `order` controls the top-to-bottom order inside that column.

`content/audio/`

- Shared audio files and playlist data used across Vision, Works, and SWE pages.
- `playlist.js` stores the shared track list.

Build command:

```bash
npm run build:works
npm run build:design-index
npm run build:swe-index
npm run build:portfolio-indexes
```

Generated files:

- `/works/index.html`
- `/design/index.html`
- `/swe/classic/index.html`
- Project detail pages under `/works/*/index.html`

`content/projects/`

- One file per shared project content source.
- Use [`_template.js`](/Volumes/Disk/Programming/bobtianqiwei.github.io/content/projects/_template.js) as the starting point.
- `content` stores the canonical project information.
- `views` defines which pages should be generated from the same content.

Generated files from project views:

- `/works/<slug>/index.html`
- `/design/<slug>/index.html`
- `/swe/classic/<slug>/index.html`

The `/works/` case study template uses `.works-project-grid` with 12 columns on desktop, 8 on tablets, and 4 on phones. Use `bodyHtml` with paragraphs and lists for prose, and `figure`, `images`, `video`, or `mediaItems` for media. By default, titles, prose, galleries, and captions share the same centered eight columns on desktop and fill the grid on smaller screens. Use `.works-project-full` on a direct grid item for an unusually detailed visual that needs the full container.

Use `rows` for side-by-side content. Each row takes `left` and `right` cells and defaults to 6+6 on desktop. Set `layout` to `"4+8"` or `"8+4"` for an uneven split. A row with `full` takes one cell across the grid. Paired cells stack in source order on phones.
