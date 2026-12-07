// Savoiré AI v2.1 — coupon system removed.
// /api/setup-coupons and /api/redeem-coupon are routed here by vercel.json.
module.exports = function handler(req, res) {
  res.status(410).json({ error: 'REMOVED', message: 'Coupons are no longer part of Savoiré AI.' });
};
