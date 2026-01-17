import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import useExpertAdvice from "../hooks/useExpertAdvice";
import { sendSMS } from "../api/expertApi";

export default function Result() {
  const { state } = useLocation();
  const { data, loading, error, fetchAdvice } = useExpertAdvice();

  const [phone, setPhone] = useState("");
  const [smsStatus, setSmsStatus] = useState("");

  useEffect(() => {
    fetchAdvice(state);
  }, []);

  const handleSendSMS = async () => {
    if (!phone.trim()) {
      alert("Please enter phone number");
      return;
    }

    const message = `
Weather Advisory:
${JSON.stringify(data.weather, null, 2)}

Seasonal Advisory:
${JSON.stringify(data.seasonal, null, 2)}

Market Prices:
${JSON.stringify(data.prices, null, 2)}
    `;

    try {
      await sendSMS(phone.trim(), message);
      setSmsStatus("Message sent successfully");
    } catch {
      setSmsStatus("Failed to send SMS");
    }
  };

  if (loading) return <p>Loading recommendations...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "30px" }}>
      <h2>Expert Advice</h2>

      <section>
        <h3>Weather Advisory</h3>
        <pre>{JSON.stringify(data.weather, null, 2)}</pre>
      </section>

      <section>
        <h3>Seasonal Advisory</h3>
        <pre>{JSON.stringify(data.seasonal, null, 2)}</pre>
      </section>

      <section>
        <h3>Market Prices</h3>
        <pre>{JSON.stringify(data.prices, null, 2)}</pre>
      </section>

      <hr />

      <h3>Send this advice to your phone</h3>

      <input
        type="text"
        placeholder="Enter phone number"
        value={phone}
        onChange={e => setPhone(e.target.value)}
        style={{ padding: "10px", width: "100%", marginBottom: "10px" }}
      />

      <button
        onClick={handleSendSMS}
        style={{
          padding: "12px",
          width: "100%",
          backgroundColor: "#2e5e2e",
          color: "white",
          border: "none",
          borderRadius: "6px",
        }}
      >
        Send SMS
      </button>

      {smsStatus && <p>{smsStatus}</p>}
    </div>
  );
}
