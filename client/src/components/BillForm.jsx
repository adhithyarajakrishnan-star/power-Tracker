import { useState } from "react";
import { ArrowRight } from "lucide-react";

function BillForm({ onCalculate, loading }) {
    const [formData, setFormData] = useState({
        consumerName: "",
        month: "",
        units: "",
        ratePerUnit: "5",
        fixedCharge: "50"
    });

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData({ ...formData, [name]: value });
    }

    function handleSubmit(event) {
        event.preventDefault();
        onCalculate({
            ...formData,
            units: Number(formData.units),
            ratePerUnit: Number(formData.ratePerUnit),
            fixedCharge: Number(formData.fixedCharge)
        });
    }

    return (
        <form onSubmit={handleSubmit} className="bill-form">
            <label>
                Consumer name
                <input name="consumerName" value={formData.consumerName} onChange={handleChange} placeholder="e.g. Adhithya" required />
            </label>
            <label>
                Billing month
                <input name="month" type="month" value={formData.month} onChange={handleChange} required />
            </label>
            <label>
                Units consumed <span className="field-hint">(kWh)</span>
                <input name="units" type="number" min="0" step="0.01" value={formData.units} onChange={handleChange} placeholder="e.g. 180" required />
            </label>
            <div className="two-fields">
                <label>
                    Rate per unit (₹)
                    <input name="ratePerUnit" type="number" min="0" step="0.01" value={formData.ratePerUnit} onChange={handleChange} required />
                </label>
                <label>
                    Fixed charge (₹)
                    <input name="fixedCharge" type="number" min="0" step="0.01" value={formData.fixedCharge} onChange={handleChange} required />
                </label>
            </div>
            <p className="form-note">You can change the sample rate and fixed charge to match your example.</p>
            <button type="submit" disabled={loading}>
                {loading ? "Calculating..." : "Calculate bill"} <ArrowRight size={17} />
            </button>
        </form>
    );
}

export default BillForm;
