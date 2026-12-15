export function Header({ children }: { children: React.ReactNode }) {
  return (
    <header className="bg-(--frame)">
      <div className="w-full max-w-7xl mx-auto p-5 text-(--bg) flex justify-between items-center">
        {children}
      </div>
    </header>
  );
}

export function Wrap({ children }: { children: React.ReactNode }) {
  return (
    <main className="w-full max-w-7xl mx-auto px-2 flex-1">{children}</main>
  );
}
