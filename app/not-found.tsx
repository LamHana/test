import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-primary text-6xl font-bold">404</h1>
      <p className="text-muted-foreground">Page not found</p>
      <Link href="/" className="btn-primary rounded-lg px-6 py-2 text-white">
        Back to home
      </Link>
    </div>
  );
}
