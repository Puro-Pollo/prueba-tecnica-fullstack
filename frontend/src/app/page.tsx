'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
}

/**
 * Componente principal que muestra el listado de productos
 * Incluye funcionalidad de búsqueda y gestión de productos
 */
export default function Home() {
  // Estados para manejar los datos y la UI
  const [productos, setProductos] = useState<Producto[]>([]);
  const [productosFiltrados, setProductosFiltrados] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Efecto para cargar productos al montar el componente
  useEffect(() => {
    fetchProductos();
  }, []);

  /**
   * Función para obtener todos los productos del backend
   * Maneja estados de loading y error
   */
  const fetchProductos = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:3001/productos');
      
      if (!response.ok) {
        throw new Error('Error al cargar los productos');
      }
      
      const data = await response.json();
      setProductos(data);
      setProductosFiltrados(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Función para eliminar un producto
   * @param id - ID del producto a eliminar
   */
  const handleDelete = async (id: string) => {
    // Confirmación antes de eliminar
    if (!confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:3001/productos/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Error al eliminar el producto');
      }

      // Actualizar estado local después de eliminar
      const nuevosProductos = productos.filter(producto => producto.id !== id);
      setProductos(nuevosProductos);
      setProductosFiltrados(nuevosProductos.filter(producto => 
        producto.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        producto.descripcion.toLowerCase().includes(searchQuery.toLowerCase())
      ));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar');
    }
  };

  /**
   * Función para manejar la búsqueda en tiempo real
   * @param e - Evento del input de búsqueda
   */
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    // Si la búsqueda está vacía, mostrar todos los productos
    if (!query.trim()) {
      setProductosFiltrados(productos);
      return;
    }

    // Filtrar productos por nombre o descripción
    const filtered = productos.filter(producto =>
      producto.nombre.toLowerCase().includes(query.toLowerCase()) ||
      producto.descripcion.toLowerCase().includes(query.toLowerCase())
    );
    setProductosFiltrados(filtered);
  };

  /**
   * Función para limpiar la búsqueda y mostrar todos los productos
   */
  const clearSearch = () => {
    setSearchQuery('');
    setProductosFiltrados(productos);
  };

  // Estado de carga
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
          <div className="flex justify-center items-center min-h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
        {/* Manejo de errores */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 sm:px-4 sm:py-3 rounded mb-4 sm:mb-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <span className="text-sm sm:text-base">{error}</span>
              <button
                onClick={fetchProductos}
                className="bg-red-600 text-white px-3 py-1 sm:px-4 sm:py-2 rounded hover:bg-red-700 text-xs sm:text-sm w-full sm:w-auto"
              >
                Reintentar
              </button>
            </div>
          </div>
        )}

        {/* Barra de búsqueda - Funcionalidad Plus */}
        <div className="bg-white p-3 sm:p-4 rounded-lg shadow-md mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearch}
                placeholder="Buscar productos..."
                className="w-full shadow appearance-none border rounded py-2 px-3 text-sm sm:text-base text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-blue-500"
              />
              {/* Botón para limpiar búsqueda */}
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm"
                >
                  ✕
                </button>
              )}
            </div>
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded focus:outline-none focus:shadow-outline whitespace-nowrap text-sm sm:text-base"
              >
                Limpiar
              </button>
            )}
          </div>
          {/* Contador de resultados de búsqueda */}
          {searchQuery && (
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Mostrando {productosFiltrados.length} de {productos.length} productos
            </p>
          )}
        </div>

        {/* Tabla de productos con diseño responsivo */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          {productosFiltrados.length > 0 ? (
            <>
              {/* Vista de escritorio - tabla tradicional */}
              <div className="hidden md:block overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Nombre
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Descripción
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Precio
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {productosFiltrados.map((producto) => (
                      <tr key={producto.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-sm font-semibold text-gray-900">{producto.nombre}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-sm text-gray-600 max-w-xs line-clamp-2">
                            {producto.descripcion}
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-sm font-semibold text-green-600">
                            ${producto.precio.toFixed(2)}
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2 sm:space-x-3">
                            {/* Acción: Editar producto */}
                            <Link
                              href={`/productos/editar/${producto.id}`}
                              className="text-blue-600 hover:text-blue-900 font-medium transition-colors text-sm"
                            >
                              Editar
                            </Link>
                            {/* Acción: Eliminar producto */}
                            <button
                              onClick={() => handleDelete(producto.id)}
                              className="text-red-600 hover:text-red-900 font-medium transition-colors text-sm"
                            >
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Vista móvil - cards responsivas */}
              <div className="md:hidden">
                {productosFiltrados.map((producto) => (
                  <div key={producto.id} className="border-b border-gray-200 p-4 hover:bg-gray-50">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-sm">{producto.nombre}</h3>
                        <p className="text-gray-600 text-xs mt-1 line-clamp-2">
                          {producto.descripcion}
                        </p>
                      </div>
                      <div className="text-right ml-2">
                        <div className="font-semibold text-green-600 text-sm">
                          ${producto.precio.toFixed(2)}
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <div className="flex space-x-3">
                        <Link
                          href={`/productos/editar/${producto.id}`}
                          className="text-blue-600 hover:text-blue-900 font-medium text-xs"
                        >
                          Editar
                        </Link>
                        <button
                          onClick={() => handleDelete(producto.id)}
                          className="text-red-600 hover:text-red-900 font-medium text-xs"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            // Estados vacíos - sin productos o sin resultados de búsqueda
            <div className="text-center py-8 sm:py-12">
              <div className="max-w-md mx-auto px-4">
                {searchQuery ? (
                  <>
                    <div className="text-gray-400 text-4xl sm:text-6xl mb-3 sm:mb-4">🔍</div>
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                      No se encontraron productos
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base mb-4">
                      No hay productos que coincidan con "{searchQuery}"
                    </p>
                    <button
                      onClick={clearSearch}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base w-full sm:w-auto"
                    >
                      Ver todos los productos
                    </button>
                  </>
                ) : (
                  <>
                    <div className="text-gray-400 text-4xl sm:text-6xl mb-3 sm:mb-4">📦</div>
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                      No hay productos registrados
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base mb-4">
                      Comienza agregando tu primer producto al sistema
                    </p>
                    <Link
                      href="/productos/nuevo"
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-block text-sm sm:text-base w-full sm:w-auto text-center"
                    >
                      Agregar Primer Producto
                    </Link>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}