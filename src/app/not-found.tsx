import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageHeader
        title="We could not find that page"
        intro="The link may be old, or the address may have a typing mistake."
      />
      <div className="section">
        <div className="wrap button-row">
          <Link className="button button-green" href="/">
            Go to the homepage
          </Link>
          <Link className="button button-outline" href="/services/">
            See all courses
          </Link>
        </div>
      </div>
    </>
  );
}
