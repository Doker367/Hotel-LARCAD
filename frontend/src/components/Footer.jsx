import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-primary text-white py-12">
            <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-xl font-bold mb-4">Hotel Playa</h3>
                    <p className="text-gray-300">
                        Tu refugio de lujo frente al mar. Experiencias inolvidables y confort
                        absoluto.
                    </p>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
                    <ul className="space-y-2 text-gray-300">
                        <li><a href="/" className="hover:text-white">Inicio</a></li>
                        <li><a href="/habitaciones" className="hover:text-white">Habitaciones</a></li>
                        <li><a href="/servicios" className="hover:text-white">Servicios</a></li>
                        <li><a href="/contacto" className="hover:text-white">Contacto</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">Contacto</h4>
                    <ul className="space-y-2 text-gray-300">
                        <li>Av. Del Mar 123, Playa Paraíso</li>
                        <li>+52 (999) 123 4567</li>
                        <li>reservas@hotelplaya.com</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">Síguenos</h4>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-gray-300"><Facebook /></a>
                        <a href="#" className="hover:text-gray-300"><Instagram /></a>
                        <a href="#" className="hover:text-gray-300"><Twitter /></a>
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
                <p>&copy; {new Date().getFullYear()} Hotel Playa. Todos los derechos reservados.</p>
            </div>
        </footer>
    );
}
