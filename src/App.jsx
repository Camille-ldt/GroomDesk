import { useEffect, useState } from "react";
import ClientForm from "./components/ClientForm";
import ClientList from "./components/ClientList";

function App() {
  const [clients, setClients] = useState([]);

useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("clients"));
    if (saved && saved.length > 0) {
      setClients(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("clients", JSON.stringify(clients));
  }, [clients]);

  const addClient = (client) => {
    setClients((prev) => [...prev, client]);
  };

return (
  <div>
    <h1>Fichier client - C'ouaf Moustache</h1>
    <ClientForm onAddClient={addClient} />
    <ClientList clients={clients} />
  </div>
);
}

export default App;