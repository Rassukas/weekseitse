// routes/rke143.js
const express = require('express');
const router = express.Router();

// loe vastuse andmed failist
const nodejsData = require('../data/nodejs.json');

// abifn: võta nimi/kood kas body'st (POST) või query'st (GET)
function getCreds(req) {
  const nimi = (req.body?.nimi ?? req.query?.nimi ?? '').toString().trim().toLowerCase();
  const kood = (req.body?.kood ?? req.query?.kood ?? '').toString().trim();
  return { nimi, kood };
}

// ühine handler mõlemale meetodile
function handleRequest(req, res) {
  console.log('BODY:', req.body); // abiks debug’imisel
  const { nimi, kood } = getCreds(req);

  if (nimi === 'rke' && kood === '143') {
    return res.status(200).json({ rke143Data: nodejsData });
  }
  return res.status(200).json({ message: 'invalid credentials' });
}

// GET /rke143?nimi=rke&kood=143  (brauseri aadressirida)
router.get('/', handleRequest);

// POST /rke143   (Body: { "nimi":"rke", "kood":"143" })
router.post('/', handleRequest);

module.exports = router;
