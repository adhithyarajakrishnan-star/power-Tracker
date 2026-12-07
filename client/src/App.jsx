import { useState } from "react";
import { Zap, Activity, Calculator, IndianRupee } from "lucide-react";
import BillForm from "./components/BillForm.jsx";
import ResultCard from "./components/ResultCard.jsx";
import HistoryList from "./components/HistoryList.jsx";

function App() {
    const [latestBill, setLatestBill] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleCalculate(formData) {
        setLoading(true);
        setError("");

        try {
            const response = await fetch("http://localhost:5000/api/bills/calculate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to calculate the bill.");
            }

            setLatestBill(data);
            setHistory((oldHistory) => [data, ...oldHistory]);
        } catch (err) {
            setError("Could not connect to the server. Check that the backend is running on port 5000.");
        } finally {
            setLoading(false);
        }
    }

    const totalUnits = history.reduce((sum, item) => sum + item.units, 0);

    return (
        <div className="app-shell">
            <header className="topbar">
                <a className="brand" href="/">
                    <span className="brand-icon"><Zap size={22} fill="currentColor" /></span>
                    <span>Power<span className="brand-light">Track</span></span>
                </a>
                <span className="status"><span className="status-dot"></span> Usage dashboard</span>
            </header>

            <main className="main-content">
                <section className="hero">
                    <div>
                        <p className="eyebrow">SMART ENERGY OVERVIEW</p>
                        <h1>Understand your power.<br /><span>Control your usage.</span></h1>
                        <p className="hero-copy">Track monthly electricity consumption and estimate your bill in a few simple steps.</p>
                    </div>
                    <div className="hero-art"><Zap size={74} strokeWidth={1.3} /></div>
                </section>

                <section className="stats-grid">
                    <div className="stat-card">
                        <span className="stat-icon purple"><Activity size={19} /></span>
                        <div><p>Calculations made</p><strong>{history.length}</strong></div>
                    </div>
                    <div className="stat-card">
                        <span className="stat-icon blue"><Zap size={19} /></span>
                        <div><p>Total units entered</p><strong>{totalUnits.toLocaleString("en-IN")} <small>kWh</small></strong></div>
                    </div>
                    <div className="stat-card">
                        <span className="stat-icon green"><IndianRupee size={19} /></span>
                        <div><p>Latest estimate</p><strong>{latestBill ? `₹${latestBill.totalAmount.toLocaleString("en-IN")}` : "—"}</strong></div>
                    </div>
                </section>

                <section className="content-grid">
                    <div className="panel form-panel">
                        <div className="panel-heading">
                            <div className="heading-icon"><Calculator size={19} /></div>
                            <div><h2>Calculate your bill</h2><p>Enter your monthly electricity details</p></div>
                        </div>
                        <BillForm onCalculate={handleCalculate} loading={loading} />
                        {error && <p className="error-message">{error}</p>}
                    </div>

                    <div className="right-column">
                        <ResultCard bill={latestBill} />
                        <HistoryList history={history} />
                    </div>
                </section>

                <footer>PowerTrack <span>·</span> Simple electricity usage estimation</footer>
            </main>
        </div>
    );
}

export default App;
