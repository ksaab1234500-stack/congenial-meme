const express = require("express");
const Stripe = require("stripe");
const cors = require("cors");

require("dotenv").config();

const app = express();
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

app.use(cors());
app.use(express.json());

app.post("/create-checkout-session", async (req, res) => {
  const items = req.body.cart;

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: items.map(item => ({
      price_data: {
        currency: "usd",
        product_data: { name: item.name },
        unit_amount: item.price * 100,
      },
      quantity: 1,
    })),
    mode: "payment",
    success_url: "http://localhost:5500/frontend/success.html",
    cancel_url: "http://localhost:5500/frontend/cart.html",
  });

  res.json({ url: session.url });
});

app.listen(3000, () => console.log("Server running on port 3000"));
