import DashboardLayout from "./components/DashBoardLayout";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import useTickets from "./hooks/useTickets";
import  "./style/main.css";  
export default function App() {
  const { tickets, addTicket, retryLast, isLoading, validationError, networkError } = useTickets();

  return (
    <DashboardLayout>
      <TicketForm
        addTicket={addTicket}
        isLoading={isLoading}
        validationError={validationError}
        networkError={networkError}
      />
      <TicketList tickets={tickets} retryLast={retryLast} />
    </DashboardLayout>
  );
}
