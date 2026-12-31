# Press Start Here

Publish one game and a direct way to get it. Add a separate press page when you have cleared files. All three bundled games are fictional. The local wishlist writes one string to browser storage. It cannot affect a storefront account.

## Start locally

Use Node 22.23.4+ on the 22 line or a compatible later LTS release. Tested with Node 24.22.3. From this directory run `npm ci`, then `npm run dev`. Edit **src/profile.ts**. Run `npm run check`, `npm run build` and `npm run preview` to inspect the final output. A static web server needs only the resulting **dist** directory. No account, remote font, SDK or server process is required at runtime.

On a POSIX shell, `P4_OWNER=2 npm run dev` shows Box Up, `P4_OWNER=3 npm run dev` shows the field guide. On PowerShell, set `$env:P4_OWNER = "2"` before running npm and clear it with `Remove-Item Env:P4_OWNER` afterwards. Omit P4_OWNER for your own release. The examples live in **src/examples.ts**. The reusable fields are listed in **src/schema.ts**.

## Replace the racing game

1. Start with the short Box Up example. Copy its object into profile.ts, keeping the export name **profile**. Set the real title, studio, contact, summary, genre, status and platforms. Delete **sample** before publishing. Set **kitUrl** to the absolute HTTPS home directory of the game with the final slash, including any subpath. This sets printable image addresses. The page adds the sharing URL and image after you remove **sample**. Use a public mailbox even without press assets.
2. Put only public images in **src/art**. Lowercase PNG, JPEG and WebP names can have hyphens and underscores. List the first ordinary screenshot in **shots**, giving it a descriptive alt, short title and one sentence about a decision the player makes. This also supplies the social image. The landing page works with just one picture. For several, consider approach, decision and consequence. Choose **mediaLabel** to distinguish real gameplay from an illustration or a mock-up. Enable **trailer** only with an HTTPS video page you control. It opens on request.
3. Choose **style**. Use **block** for a square image, **paper** for a longer title and mixed frames or **velocity** for a racing poster. Remove **racing** to drop the studio fins and race map. Remove **artwork** to make the first shot the opener. No 3D tools are needed. For the illustrated option, supply an approximately 2:1 wide background, an optional transparent subject facing into the page and a short wide transparent title. Keep words out of the background. **wordmark** is a separate cleared press file. Colors and type tokens live at the top of **src/launch.css**. The launch page and press kit share their local font declarations in **src/fonts.css**. Check contrast after editing them.
4. Link the real listing in **stores**. The first non-preview destination receives the hero action. Use one release state for stores with equivalent offers. Optional **platforms** inside each store explains OS restrictions. Campaign query strings survive. Optional **date**, **price**, **studioBio**, **requirements**, **community** and **publisher** may be omitted. Avoid a purchase action for a free release.
5. Keep **uses** and **files** empty to omit the press page. Otherwise add a use ID, label and terms, then choose the allowed use IDs on each downloadable file. Give each a distinct name, alt and rights credit. The page at **press/** can print the selected still with its source and terms. Without JavaScript it prints all applicable groups. Download **credits.txt** for the complete ledger. List restricted material by name under **byRequest**. Never put the private originals in the repository or public directory. An image on the player page can still be saved by a visitor.
6. Set **ASTRO_BASE** at build time for subdirectories, for example `ASTRO_BASE=/games/bay/ npm run build`. Serve at that path. Test direct entry, refresh, keyboard, image download, printed facts, a blocked font and narrow widths. Replace **public/mark.svg** to change the browser icon on both pages. Inspect **dist/media**. Only referenced images are included. The build uses Sharp to make smaller WebP copies for the selector and gameplay guide in **dist/previews**. Keep that directory when deploying. Zoom and press downloads use the originals. Review **ARTWORK.md** and the license notices before sharing.

## Check the handoff to press

The Slipjet renders, logo and studio credits illustrate a release. See [ARTWORK.md](ARTWORK.md) for their actual origins and licences. Confirm with each rightsholder which original files others may republish, where and with what credit. A screenshot or promotional title on the player page needs separate review before you list it in `files`. Download each original from `press/` and compare its filename, image, permitted uses and attribution with `credits.txt`. Check the logo separately from the stills.

## Destinations

| Status | Primary action when a store is configured |
| --- | --- |
| Coming soon | Follow |
| Wishlist available | Wishlist |
| Demo available | Get demo |
| Early access | Get early access |
| Released | Buy |
| Free download | Download |

An example object for an existing **stores** entry is `{ name: 'itch.io', url: 'https://your-studio.itch.io/your-title', platforms: 'Linux' }`. Replace both placeholders with the actual listing. Unavailable live destinations lead to the release section and contact. A sample can instead save a wishlist locally or download a plain-text release card. The **preview** flag marks a secondary discovery link. The field guide links to the real itch.io atmospheric games directory, which has no connection with this fictional game. The example addresses do not receive mail.

## What changes on the page

The arrows, thumbnails, horizontal swipes and arrow keys within the selector change the artwork and copy. Selecting the current still again or using Enlarge opens the viewer. The viewer supports left, right, Escape and swiping. Reduced motion removes the entrance and wipe. The full guide is readable with script disabled. The press route has its own styles and small enhancement script. The build validates image formats and permission IDs in **src/press.ts**. No playback, analytics, remote storage or real game files are bundled.

## Before distributing a press kit

Replace the gallery and the downloadable originals together. Check each file, credit and permission in the generated press page and credits.txt. Test the downloads from a clean build and remove unused samples from public. The sample save stays in the browser. Clear the sample flag and supply a verified store destination for a real wishlist.
