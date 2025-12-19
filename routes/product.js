const express = require("express");
const {
  createProduct,
  getProducts,
  getProduct,
  deleteProduct,
  editProduct,
} = require("../controllers/product");
const upload = require("../middleware/upload");
const router = express.Router();

router.post("/", upload.single("productImage"), createProduct);
router.get("/", getProducts);
router.get("/:id", getProduct);
router.delete("/:id", deleteProduct);
router.patch("/:id", upload.single("productImage"), editProduct);

module.exports = router;
