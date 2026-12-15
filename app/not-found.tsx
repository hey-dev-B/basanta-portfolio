import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-4 text-center">
      <div>
        <h1 className="text-4xl font-bold">Screen not found</h1>
        <Link href="/" className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-accent px-5 font-semibold text-on-accent">Back home</Link>
      </div>
    </main>
  );
}
