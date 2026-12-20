export default function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full flex items-center justify-center max-w-7xl">
      {children}
    </div>
  );
}
