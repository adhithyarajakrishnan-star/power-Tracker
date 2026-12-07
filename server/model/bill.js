// This function contains the basic bill calculation.
export function calculateBill(units, ratePerUnit, fixedCharge) {
    const energyCharge = units * ratePerUnit;
    const totalAmount = energyCharge + fixedCharge;

    return {
        energyCharge: Number(energyCharge.toFixed(2)),
        fixedCharge: Number(fixedCharge.toFixed(2)),
        totalAmount: Number(totalAmount.toFixed(2))
    };
}
