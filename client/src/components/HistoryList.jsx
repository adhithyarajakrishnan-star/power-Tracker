import { Clock3 } from "lucide-react";

function HistoryList({ history }) {
    return (
        <div className="panel history-panel">
            <div className="panel-heading compact">
                <div className="heading-icon"><Clock3 size={19} /></div>
                <div><h2>Recent calculations</h2><p>This session only</p></div>
            </div>

            {history.length === 0 ? (
                <p className="history-empty">No calculations yet. Your recent estimates will be listed here.</p>
            ) : (
                <div className="history-list">
                    {history.slice(0, 5).map((item, index) => (
                        <div className="history-item" key={`${item.month}-${index}`}>
                            <div className="history-month"><strong>{item.month}</strong><span>{item.consumerName} · {item.units} kWh</span></div>
                            <strong className="history-amount">₹{item.totalAmount.toFixed(2)}</strong>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default HistoryList;
