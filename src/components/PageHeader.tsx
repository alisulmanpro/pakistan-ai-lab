import Link from "next/link";
import { HeroNetwork } from "./HeroNetwork";

type Props = { title: string; intro?: string; current?: string };

export function PageHeader({ title, intro, current }: Props) {
  return (
    <div className="page-header">
      <HeroNetwork />
      <div className="wrap">
        {current && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{current}</span>
          </nav>
        )}
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
    </div>
  );
}
