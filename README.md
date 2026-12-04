# The Wang Time

A newspaper-style video journalism portfolio for JAM 365S (Video Journalism, Duke, fall 2026),
built with SvelteKit and exported as a static site.

## Editing

Everything the page says is in [`src/lib/stories.ts`](src/lib/stories.ts): headlines, summaries,
YouTube links and running times.

To add the package once it is on YouTube, paste its link into `lead.video` (and its length in
seconds into `lead.seconds`). The "In the edit bay" slot turns into the video.

## Running

```sh
bun install
bun run dev      # http://localhost:5173
bun run build    # static site in build/
```

Pushing to `main` builds the site with GitHub Actions and deploys it to GitHub Pages at
https://times.byeric.wang.
