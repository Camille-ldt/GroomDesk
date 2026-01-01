import { useState } from "react";

function ClientForm({ onAddClient }) {
    // Owner
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [adress, setAdress] = useState("");

    // Animal
    const [animalName, setAnimalName] = useState("");
    const [race, setRace] = useState("");
    const [cut, setCut] = useState("");
    const [behavior, setBehavior] = useState("");
    const [lastVisit, setLastVisit] = useState("");
    const [photo, setPhoto] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        let photoBase64 = "";
        if (photo) {
            const reader = new FileReader();
            photoBase64 = await new Promise((resolve) => {
                reader.onload = () => resolve(reader.result);
                reader.readAsDataURL(photo);
            });
        }

        onAddClient({
            id: Date.now(),
            owner: {
                name,
                phone,
                adress
            },
            animal: {
                name: animalName,
                race,
                cut,
                behavior,
                lastVisit,
                photo: photoBase64
            }
        });

        // Reset
        setName("");
        setPhone("");
        setAdress("");
        setAnimalName("");
        setRace("");
        setCut("");
        setBehavior("");
        setLastVisit("");
        setPhoto(null);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3>Propriétaire</h3>
            <input
                placeholder="Nom du client"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <input
                placeholder="Téléphone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
            />
            <input
                placeholder="Adresse"
                value={adress}
                onChange={(e) => setAdress(e.target.value)}
            />

            <h3>Animal</h3>
            <input
                placeholder="Nom de l’animal"
                value={animalName}
                onChange={(e) => setAnimalName(e.target.value)}
            />
            <input
                placeholder="Race"
                value={race}
                onChange={(e) => setRace(e.target.value)}
            />
            <input
                placeholder="Coupe"
                value={cut}
                onChange={(e) => setCut(e.target.value)}
            />
            <input
                placeholder="Comportement"
                value={behavior}
                onChange={(e) => setBehavior(e.target.value)}
            />
            <input
                type="date"
                value={lastVisit}
                onChange={(e) => setLastVisit(e.target.value)}
            />
            <input
                type="file"
                accept="image/*"
                onChange={(e) => setPhoto(e.target.files[0])}
            />

            <button>Ajouter</button>
        </form>
    );
}

export default ClientForm;
