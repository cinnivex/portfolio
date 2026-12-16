// A visible reminder in draft content. Remove each one as you fill it in.
export function Todo({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-md border border-dashed border-accent bg-accent-soft/60 px-4 py-3 text-[15px] leading-snug">
      <span className="tag mr-2 text-accent">To do</span>
      {children}
    </div>
  );
}
