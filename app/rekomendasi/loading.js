export default function LoadingRekomendasi() {
  return (
    <div className="space-y-4">
      <p className="animate-pulse text-sm font-semibold text-slate-600">
        Sedang mengambil rekomendasi film dari API publik...
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="h-44 animate-pulse rounded-2xl bg-slate-200"
          />
        ))}
      </div>
    </div>
  );
}