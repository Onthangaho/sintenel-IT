import { useState } from "react";
import apiClient from "../api/apiClient";

export default function useTickets() {
  const [tickets, setTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [validationError, setValidationError] = useState(null);
  const [networkError, setNetworkError] = useState(null);

  const addTicket = async (newTicket) => {
    setValidationError(null);
    setNetworkError(null);

    if (!newTicket.description || newTicket.description.length < 20) {
      setValidationError("Description must be at least 20 characters.");
      return;
    }

    setIsLoading(true);

    try {
      const saved = await apiClient.post("/tickets", newTicket);
      setTickets((prev) => [...prev, saved]);
    } catch (err) {
      setNetworkError(err.message || "Unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const retryLast = (lastTicket) => {
    if (lastTicket) {
      addTicket(lastTicket);
    }
  };

  return {
    tickets,
    addTicket,
    retryLast,
    isLoading,
    validationError,
    networkError,
  };
}
