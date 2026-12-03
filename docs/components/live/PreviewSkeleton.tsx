export function PreviewSkeleton() {
  return (
    <div className="flex flex-col gap-3 animate-pulse" aria-hidden>
      <div className="h-5 w-2/5 rounded-md bg-fd-muted" />
      <div className="h-3 w-full rounded bg-fd-muted" />
      <div className="h-3 w-4/5 rounded bg-fd-muted" />
    </div>
  );
}
