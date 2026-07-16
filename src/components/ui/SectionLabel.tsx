type SectionLabelProps = {
  index: string;
  children: string;
};

export default function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <p className="metadata text-muted">
      <span className="numeric-index mr-2">{index}</span>
      {children}
    </p>
  );
}
