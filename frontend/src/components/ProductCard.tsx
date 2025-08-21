import { Product } from "../types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border rounded-lg shadow-sm p-4 flex flex-col">
      {product.image ? (
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-40 object-cover rounded mb-2"
        />
      ) : (
        <div className="w-full h-40 bg-gray-200 flex items-center justify-center rounded mb-2">
          <span className="text-gray-500">Sin imagen</span>
        </div>
      )}
      <h3 className="font-bold text-lg">{product.name}</h3>
      {product.description && (
        <p className="text-gray-600 text-sm">{product.description}</p>
      )}
      <span className="mt-auto font-semibold text-red-600">
        ${product.price.toLocaleString("es-CL")}
      </span>
    </div>
  );
}
