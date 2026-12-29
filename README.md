# Jagdhamba Interior

Static portfolio website built with Next.js.

## Add or change a project

1. Put the photos in `public/projects/<folder>/`.
   - Name the main photo `cover.jpg`. If there is no cover, the first photo is used.
   - Other photos can have any name. They show in name order: `01.jpg`, `02.jpg`, ...
   - Use JPG, PNG, WebP or AVIF. iPhone HEIC photos must be saved as JPG first.
2. Add or edit the entry in `content/projects.json`:

```json
{
  "client": "Client name",
  "location": "Area, City",
  "type": "3 BHK Home",
  "folder": "client-folder-name",
  "summary": "One or two lines about the work."
}
```

`type` is optional. `folder` must match the folder name exactly, including capital
letters, and becomes the page link. Use only letters, numbers and dashes.
Projects show in the same order as the file. The first four are in the big slider on
the home page, and the second one is also shown in the wide spotlight.

To remove a project, delete its entry and its folder.

## Change company details

Phone, WhatsApp number, email, address, services and other home page text are in
`content/site.json`. Write the WhatsApp number with country code and digits only.

## Run on your computer

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Restart `npm run dev` if new photos do not show.

## Deploy on Vercel

Import the project in Vercel, or run `npx vercel` inside this folder. No settings
are needed.
