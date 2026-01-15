import { Button } from "../components/ui/Button";
import { ArrowRight, ChefHat, Utensils } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Restaurant() {
    return (
        <div className="min-h-screen bg-background">
            {/* Hero Restaurant */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80"
                        alt="Restaurant Ambience"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50" />
                </div>

                <div className="relative z-10 text-center px-4 md:px-6 text-white max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <ChefHat className="w-16 h-16 mx-auto mb-6 text-white/90" />
                        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Sabor a Mar</h1>
                        <p className="text-xl md:text-2xl font-light mb-10 text-gray-200">
                            Una experiencia culinaria donde la frescura del océano se encuentra con la alta cocina.
                        </p>
                        <Link to="/menu">
                            <Button size="lg" className="rounded-full px-10 py-6 text-xl bg-white text-primary hover:bg-gray-200">
                                Ver Menú Completo <Utensils className="ml-2 w-5 h-5" />
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Intro Section */}
            <section className="py-20 px-4 md:px-6 container mx-auto">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="w-full md:w-1/2">
                        <div className="grid grid-cols-2 gap-4">
                            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80" className="rounded-lg shadow-lg mt-8" />
                            <img src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=800&q=80" className="rounded-lg shadow-lg" />
                        </div>
                    </div>
                    <div className="w-full md:w-1/2">
                        <h2 className="text-4xl font-serif font-bold text-primary mb-6">Nuestra Filosofía</h2>
                        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                            Creemos en la cocina honesta. Nuestros chefs seleccionan personalmente la pesca del día cada mañana
                            directamente de los pescadores locales de Playa Paraíso. Utilizamos ingredientes orgánicos cultivados
                            en nuestra propia huerta para garantizar sabores puros y vibrantes.
                        </p>
                        <div className="flex gap-4">
                            <div className="border border-gray-200 p-4 rounded-lg text-center w-32">
                                <span className="block text-3xl font-bold text-primary">0km</span>
                                <span className="text-sm text-gray-500">Ingredientes Locales</span>
                            </div>
                            <div className="border border-gray-200 p-4 rounded-lg text-center w-32">
                                <span className="block text-3xl font-bold text-primary">50+</span>
                                <span className="text-sm text-gray-500">Platillos Únicos</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
