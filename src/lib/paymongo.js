// src/lib/paymongo.js
const SECRET_KEY = import.meta.env.VITE_PAYMONGO_SECRET_KEY;

const authHeader = {
    Authorization: `Basic ${btoa(SECRET_KEY + ":")}`,
    "Content-Type": "application/json",
};

export async function createPaymentIntent(amount, cart) {
    const response = await fetch("https://api.paymongo.com/v1/payment_intents", {
        method: "POST",
        headers: authHeader,
        body: JSON.stringify({
            data: {
                attributes: {
                    amount,
                    payment_method_allowed: ["card"],
                    currency: "PHP",
                    description: "Order from My Shop",
                    statement_descriptor: "MYSHOP",
                    metadata: {
                        items: JSON.stringify(cart),
                    },
                },
            },
        }),
    });

    const data = await response.json();
    if (data.errors) throw new Error(data.errors[0].detail);
    return data.data;
}

export async function createSource(amount, type) {
    const response = await fetch("https://api.paymongo.com/v1/sources", {
        method: "POST",
        headers: authHeader,
        body: JSON.stringify({
            data: {
                attributes: {
                    amount,
                    redirect: {
                        success: `${window.location.origin}/success`,
                        failed: `${window.location.origin}/failed`,
                    },
                    type: type === "gcash" ? "gcash" : "maya",
                    currency: "PHP",
                },
            },
        }),
    });

    const data = await response.json();
    if (data.errors) throw new Error(data.errors[0].detail);
    return data.data;
}