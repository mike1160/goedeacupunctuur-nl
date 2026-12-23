# goedeacupunctuur.nl

Landelijke gids voor acupunctuur en massage (Next.js, Postgres, Three.js).

- Lokaal: `sh scripts/lokaal.sh` en open http://localhost:3160. Na `npm run build` kan ook `sh scripts/lokaal.sh start`.
- Startvermeldingen: `src/data/praktijken.ts`. Aanmeldingen staan in Postgres; de tabellen worden vanzelf aangemaakt.
- Teksten: `src/data/kennis.ts` en `src/data/vragen.ts`. Actietekst: `src/lib/site.ts`.
- 3D-kaart: `src/lib/kaart3d.ts`. Provinciegrenzen: CBS/Kadaster via cartomap, plaatsen: PDOK.
- Beheer: `/beheer`.

Nodig op Vercel: `DATABASE_URL` (Postgres, regio Frankfurt) en `ADMIN_PASSWORD` (minstens 12 tekens). Zonder database werkt de gids, maar aanmelden en contact niet.
