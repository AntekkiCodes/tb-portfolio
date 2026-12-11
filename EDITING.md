# Editing your portfolio

The site is built with [Quartz](https://quartz.jzhao.xyz). You write Markdown, Quartz turns it into a website and a graph. All commands run from this folder (`prod`).

## 1. Preview while you edit

```
npx quartz build --serve
```

Open http://localhost:8080. The page reloads when you save a file. Stop with Ctrl+C.

## 2. Where things live

| What | File |
| --- | --- |
| Home page (hero, tech logos, project cards) | `content/index.md` |
| About, contact | `content/notes/about.md`, `content/notes/contact.md` |
| Projects | `content/notes/projects/*.md` |
| Skills | `content/notes/skills/*.md` |
| Colours, fonts, site title, which widgets show | `quartz.config.yaml` |
| Custom look (cards, logo chips, spacing) | `quartz/styles/custom.scss` |
| Your images and videos | `content/images/` (create it) |

Every `.md` file under `content/` becomes a page and a node in the graph.

## 3. Edit text

Open the file, replace the placeholder text, save. Look for `> [!todo]` boxes: they mark what still needs your real info. Delete the box once you've filled that part in.

Each page starts with a header between `---` lines:

```
---
title: Web-based CRM
description: Group project, web CRM
tags:
  - project
---
```

`title` is the page name and the graph label.

## 4. Add a new page

1. Create `content/notes/projects/my-project.md` (copy `crm.md` as a template).
2. Set the `title` in the header.
3. Link to it from `content/index.md`: add a card in the `project-grid`, or a link like `[[notes/projects/my-project|My project]]`.

## 5. Links and the graph

- Link to another page with `[[notes/skills/erp|ERP skills]]`. The part after `|` is the visible text.
- Every link creates an edge in the graph. A page nobody links to shows up as a lonely dot, so link new pages from at least one other page.
- Normal links work too: `[GitHub](https://github.com/AntekkiCodes)`.

## 6. Images and video

Put files in `content/images/`, then:

```
![Pipeline board](images/crm-pipeline.png)
```

For video, either upload to YouTube and paste its embed `<iframe>`, or put a short `.mp4` in `content/images/` and use:

```
<video src="images/crm-demo.mp4" controls width="100%"></video>
```

Replace the dashed `<div class="media-slot">` boxes with these. Keep images under about 500 KB (resize them first) so the site loads fast.

## 7. Tech logos

In `content/index.md` and project notes, each logo is one line:

```
<span class="logo-item"><img src="https://cdn.simpleicons.org/python" alt="Python" loading="lazy" /> Python</span>
```

Change `python` to any name from https://simpleicons.org (use the slug shown there) and update the label. Copy a line to add one, delete a line to remove one. A broken image means the slug is wrong.

## 8. Show or hide interface parts

In `quartz.config.yaml`, each plugin has `enabled: true` or `false`. Currently hidden: explorer, reader mode, breadcrumbs, properties box, backlinks, reading time, table of contents. To bring one back, find `source: "@quartz-community/<name>"` and set `enabled: true`.

## 9. Colours and fonts

`quartz.config.yaml`, under `theme`. `secondary` is the main purple, `tertiary` is the teal accent. Light and dark mode have separate colours.

## 10. Before you publish

1. Set `baseUrl` in `quartz.config.yaml` to your real address (for GitHub Pages: `yourname.github.io/repo-name`).
2. Search the content for `Placeholder` and `todo` and clear them all.
3. Run `npx quartz build`. Fix any warnings.
4. The finished site is in the `public/` folder.

## 11. Troubleshooting

- **Nothing changes in the browser:** hard refresh (Cmd+Shift+R), or restart the serve command.
- **Page missing from graph:** nothing links to it, or the file is in an ignored folder (`private`, `templates`, `.obsidian`).
- **Build error after editing the config:** the YAML is whitespace-sensitive. Keep the indentation exactly as it was.
- **Undo a mistake:** if the folder is in git, `git checkout -- <file>` restores it.
