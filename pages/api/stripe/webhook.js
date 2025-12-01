import Stripe from "stripe";

export const config = {
  api: { bodyParser: false }
};

export default async function handler(req, res) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const sig = req.headers["stripe-signature"];

  let event;

  try {
    const rawBody = await new Promise(resolve => {
      let data = "";
      req.on("data", chunk => data += chunk);
      req.on("end", () => resolve(data));
    });

    event = stripe.webhooks.constructEvent(
      rawBody,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (e):
    return res.status(400).send(`Webhook error: ${e.message}`);

  // Aquí procesar eventos: customer.subscription.created etc.
  res.json({ received: true });
}
