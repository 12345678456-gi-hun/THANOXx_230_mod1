# THANOXx_230_Mods

Next.js App Router + Tailwind + Supabase + Cloudinary foundation for a Minecraft mod-sharing platform.

## Setup
1. Install dependencies
2. Copy `.env.local`
3. Apply `supabase/schema.sql` in Supabase SQL editor
4. Run `npm run dev`

## Notes
- Raw `.jar` and `.zip` uploads use Cloudinary `resource_type: "raw"`.
- Admin delete route removes mod records and Cloudinary assets.
- The UI is pure dark mode with neon-green cyber styling.
- The brand name is animated in the navbar and footer.
