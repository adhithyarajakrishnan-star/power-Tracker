import express from "express";
import { calculateMonthlyBill } from "../Controller/billController.js";

const router = express.Router();

router.post("/calculate", calculateMonthlyBill);

export default router;
