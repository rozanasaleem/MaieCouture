
## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Atelier dashboard

Open `/admin` and sign in with a backend admin account. The frontend uses
`NEXT_PUBLIC_API_BASE_URL`, or the server-only `ADMIN_API_BASE_URL` if set, to
validate the account and access the admin API.

Use **Add a piece** to upload a cover and up to five gallery photos. The browser
prepares the images for upload and the backend saves them in PostgreSQL with the
piece. The form also accepts existing image URLs. The stock list shows published
pieces marked sold out or unavailable for direct purchase, plus zero-stock
variants of limited pieces. Zero-stock checks exclude made-to-order variants.

The existing Drive collection is served from `public/catalog/december-2026`.
The Wix photos are served from `public/catalog/wix` when a local copy exists.
To add local copies for newly imported Wix URLs, run
`python3 scripts/localize_wix_images.py <catalog-source-file>` from the repository
root with Pillow installed. Deploy the generated photos and image list together.
