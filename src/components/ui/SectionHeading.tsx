interface SectionHeadingProps {
  index: string;
  id: string;
  title: string;
  description?: string;
}

export function SectionHeading({ index, id, title, description }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="section-index">{index}</p>
      <h2 id={id}>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}
