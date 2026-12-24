import type { Metadata } from "next";
import { Dashboard } from "@/components/admin/Dashboard";
import { LoginForm } from "@/components/admin/LoginForm";
import { isPasswordConfigured, isSignedIn } from "@/lib/admin-auth";
import { resolveContent } from "@/lib/content/content";
import { isStorageReady, readStored } from "@/lib/content/store";

export const metadata: Metadata = {
  title: "Admin — Sonru Isele Charity Foundation",
  robots: { index: false, follow: false },
};

// Saving runs on this page; storage can be slow to answer.
export const maxDuration = 30;

function SetupNotice({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-svh items-center justify-center bg-secondary px-4">
      <div className="max-w-md rounded-2xl border border-border bg-card p-8 text-sm leading-relaxed shadow-soft">
        <h1 className="text-xl font-semibold">Finish setting up the dashboard</h1>
        <p className="mt-3 text-muted-foreground">{children}</p>
      </div>
    </main>
  );
}

export default async function AdminPage() {
  // isSignedIn reads cookies first, which keeps this page out of the static build.
  const signedIn = await isSignedIn();
  if (!isPasswordConfigured()) {
    return (
      <SetupNotice>
        Add an environment variable named ADMIN_PASSWORD, at least 12 characters long, to the Vercel project. Then
        redeploy the site.
      </SetupNotice>
    );
  }
  if (!signedIn) return <LoginForm />;
  if (!isStorageReady()) {
    return (
      <SetupNotice>
        Create a public Blob store in the Vercel project’s Storage tab and connect it to this project. Then redeploy the
        site.
      </SetupNotice>
    );
  }
  return <Dashboard saved={resolveContent(await readStored())} />;
}
