export default function TicketList({ tickets, retryLast }) {
  return (
    <div>
      <h2>Tickets</h2>
      <ul>
        {tickets.map((ticket) => (
          <li
            key={ticket.id}
            style={{
              border: ticket.priority === "High" ? "2px solid red" : "1px solid gray",
              margin: "5px",
              padding: "5px",
            }}
          >
            {ticket.description} ({ticket.priority})
          </li>
        ))}
      </ul>

      {tickets.length === 0 && <p>No tickets yet.</p>}

      {/* Optional retry button if you want to re-submit the last ticket */}
      {retryLast && tickets.length > 0 && (
        <button onClick={() => retryLast(tickets[tickets.length - 1])}>
          Retry Last Ticket
        </button>
      )}
    </div>
  );
}
