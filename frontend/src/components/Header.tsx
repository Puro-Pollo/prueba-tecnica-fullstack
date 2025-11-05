import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
          <Link href="/" className="text-lg sm:text-xl font-bold text-gray-900 hover:text-blue-600">
            Gestión de Productos
          </Link>
          <nav className="flex space-x-2 sm:space-x-4 w-full sm:w-auto justify-between sm:justify-normal">
            <Link
              href="/"
              className="text-gray-700 hover:text-blue-600 px-2 py-1 sm:px-3 sm:py-2 rounded-md text-xs sm:text-sm font-medium"
            >
              Inicio
            </Link>
            <Link
              href="/productos/nuevo"
              className="bg-blue-600 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-md text-xs sm:text-sm font-medium hover:bg-blue-700 whitespace-nowrap"
            >
              Nuevo Producto
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}