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
    <section className="w-full max-w-7xl mx-auto px-2 flex-1">{children}</section>
  );
}

export function Footer({ children }: { children: React.ReactNode }) {
  return (
    <footer className="bg-(--frame) sticky bottom-0 left-0 w-full">
      <div className="w-full max-w-7xl mx-auto p-5 text-(--bg) flex justify-between items-center">
        {children}
      </div>
    </footer>
  );
}
