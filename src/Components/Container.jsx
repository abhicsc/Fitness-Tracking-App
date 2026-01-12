export default function Container({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-md mx-auto space-y-6">
        {children}
      </div>
    </div>
  );
}