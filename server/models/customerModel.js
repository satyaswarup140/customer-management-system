const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./server/database/database.db");

// Create customer table if it doesn't exist
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      phone TEXT
    )
  `);
});

const Customer = {
  getAll: (callback) => {
    db.all("SELECT * FROM customers", [], callback);
  },

  getById: (id, callback) => {
    db.get("SELECT * FROM customers WHERE id = ?", [id], callback);
  },

  create: (data, callback) => {
    const { name, email, phone } = data;
    db.run(
      "INSERT INTO customers (name, email, phone) VALUES (?, ?, ?)",
      [name, email, phone],
      function (err) {
        callback(err, { id: this.lastID, ...data });
      }
    );
  },

  update: (id, data, callback) => {
    const { name, email, phone } = data;
    db.run(
      "UPDATE customers SET name = ?, email = ?, phone = ? WHERE id = ?",
      [name, email, phone, id],
      function (err) {
        callback(err, { id, ...data });
      }
    );
  },

  delete: (id, callback) => {
    db.run("DELETE FROM customers WHERE id = ?", [id], function (err) {
      callback(err, { deletedId: id });
    });
  },
};

module.exports = Customer;
