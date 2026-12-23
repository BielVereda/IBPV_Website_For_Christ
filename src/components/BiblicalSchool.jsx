export default function BiblicalSchool() {
  const academies = [
    {
      title: 'Academia Bíblica',
      description: 'Estudo das Escrituras em 6 módulos.',
      icon: '01',
    },
    {
      title: 'Academia de Casais',
      description: 'Uma caminhada bíblica para casamentos firmados na Palavra.',
      icon: '02',
    },
    {
      title: 'Academia de Oração',
      description: 'Aprofundamento na vida de oração e intercessão.',
      icon: '03',
    },
    {
      title: 'Academia de Liderança',
      description: 'Formação bíblica para servir e liderar com excelência.',
      icon: '04',
    },
    {
      title: 'Fundamentos Bíblicos',
      description: 'Bases essenciais da fé cristã para crescer em Cristo.',
      icon: '05',
    },
  ];

  return (
    <section className="biblical-school" id="escola-biblica" aria-labelledby="biblical-school-heading">
      <div className="container biblical-school-grid">
        <div className="biblical-school-intro">
          <span className="section-eyebrow section-eyebrow--light">Aprendizado e formação</span>
          <h2 id="biblical-school-heading" className="section-title section-title--light">
            Escola <strong>Bíblica</strong>
          </h2>
          <p>
            A Escola Bíblica é dividida em módulos denominados academias.
            Cada formação foi pensada para ajudar você a conhecer as Escrituras,
            fortalecer sua fé e viver o Evangelho no dia a dia.
          </p>
        </div>

        <div className="biblical-school-academies" aria-label="Academias da Escola Bíblica">
          {academies.map((academy) => (
            <article className="biblical-academy-card" key={academy.title}>
              <span className="biblical-academy-number" aria-hidden="true">{academy.icon}</span>
              <div>
                <h3>{academy.title}</h3>
                <p>{academy.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
