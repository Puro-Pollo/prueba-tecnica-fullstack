import ProductoForm from '../../../components/ProductoForm';

export default function NuevoProductoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <ProductoForm modoEdicion={false} />
      </div>
    </div>
  );
}