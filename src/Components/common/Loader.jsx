export default function Loader({ label = "Chargement..." }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader-ball" aria-hidden="true" />
      <span className="page-sub">{label}</span>
    </div>
  );
}
