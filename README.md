This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

## Admin dashboard

Photos and text can be changed at `/admin`. Changes go live as soon as they are saved.

### Setup on Vercel

1. In the project's **Storage** tab, create a **Blob** store with **public** access and connect it to the project.
2. In **Settings > Environment Variables**, add `ADMIN_PASSWORD` (at least 12 characters). Changing it signs everyone out.
3. Redeploy.

Preview deployments save their own copy of the content, so testing there does not change the live site.

### Running locally

Put `ADMIN_PASSWORD=...` in `.env.local`. Without a Blob store, changes are saved in `.data/` and `public/uploads/`, which git ignores.

### Making something else editable

Add a field with its default value to `lib/content/fields.ts`, then read it in the component with `useContent()`. It appears in the dashboard automatically.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
