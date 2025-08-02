import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid h-screen grid-cols-1 place-items-center">
      <div className="space-y-4 text-center">
        <h1 className="text-3xl">Not found</h1>
        <p>Cloud not find requested resource</p>
        <Link
          href="/blog"
          className="inline-flex items-center px-3 py-2 text-center text-sm font-medium text-amber-100"
        >
          all posts
        </Link>
      </div>
    </div>
  );
}
