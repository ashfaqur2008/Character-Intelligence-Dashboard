export function ErrorState({
  title = 'Something went wrong',
  message = 'We could not load this data. Please try again.',
  onRetry,
}) {
  return (
    <div className="state-panel state-panel--error" role="alert">
      <div className="state-panel__icon" aria-hidden="true">
        ⚠️
      </div>
      <h3 className="state-panel__title">{title}</h3>
      <p className="state-panel__message">{message}</p>
      {onRetry && (
        <button type="button" className="btn btn--primary" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}
