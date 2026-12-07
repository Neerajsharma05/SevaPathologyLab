export default function ServiceCard({ item }) {
  const hasPrice = typeof item.price === "number";
  return (
    <li className="card flex flex-col gap-1.5">
      <div className="flex items-start justify-between gap-3">
        <h4 className="font-semibold text-navy-900">{item.name}</h4>
        {hasPrice && (
          <span className="shrink-0 rounded-md bg-brand-50 px-2 py-0.5 text-sm font-semibold text-brand-800">
            ₹{item.price}
          </span>
        )}
      </div>
      {item.description && <p className="text-sm text-muted">{item.description}</p>}
      {item.preparation && (
        <p className="text-sm text-muted">
          <span className="font-semibold text-ink">Preparation: </span>
          {item.preparation}
        </p>
      )}
    </li>
  );
}
