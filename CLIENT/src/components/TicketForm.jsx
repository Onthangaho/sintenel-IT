import { useState } from "react";

export default function TicketForm({ addTicket, isLoading, validationError, networkError }) {
  const [priority, setPriority] = useState("Normal");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addTicket({ description, priority });
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="ticket-form">
      <div>
        
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="Low">Low</option>
          <option value="Normal">Normal</option>
          <option value="High">High</option>
        </select>
      </div>

      <div>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter ticket description (min 20 chars)"
        />
        {validationError && <p className="error">{validationError}</p>}
      </div>

      <button type="submit" disabled={isLoading}>
        {isLoading ? "Saving..." : "Add Ticket"}
      </button>
      {networkError && <p style={{ color: "orange" }} className="error">{networkError}</p>}
    </form>
  );
}

