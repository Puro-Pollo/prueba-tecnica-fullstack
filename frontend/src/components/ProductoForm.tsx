'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Producto {
  id?: number;
  nombre: string;
  descripcion: string;
  precio: number;
}

interface ProductoFormProps {
  productoId?: string;
  modoEdicion?: boolean;
}

/**
 * COMPONENTE: FORMULARIO DE PRODUCTO
 * Formulario reutilizable para crear y editar productos
 * Maneja estados de carga, errores y redirección
 */
export default function ProductoForm({ productoId, modoEdicion = false }: ProductoFormProps) {
  const router = useRouter();
  
  // ESTADOS DEL COMPONENTE
  const [formData, setFormData] = useState<Producto>({
    nombre: '',
    descripcion: '',
    precio: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // EFECTO: Cargar datos del producto en modo edición
  useEffect(() => {
    if (modoEdicion && productoId) {
      fetchProducto();
    }
  }, [modoEdicion, productoId]);

  /**
   * FUNCIÓN: CARGAR PRODUCTO PARA EDICIÓN
   * Obtiene los datos del producto desde la API
   */
  const fetchProducto = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:3001/productos/${productoId}`);
      
      // Validar respuesta HTTP
      if (!response.ok) {
        throw new Error('Error al cargar el producto');
      }
      
      const producto = await response.json();
      setFormData(producto);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar el producto');
    } finally {
      setLoading(false);
    }
  };

  /**
   * MANEJADOR: ENVÍO DEL FORMULARIO
   * Envía datos a la API para crear o actualizar producto
   * SOLUCIÓN: Remueve el ID antes de enviar al backend
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Configurar URL y método según modo (crear/editar)
      const url = modoEdicion 
        ? `http://localhost:3001/productos/${productoId}`
        : 'http://localhost:3001/productos';
      
      const method = modoEdicion ? 'PATCH' : 'POST';
      
      // SOLUCIÓN DEFINITIVA: Crear objeto SIN el id para evitar error de validación
      const datosParaEnviar = {
        nombre: formData.nombre,
        descripcion: formData.descripcion,
        precio: formData.precio
      };
      
      console.log('📤 Enviando datos al backend:', datosParaEnviar);
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(datosParaEnviar),
      });

      // Validar respuesta del servidor
      if (!response.ok) {
        const errorData = await response.json();
        console.error('❌ Error del backend:', errorData);
        throw new Error(errorData.message || `Error al ${modoEdicion ? 'actualizar' : 'crear'} el producto`);
      }

      console.log('✅ Producto guardado exitosamente');
      // Redirigir al listado después de guardar exitosamente
      router.push('/');
    } catch (err) {
      console.error('💥 Error completo:', err);
      setError(err instanceof Error ? err.message : `Error al ${modoEdicion ? 'actualizar' : 'crear'} el producto`);
    } finally {
      setLoading(false);
    }
  };

  /**
   * MANEJADOR: CAMBIOS EN LOS CAMPOS
   * Actualiza el estado del formulario cuando los campos cambian
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'precio' ? parseFloat(value) || 0 : value,
    }));
  };

  // ESTADO DE CARGA: Mostrar spinner mientras carga datos
  if (loading && modoEdicion) {
    return (
      <div className="flex justify-center items-center min-h-48">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // RENDER DEL FORMULARIO
  return (
    <div className="max-w-2xl mx-auto px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        {modoEdicion ? 'Editar Producto' : 'Nuevo Producto'}
      </h1>

      {/* ALERTA DE ERRORES */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* FORMULARIO PRINCIPAL */}
      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg px-8 pt-6 pb-8 mb-4">
        
        {/* CAMPO: NOMBRE DEL PRODUCTO */}
        <div className="mb-4">
          <label htmlFor="nombre" className="block text-gray-700 text-sm font-bold mb-2">
            Nombre del Producto *
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Ingresa el nombre del producto"
          />
        </div>

        {/* CAMPO: DESCRIPCIÓN */}
        <div className="mb-4">
          <label htmlFor="descripcion" className="block text-gray-700 text-sm font-bold mb-2">
            Descripción *
          </label>
          <textarea
            id="descripcion"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            rows={3}
            required
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Describe el producto"
          />
        </div>

        {/* CAMPO: PRECIO */}
        <div className="mb-6">
          <label htmlFor="precio" className="block text-gray-700 text-sm font-bold mb-2">
            Precio *
          </label>
          <input
            type="number"
            id="precio"
            name="precio"
            value={formData.precio}
            onChange={handleChange}
            min="0"
            step="0.01"
            required
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="0.00"
          />
        </div>

        {/* BOTONES DE ACCIÓN */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
          >
            {loading ? 'Guardando...' : (modoEdicion ? 'Actualizar Producto' : 'Crear Producto')}
          </button>
        </div>
      </form>
    </div>
  );
}