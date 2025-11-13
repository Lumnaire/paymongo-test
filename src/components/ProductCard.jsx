export default function ProductCard({ product, onAddToCart }) {
    return (
        <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
            <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded" />
            <h3 className="mt-3 font-semibold">{product.name}</h3>
            <p className="text-lg font-bold text-green-600">₱{product.price}</p>
            <button
                onClick={() => onAddToCart(product)}
                className="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
                Add to Cart
            </button>
        </div>
    );
}