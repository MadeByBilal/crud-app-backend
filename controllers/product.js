const productModel = require("../models/Product");
const path = require("path");

const createProduct = async (req, res) => {
  try {
    // Get image path if file was uploaded
    const productImage = req.file
      ? `/uploads/${req.file.filename}`
      : req.body.productImage || "";

    const product = new productModel({
      title: req.body.title,
      desc: req.body.desc,
      price: req.body.price,
      rating: req.body.rating,
      review: req.body.review,
      productImage: productImage,
    });
    await product.save();
    res.status(201).json({ message: "Product created successfully", product });
  } catch (error) {
    console.error("Error creating product:", error);
    res
      .status(500)
      .json({ message: "Failed to create product", error: error.message });
  }
};
const getProducts = async (req, res) => {
  const products = await productModel.find({});
  res.status(200).json(products);
};
const getProduct = async (req, res) => {
  const id = req.params.id;
  const product = await productModel.findById(id);
  res.status(200).send(product);
};

const deleteProduct = async (req, res) => {
  const id = req.params.id;
  const product = await productModel.findByIdAndDelete(id);
  res.status(200).send(`Product with id ${id} has been deleted successfully`);
};
const editProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const body = { ...req.body };

    //if new updated image was added
    if (req.file) {
      body.productImage = `/uploads/${req.file.filename}`;
    }

    const product = await productModel.findByIdAndUpdate(id, body, {
      new: true,
    });
    res.status(200).json(product);
  } catch (error) {
    console.error("Error updating product:", error);
    res
      .status(500)
      .json({ message: "Failed to update product", error: error.message });
  }
};
//export all these functions at same place for to use in other files.
module.exports = {
  createProduct,
  getProducts,
  getProduct,
  deleteProduct,
  editProduct,
};
