import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center bg-cafe-100 px-6">
      <div className="max-w-2xl text-center">
        <h1 className="mb-4 font-serif text-4xl font-bold tracking-tight text-cafe-800 sm:text-5xl">
          Thesaurus Café
        </h1>
        <p className="mb-8 text-lg text-cafe-700">
          Tu espacio para estudiar, trabajar o disfrutar. Pide desde tu mesa con
          nuestro sistema digital.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            to="/menu"
            className="rounded-xl bg-cafe-600 px-8 py-4 font-medium text-white transition-colors hover:bg-cafe-700"
          >
            Ver menú
          </Link>
          <Link
            to="/checkout"
            className="rounded-xl border-2 border-cafe-500 bg-cafe-200 px-8 py-4 font-medium text-cafe-800 transition-colors hover:bg-cafe-300"
          >
            Ir al carrito
          </Link>
        </div>
      </div>
    </main>
  );
}
