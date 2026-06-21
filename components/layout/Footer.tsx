export default function Footer() {
  return (
    <footer className="bg-[var(--color-ink)] text-white py-8">
      <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-4 px-6 text-center md:text-left">
        <div>
          <p className="font-bold">Estudiando Juntos</p>
          <p className="text-sm text-slate-300 mt-1">Fomentando la colaboración académica</p>
        </div>
        <div>
          <p className="font-medium">Universidad de Monterrey</p>
          <p className="text-sm text-slate-300 mt-1">2025</p>
        </div>
      </div>
    </footer>
  );
}
