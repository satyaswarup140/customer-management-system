const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./server/database/database.db");

// Create address table if it doesn't exist
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS addresses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customerId INTEGER,
      street TEXT NOT NULL,
      city TEXT NOT NULL,
      state TEXT,
      zip TEXT,
      FOREIGN KEY (customerId) REFERENCES customers(id) ON DELETE CASCADE
    )
  `);
});

const Address = {
  getByCustomerId: (customerId, callback) => {
    db.all("SELECT * FROM addresses WHERE customerId = ?", [customerId], callback);
  },

  create: (data, callback) => {
    const { customerId, street, city, state, zip } = data;
    db.run(
      "INSERT INTO addresses (customerId, street, city, state, zip) VALUES (?, ?, ?, ?, ?)",
      [customerId, street, city, state, zip],
      function (err) {
        callback(err, { id: this.lastID, ...data });
      }
    );
  },

  update: (id, data, callback) => {
    const { street, city, state, zip } = data;
    db.run(
      "UPDATE addresses SET street = ?, city = ?, state = ?, zip = ? WHERE id = ?",
      [street, city, state, zip, id],
      function (err) {
        callback(err, { id, ...data });
      }
    );
  },

  delete: (id, callback) => {
    db.run("DELETE FROM addresses WHERE id = ?", [id], function (err) {
      callback(err, { deletedId: id });
    });
  },
};

module.exports = Address;
