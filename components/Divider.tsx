// Thin gray line between page sections, inset to the content width.
export default function Divider() {
  return (
    <div className="container-x" aria-hidden="true">
      <div className="h-px bg-black/15" />
    </div>
  );
}
