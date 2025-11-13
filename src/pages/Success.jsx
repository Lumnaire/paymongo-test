// src/pages/Success.jsx
export default function Success() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-green-600">Payment Successful!</h1>
                <p>Thank you for your purchase.</p>
                <a href="/" className="text-blue-600 underline">Back to Shop</a>
            </div>
        </div>
    );
}