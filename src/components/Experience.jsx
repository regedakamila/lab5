function Experience() {
  return (
    <section className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b pb-2">Досвід роботи</h2>

      <div className="mb-4">
        <h3 className="text-lg font-semibold text-green-700 mb-2">
          Навчальні проєкти з кібербезпеки та розробки
        </h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Розробка утиліт на Python та C# для аналізу мережевого трафіку,
          автоматизації перевірки вразливостей та збору інформації з відкритих джерел (OSINT).
        </p>
      </div>
    </section>
  );
}

export default Experience;