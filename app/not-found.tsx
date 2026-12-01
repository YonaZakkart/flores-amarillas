import Link from "next/link";
import Icon from "./components/Icon";

export default function NotFound() {
  return (
    <main className="not-found">
      <span className="not-found-mark" aria-hidden="true">
        <Icon name="flower" size={38} strokeWidth={1.5} />
      </span>
      <h1>Esta flor no existe</h1>
      <p>
        La página que buscas se marchitó o nunca estuvo en este jardín. Vuelve
        al claro para plantar otra.
      </p>
      <Link href="/">
        <Icon name="seedling" size={16} />
        Volver al jardín
      </Link>
    </main>
  );
}
