# Muhammad Saad Tariq — Grand Line 16-Bit Developer Portfolio

A 16-bit One Piece inspired, Grand Line voyage freelance developer portfolio built for **Muhammad Saad Tariq** (Freelance Web Developer, Islamabad, Pakistan).

## Journey Architecture

1. **Windmill Village (`#home`)**: East Blue coastal landscape with spinning pixel windmill, coastal cottages, swaying palms, wooden dock, and pirate ship anchored out at sea (`WindmillVillageScene`).
2. **Leaving East Blue (`EastBlueTransition`)**: Scroll-scrubbed open sea passage with a sailing ship and rotating compass rose.
3. **First Island — Harbour Village (`#about`)**: Tropical harbour island banner, Explorer's Journal, and a 16-bit RPG Captain's Profile panel highlighting COMSATS University Islamabad and internship experience at bVoir Technologies.
4. **Archipelago of Creations (`#projects`)**: Sticky, scroll-driven card deck (`01 / 05` → `05 / 05`) showcasing **Wisdom Oak School**, **bVoir Full-Stack E-commerce**, **Dukandar AI**, **SHADOWSOC**, and **Smart Campus Service Request Platform**, followed by the **Archipelago Outposts** logbook (**InkBoard**, **Business Lead-Finder & Website Auditor**, and **TaskForge**).
5. **The Training Grounds (`#skills`)**: Interactive 16-bit RPG crew loadout & technology inspector across Frontend, Backend and Databases, and Cloud, Tools & AI.
6. **The Shipyard (`#services`)**: Asymmetric drydock workbench pairing 4 interactive berths with custom 16-bit shipyard workstation illustrations.
7. **Navigation Room (`#process`)**: Parchment nautical chart table with a scroll-scrubbed ship sailing across Discover, Plan, Build, and Launch.
8. **Final Island — Sunset Harbour (`#contact`)**: Golden sunset harbour scene with arriving ship, treasure chest, corked message bottle, direct contact channels (`saadtq45@gmail.com`, `+92 320 9895913`, `github.com/muhammadsaad45`), and validated dispatch form.

## Contact Endpoint Configuration

All personal details, projects, skills, services, and process steps live in `src/data/portfolio.ts`.

Without an endpoint, the form offers the visitor their finished message to send by WhatsApp or email. To enable direct form submissions, set `VITE_CONTACT_ENDPOINT` in your `.env` file to a JSON `POST` form endpoint (e.g., Formspree or your own API route).

## Development

```bash
npm install
npm run dev
npm run build
```
