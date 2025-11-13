// src/components/Checkout.jsx
import { useState } from "react";
import { createPaymentIntent, createSource } from "../lib/paymongo";

export default function Checkout({ total, cart }) {
    const [loading, setLoading] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState("card");

    const handleCheckout = async () => {
        setLoading(true);
        try {
            const amount = total * 100; // PayMongo uses centavos

            let paymentData;

            if (paymentMethod === "card") {
                // For card, use Payment Intent + attach
                const intent = await createPaymentIntent(amount, cart);
                const confirmUrl = intent.attributes.next_action.redirect.url;
                window.location.href = confirmUrl;
            } else {
                // For GCash/Maya, use Source
                const source = await createSource(amount, paymentMethod);
                window.location.href = source.attributes.redirect.checkout_url;
            }
        } catch (err) {
            alert("Payment failed: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mt-6 bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold mb-3">Checkout</h3>

            <div className="space-y-3">
                <label className="flex items-center gap-2">
                    <input
                        type="radio"
                        name="method"
                        value="card"
                        checked={paymentMethod === "card"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>Visa / Mastercard</span>
                </label>

                <label className="flex items-center gap-2">
                    <input
                        type="radio"
                        name="method"
                        value="gcash"
                        checked={paymentMethod === "gcash"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>GCash</span>
                </label>

                <label className="flex items-center gap-2">
                    <input
                        type="radio"
                        name="method"
                        value="maya"
                        checked={paymentMethod === "maya"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>Maya</span>
                </label>
            </div>

            <button
                onClick={handleCheckout}
                disabled={loading}
                className="mt-4 w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 disabled:opacity-50"
            >
                {loading ? "Processing..." : `Pay ₱${total}`}
            </button>
        </div>
    );
}