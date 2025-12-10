import express from "express";
import {
  getAllCustomers,
  addCustomer,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
} from "../controllers/customersController.js";

const router = express.Router();

router.get("/", getAllCustomers);

// ⬇⬇ TAMBAHKAN INI
router.get("/add", (req, res) => {
  res.render("addCustomer");
});
// ⬆⬆ TAMBAHKAN INI

router.post("/", addCustomer);
router.get("/edit/:id", getCustomerById);
router.post("/update/:id", updateCustomer);
router.get("/delete/:id", deleteCustomer);

export default router;
