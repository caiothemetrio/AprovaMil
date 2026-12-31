const exams = [
  { name: "EsPCEx", detail: "Escola Preparatória de Cadetes do Exército", level: "Ensino médio" },
  { name: "EPCAR", detail: "Escola Preparatória de Cadetes do Ar", level: "Ensino fundamental" },
  { name: "Colégio Naval", detail: "Formação de nível médio da Marinha", level: "Ensino fundamental" },
  { name: "AFA", detail: "Academia da Força Aérea", level: "Ensino médio" },
  { name: "ITA", detail: "Instituto Tecnológico de Aeronáutica", level: "Ensino médio" },
  { name: "IME", detail: "Instituto Militar de Engenharia", level: "Ensino médio" }
];

const areas = [
  ["Matemática", "Fundamentos, álgebra, geometria e questões."],
  ["Português", "Gramática, interpretação e literatura."],
  ["Física", "Teoria, fórmulas e resolução de exercícios."],
  ["Química", "Conteúdo organizado por assunto."],
  ["História", "História do Brasil e história geral."],
  ["Geografia", "Geografia física, humana e do Brasil."]
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">A</span><span>Aprova<span className="brand-light">Mil</span></span></a>
        <nav aria-label="Navegação principal">
          <a href="#concursos">Concursos</a><a href="#materias">Matérias</a><a href="#materiais">Materiais</a><a href="#sobre">Sobre</a>
        </nav>
        <a className="nav-cta" href="#concursos">Começar a estudar <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> PLATAFORMA GRATUITA DE ESTUDOS</div>
          <h1>Seu esforço de hoje.<br /><em>Sua conquista</em> amanhã.</h1>
          <p>Um só lugar para organizar sua preparação para os concursos militares. Encontre conteúdos, provas e caminhos para avançar nos estudos.</p>
          <div className="hero-actions"><a className="primary-btn" href="#concursos">Explorar concursos <span>→</span></a><a className="text-btn" href="#materias">Conhecer matérias</a></div>
          <div className="hero-note"><span>✓</span> Acesso gratuito. Conhecimento para todos.</div>
        </div>
        <div className="hero-visual" aria-label="Painel ilustrativo de estudos">
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          <div className="visual-card main-card"><div className="card-kicker">SUA JORNADA COMEÇA AQUI</div><div className="target-icon">✦</div><div className="visual-title">Preparação<br />com propósito.</div><div className="visual-line" /><div className="visual-bottom"><span>APROVAMIL</span><span>01 / 06</span></div></div>
          <div className="float-card float-top"><span className="float-symbol">✓</span><span><b>Estude com direção</b><small>Conteúdo organizado</small></span></div>
          <div className="float-card float-bottom"><span className="float-symbol book-symbol">▤</span><span><b>Um objetivo por vez</b><small>Avance no seu ritmo</small></span></div>
        </div>
      </section>

      <section className="trust-strip"><div><b>100% gratuito</b><span>Sem mensalidades ou conteúdo bloqueado</span></div><div><b>Vários concursos</b><span>Do fundamental ao ensino superior</span></div><div><b>Estudo organizado</b><span>Materiais por matéria e assunto</span></div></section>

      <section className="section" id="concursos">
        <div className="section-heading"><div><div className="eyebrow">ENCONTRE SEU OBJETIVO</div><h2>Qual é o seu próximo desafio?</h2><p>Conheça alguns dos principais caminhos de ingresso nas Forças Armadas.</p></div><a className="see-all" href="#concursos">Ver concursos <span>→</span></a></div>
        <div className="exam-grid">{exams.map((exam, index) => <article className="exam-card" key={exam.name}><div className="exam-top"><span className="exam-index">0{index + 1}</span><span className="arrow-circle">↗</span></div><h3>{exam.name}</h3><p>{exam.detail}</p><div className="exam-footer"><span>{exam.level}</span><span>Explorar →</span></div></article>)}</div>
      </section>

      <section className="subjects-section" id="materias"><div className="section-heading"><div><div className="eyebrow">CONSTRUA SUA BASE</div><h2>Conhecimento que abre caminhos.</h2><p>Organize sua preparação começando pelas matérias.</p></div></div><div className="subject-grid">{areas.map(([name, desc], i) => <article className="subject-card" key={name}><span className="subject-number">0{i + 1}</span><div><h3>{name}</h3><p>{desc}</p></div><span className="subject-arrow">↗</span></article>)}</div></section>

      <section className="resources" id="materiais"><div><div className="eyebrow light-eyebrow">TUDO EM UM SÓ LUGAR</div><h2>Estude com materiais<br />que fazem sentido.</h2><p>Uma biblioteca em construção para reunir videoaulas, provas anteriores, gabaritos e conteúdos de apoio, com fontes identificadas.</p></div><div className="resource-list"><div><span>01</span><b>Provas anteriores</b><small>Conheça o formato das avaliações.</small><i>↗</i></div><div><span>02</span><b>Videoaulas</b><small>Encontre explicações e aulas gratuitas.</small><i>↗</i></div><div><span>03</span><b>Materiais de apoio</b><small>Reforce sua preparação por assunto.</small><i>↗</i></div></div></section>

      <section className="closing" id="sobre"><div className="closing-mark">A</div><div><div className="eyebrow">APROVAMIL</div><h2>Seu caminho para a aprovação.</h2><p>Uma plataforma gratuita, feita para apoiar quem tem um objetivo e disposição para estudar.</p></div><a className="primary-btn" href="#concursos">Começar agora <span>→</span></a></section>
      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">A</span><span>Aprova<span className="brand-light">Mil</span></span></a><span>© 2026 AprovaMil. Educação e oportunidade.</span><span>Plataforma independente e gratuita.</span></footer>
    </main>
  );
}
