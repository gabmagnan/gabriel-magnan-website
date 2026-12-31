# gabrielmagnan.com

Personal site of Gabriel Magnan, software developer in Montréal.

Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4. Pages are static; only the mobile menu and the contact form run JavaScript in the browser. The scroll motion is plain CSS and is off for visitors who ask for reduced motion.

## Start

Requires Node.js 22 or later.

```bash
npm install
npm run dev
```

The contact form and the resume need these values in `.env.local`:

```bash
GMAIL_USER=            # address that receives the messages
GMAIL_PASS=            # Gmail app password
GOOGLE_VERIFICATION_CODE=  # optional, Google Search Console
```

## Where things are

| Path                              | What it holds                                    |
| --------------------------------- | ------------------------------------------------ |
| `content/en.ts`                   | Every text of the site                           |
| `components/experience-panel.tsx` | The coloured panels of the home page             |
| `app/globals.css`                 | Colours, type and scroll motion                  |
| `app/contact/`                    | Contact form and the server action that sends it |
| `lib/seo.ts`                      | Page metadata and structured data                |
| `public/work/`                    | Company logos and app screenshots                |

After changing `content/en.ts`, run `npm run files` to remake the resume PDF and the link preview image. It needs Google Chrome.

## Checks

```bash
npm run lint
npm run typecheck
npm run format:check
npm run build
```

The logos and app screenshots belong to their owners.
