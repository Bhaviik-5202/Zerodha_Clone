import React, { useState, useEffect } from "react";

import Hero from "./Hero";
import CreateTicket from "./CreateTicket";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3001";

function SupportPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showTracker, setShowTracker] = useState(false);
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/support/tickets`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) {
          const mapped = data.map((t) => ({
            ...t,
            id: t.ticketId || t._id,
            createdAt: t.createdAt
              ? new Date(t.createdAt).toLocaleDateString("en-IN")
              : "",
          }));
          setTickets((prev) => (prev.length > 0 ? prev : mapped));
        }
      })
      .catch(() => {
        // leave empty if backend is offline
      });
  }, []);

  const handleCreateTicket = async (ticket) => {
    try {
      const response = await fetch(`${API_BASE_URL}/support/tickets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ticket),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to create ticket");
      }
      const saved = data.ticket;
      const entry = {
        ...saved,
        id: saved.ticketId || saved._id,
        createdAt: saved.createdAt
          ? new Date(saved.createdAt).toLocaleDateString("en-IN")
          : new Date().toLocaleDateString("en-IN"),
      };
      setTickets((prev) => [entry, ...prev]);
      setShowTracker(true);
    } catch (err) {
      console.error("Failed to create support ticket:", err);
    }
  };

  return (
    <>
      <Hero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        ticketCount={tickets.length}
        onToggleTracker={() => setShowTracker((prev) => !prev)}
      />
      <CreateTicket
        searchQuery={searchQuery}
        tickets={tickets}
        showTracker={showTracker}
        onCloseTracker={() => setShowTracker(false)}
        onCreateTicket={handleCreateTicket}
      />
    </>
  );
}

export default SupportPage;
