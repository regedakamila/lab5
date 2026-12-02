function Education() {
  return (
    <section className="bg-white p-6 rounded-xl shadow-md mb-6 border-l-4 border-blue-500">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b pb-2">Освіта та Навички</h2>

      <ul className="mb-6 space-y-2">
        <li className="text-slate-700">
          <strong className="text-blue-700 font-semibold">Національний університет "Львівська політехніка"</strong>
          <p className="text-slate-500 italic mt-1">Спеціальність "Кібербезпека", 2 курс.</p>
        </li>
      </ul>

      <h3 className="text-xl font-semibold text-slate-800 mb-3">Навички</h3>
      <ul className="list-disc list-inside text-slate-700 space-y-1 ml-2">
        <li>Розробка Python, C# скриптів</li>
        <li>OSINT</li>
        <li>Промпт-інжиніринг</li>
      </ul>
    </section>
  );
}

export default Education;