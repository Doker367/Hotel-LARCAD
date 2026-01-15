import { ServiceCard } from "../components/ServiceCard";
import { Wifi, Anchor, Music, Coffee, Car, Shield } from "lucide-react";

const SERVICES = [
    {
        title: "Spa & Wellness",
        description: "Relájate con nuestros tratamientos holísticos frente al mar.",
        image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80",
        icon: <Music size={24} />,
    },
    {
        title: "Tours Privados",
        description: "Explora las maravillas locales con guías certificados.",
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80",
        icon: <Anchor size={24} />,
    },
    {
        title: "Alta Gastronomía",
        description: "Sabores locales e internacionales en nuestros 3 restaurantes.",
        image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80",
        icon: <Coffee size={24} />,
    },
    {
        title: "High-Speed WiFi",
        description: "Conexión estable en todo el complejo, incluso en la playa.",
        image: "https://images.unsplash.com/photo-1563911302283-d2bc129e7c1f?auto=format&fit=crop&w=800&q=80",
        icon: <Wifi size={24} />,
    },
    {
        title: "Transporte VIP",
        description: "Traslados aeropuerto-hotel en vehículos de lujo.",
        image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80",
        icon: <Car size={24} />,
    },
    {
        title: "Seguridad 24/7",
        description: "Tu tranquilidad es nuestra prioridad con monitoreo constante.",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
        icon: <Shield size={24} />,
    },
    // Adding more mock services to make it look fuller if needed, but 6 is a good grid
];

export default function Services() {
    return (
        <div className="min-h-screen bg-background pb-20 pt-24">
            <div className="container mx-auto px-4 md:px-6">
                <header className="mb-16 text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
                        Servicios Exclusivos
                    </h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        Diseñamos cada detalle para que tu estancia sea inolvidable.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {SERVICES.map((service, index) => (
                        <ServiceCard key={index} service={service} index={index} />
                    ))}
                </div>
            </div>
        </div>
    );
}
