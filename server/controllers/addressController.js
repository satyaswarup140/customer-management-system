const db = require("../database/setupDb");

exports.getAddresses = (req, res) => {
  const { customerId } = req.params;
  db.all("SELECT * FROM addresses WHERE customer_id = ?", [customerId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

exports.createAddress = (req, res) => {
  const { customerId } = req.params;
  const { street, city } = req.body;
  db.run(
    "INSERT INTO addresses (street, city, customer_id) VALUES (?, ?, ?)",
    [street, city, customerId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, street, city, customer_id: customerId });
    }
  );
};
