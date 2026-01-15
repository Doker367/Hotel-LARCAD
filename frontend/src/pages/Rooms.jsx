import { RoomCard } from "../components/RoomCard";
import { useEffect, useState } from "react";

// TODO: Fetch from real API
const MOCK_ROOMS = [
    {
        id: 1,
        name: "Ocean Suite",
        description: "Suite de lujo con vista frontal al mar, jacuzzi y terraza privada. Perfecta para parejas.",
        price: 450,
        capacity: 2,
        images: ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80"],
    },
    {
        id: 2,
        name: "Garden Villa",
        description: "Villa privada rodeada de jardines tropicales, ideal para familias que buscan tranquilidad.",
        price: 350,
        capacity: 4,
        images: ["https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80"],
    },
    {
        id: 3,
        name: "Deluxe Ocean View",
        description: "Habitación espaciosa con balcón y vista parcial al mar. Comodidad y elegancia.",
        price: 280,
        capacity: 2,
        images: ["https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80"],
    },
    {
        id: 4,
        name: "Standard Double",
        description: "Habitación confortable con dos camas dobles, cerca de la piscina principal.",
        price: 180,
        capacity: 4,
        images: ["https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80"],
    },
];

export default function Rooms() {
    const [rooms, setRooms] = useState([]);

    useEffect(() => {
        // Simulate API fetch
        setRooms(MOCK_ROOMS);
    }, []);

    return (
        <div className="min-h-screen bg-background pb-20 pt-24">
            <div className="container mx-auto px-4 md:px-6">
                <header className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
                        Nuestras Habitaciones
                    </h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        Descubre el descanso perfecto con vistas inigualables y el sonido del mar.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {rooms.map((room) => (
                        <RoomCard key={room.id} room={room} />
                    ))}
                </div>
            </div>
        </div>
    );
}
