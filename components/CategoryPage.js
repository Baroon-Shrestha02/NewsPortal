export default function CategoryPage({ title }) {
  return (
    <div className="container mx-auto px-4 py-10">
      <section className="min-h-[360px] rounded border border-dashed border-gray-300 bg-white p-8">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        <p className="mt-3 text-gray-600">Middle section content goes here.</p>
      </section>
    </div>
  );
}
