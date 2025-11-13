// src/components/Cart.jsx
export default function Cart({ cart, updateQty, total }) {
    return (
        <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-3">Cart</h2>
            {cart.length === 0 ? (
                <p className="text-gray-500">Cart is empty</p>
            ) : (
                <>
                    {cart.map((item) => (
                        <div key={item.id} className="flex justify-between items-center py-2 border-b">
                            <div>
                                <p className="font-medium">{item.name}</p>
                                <p className="text-sm text-gray-600">₱{item.price} × {item.qty}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => updateQty(item.id, item.qty - 1)}
                                    className="w-6 h-6 bg-gray-200 rounded"
                                >
                                    -
                                </button>
                                <span>{item.qty}</span>
                                <button
                                    onClick={() => updateQty(item.id, item.qty + 1)}
                                    className="w-6 h-6 bg-gray-200 rounded"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    ))}
                    <div className="mt-4 pt-4 border-t">
                        <p className="text-lg font-bold">Total: ₱{total}</p>
                    </div>
                </>
            )}
        </div>
    );
}