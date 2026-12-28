type Props = { title: string; intro?: string };

export function PageHeader({ title, intro }: Props) {
  return (
    <div className="page-header">
      <div className="wrap">
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
    </div>
  );
}
