import { ReceiptText } from "lucide-react";

function ResultCard({ bill }) {
    return (
        <div className="panel result-panel">
            <div className="panel-heading compact">
                <div className="heading-icon"><ReceiptText size={19} /></div>
                <div><h2>Bill estimate</h2><p>Your latest calculation</p></div>
            </div>

            {bill ? (
                <>
                    <div className="bill-person">
                        <div><strong>{bill.consumerName}</strong><span>{bill.month}</span></div>
                        <span className="estimate-tag">ESTIMATE</span>
                    </div>
                    <div className="bill-breakdown">
                        <div><span>Units consumed</span><strong>{bill.units} kWh</strong></div>
                        <div><span>Energy charge</span><strong>₹{bill.energyCharge.toFixed(2)}</strong></div>
                        <div><span>Fixed charge</span><strong>₹{bill.fixedCharge.toFixed(2)}</strong></div>
                    </div>
                    <div className="total-row"><span>Estimated total</span><strong>₹{bill.totalAmount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</strong></div>
                </>
            ) : (
                <div className="empty-result">
                    <div className="empty-icon"><ReceiptText size={25} /></div>
                    <strong>Your estimate will appear here</strong>
                    <p>Fill in the details and calculate your monthly bill.</p>
                </div>
            )}
        </div>
    );
}

export default ResultCard;
