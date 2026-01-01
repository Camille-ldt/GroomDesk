import ClientCard from "./ClientCard";

function ClientList({ clients, onDelete }) {
    return (
        <div className="card-container">
            <h2>Clients</h2>
            {clients.map((client) => (
                <ClientCard
                    key={client.id}
                    client={client}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}

export default ClientList;
