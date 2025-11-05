import ProductoForm from '../../../../components/ProductoForm';

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditarProductoPage({ params }: Props) {
  const { id } = await params;
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <ProductoForm 
          productoId={id}
          modoEdicion={true} 
        />
      </div>
    </div>
  );
}