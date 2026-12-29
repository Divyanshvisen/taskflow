interface HeaderProps {
  openCount: number;
}

export function Header({ openCount }: HeaderProps) {
  const label = openCount === 1 ? "open task" : "open tasks";

  return (
    <header className="app-header">
      <h1>TaskFlow</h1>
      <p className="task-counter">
        {openCount} {label}
      </p>
    </header>
  );
}
