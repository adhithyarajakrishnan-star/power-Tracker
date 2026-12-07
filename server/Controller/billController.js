import { calculateBill } from "../model/bill.js";

export function calculateMonthlyBill(req, res) {
    const { consumerName, month, units, ratePerUnit, fixedCharge } = req.body;

    // Check that the required values are present and valid.
    if (!consumerName || !month || units === undefined ||
        ratePerUnit === undefined || fixedCharge === undefined) {
        return res.status(400).json({ message: "Please fill in all fields." });
    }

    const values = [Number(units), Number(ratePerUnit), Number(fixedCharge)];

    if (values.some((value) => !Number.isFinite(value) || value < 0)) {
        return res.status(400).json({ message: "Enter valid non-negative numbers." });
    }

    const bill = calculateBill(values[0], values[1], values[2]);

    res.status(200).json({
        consumerName,
        month,
        units: values[0],
        ratePerUnit: values[1],
        ...bill
    });
}
