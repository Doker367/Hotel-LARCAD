import { Button } from "./ui/Button";
import { Users, Wifi, Wind } from "lucide-react";
import { motion } from "framer-motion";

export function RoomCard({ room }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full hover:shadow-2xl transition-shadow duration-300"
        >
            <div className="relative h-64 overflow-hidden">
                <img
                    src={room.images[0]}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-primary shadow">
                    ${room.price} / noche
                </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-serif font-bold text-primary mb-2">{room.name}</h3>
                <p className="text-gray-600 mb-4 flex-grow line-clamp-3">{room.description}</p>

                <div className="flex gap-4 mb-6 text-gray-500 text-sm">
                    <div className="flex items-center gap-1">
                        <Users size={16} />
                        <span>{room.capacity} Pasajeros</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Wifi size={16} />
                        <span>Wifi</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Wind size={16} />
                        <span>A/C</span>
                    </div>
                </div>

                <Button className="w-full">Ver Detalles / Cotizar</Button>
            </div>
        </motion.div>
    );
}
