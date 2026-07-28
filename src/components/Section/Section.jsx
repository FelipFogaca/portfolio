import "./Section.css";

export default function Section({ id, title, children }) {
  return (
    <section className="section" id={id}>
      <span className="section__eyebrow">{title}</span>
      <h2 className="section__title">{title}</h2>
      <div className="section__body">
        {children ?? (
          <p className="section__placeholder">
            Conteúdo em construção. Edite{" "}
            <code>src/components/Section</code> ou crie um componente próprio
            para esta seção.
          </p>
        )}
      </div>
    </section>
  );
}
