import Link from "next/link";
import { HeroNetwork } from "./HeroNetwork";

type Props = {
  title: string;
  intro?: string;
  current?: string;
  parent?: { label: string; href: string };
  variant?: "dark" | "pale";
  children?: React.ReactNode;
};

export function PageHeader(props: Props) {
  const { title, intro, current, parent, variant, children } = props;
  return (
    <div
      className={variant ? `page-header page-header-${variant}` : "page-header"}
    >
      {variant !== "pale" && <HeroNetwork />}
      <div className="wrap">
        {current && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            {parent && (
              <>
                <Link href={parent.href}>{parent.label}</Link>
                <span aria-hidden="true">/</span>
              </>
            )}
            <span aria-current="page">{current}</span>
          </nav>
        )}
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        {children}
      </div>
    </div>
  );
}
