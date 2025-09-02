const express = require("express");
const { getAddresses, createAddress } = require("../controllers/addressController");

const router = express.Router({ mergeParams: true });

router.get("/", getAddresses);
router.post("/", createAddress);

module.exports = router;
