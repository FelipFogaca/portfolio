import "./Section.css";

export default function Section({ id, title, children }) {
  return (
    <section className="section" id={id}>
      <h2 className="section__title">{title}</h2>
      <div className="section__body">
        {children ?? (
          <p className="section__placeholder">
           {" "}
            <code>src/components/Section</code> 
          </p>
        )}
      </div>
    </section>
  );
}
