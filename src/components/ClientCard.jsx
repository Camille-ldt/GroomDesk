function ClientCard({ client, onDelete }) {
    const { owner, animal } = client;

    return (
        <div className="card">
            <h3>{animal.name}</h3>

            {animal.photo && (
                <img
                    src={animal.photo}
                    alt={animal.name}
                    className="animal-photo"
                />
            )}

            <p><strong>Propriétaire :</strong> {owner.name}</p>
            <p><strong>Téléphone :</strong> {owner.phone}</p>
            <p><strong>Adresse :</strong> {owner.adress}</p>

            <p><strong>Race :</strong> {animal.race}</p>
            <p><strong>Coupe :</strong> {animal.cut}</p>
            <p><strong>Comportement :</strong> {animal.behavior}</p>
            <p><strong>Dernier RDV :</strong> {animal.lastVisit}</p>

            <button onClick={() => onDelete(client.id)}>Supprimer</button>
        </div>
    );
}

export default ClientCard;
