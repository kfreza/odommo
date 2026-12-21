type PageLoaderProps = {
  label?: string;
};

// Pulsing blood drop shown while a page loads
export const PageLoader = ({ label = "Loading" }: PageLoaderProps) => {
  return (
    <div role="status" aria-live="polite" className="flex flex-1 flex-col items-center justify-center gap-4 py-24">
      <svg viewBox="0 0 32 32" className="cs_loader_drop size-12" aria-hidden="true">
        <path
          d="M16 2.5c-.4 0-.8.2-1 .5C11.6 7.6 6 14.6 6 20a10 10 0 0 0 20 0c0-5.4-5.6-12.4-9-17-.2-.3-.6-.5-1-.5Z"
          fill="var(--cs_primary_color)"
        />
      </svg>
      <p className="text-sm font-medium">{label}…</p>
    </div>
  );
};
