import "./BottomNav.css";

export default function BottomNav({ items }) {
  return (
    <nav className="bottom-nav" aria-label="Navegação principal">
      <ul className="bottom-nav__list">
        {items.map((item) => (
          <li key={item.id} className="bottom-nav__item">
            <a className="bottom-nav__link" href={`#${item.id}`}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
