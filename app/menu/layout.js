export default function MenuLayout({ children }) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-orange-200 bg-orange-50 px-5 py-4">
        <p className="text-sm leading-relaxed text-amber-900">
          <span className="font-bold text-orange-600">
            DapurKita —
          </span>{' '}
          Jelajahi berbagai pilihan makanan, minuman, dan camilan
          dalam satu katalog. Temukan menu yang sesuai dengan selera kamu.
        </p>
      </div>

      {children}
    </div>
  );
}
