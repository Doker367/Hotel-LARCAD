import { Button } from "../components/ui/Button";
import { motion } from "framer-motion";
import { ArrowRight, Star, Sun, Umbrella } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=2000&q=80"
                        alt="Beach Resort Background"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-serif font-bold mb-6 drop-shadow-lg"
                    >
                        Bienvenido al Paraíso
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl mb-8 font-light drop-shadow-md"
                    >
                        Lujo, relajación y vistas infinitas al mar en Hotel Playa.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Link to="/reservar">
                            <Button size="lg" className="rounded-full px-8 text-lg shadow-xl hover:scale-105 transition-transform">
                                Reservar Ahora
                            </Button>
                        </Link>
                    </motion.div>
                </div>

                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white"
                >
                    <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1">
                        <div className="w-1 h-2 bg-white rounded-full" />
                    </div>
                </motion.div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-16">
                        <span className="text-primary/60 font-medium uppercase tracking-wider text-sm">Experiencias</span>
                        <h2 className="text-4xl font-serif font-bold text-primary mt-2">¿Por qué elegirnos?</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            {
                                icon: <Sun size={40} />,
                                title: "Ubicación Privilegiada",
                                desc: "Acceso directo a las playas más exclusivas y tranquilas de la región.",
                            },
                            {
                                icon: <Umbrella size={40} />,
                                title: "Relax Total",
                                desc: "Spa de clase mundial y zonas privadas para garantizar tu descanso.",
                            },
                            {
                                icon: <Star size={40} />,
                                title: "Servicio 5 Estrellas",
                                desc: "Atención personalizada las 24 horas para cumplir todos tus deseos.",
                            },
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.2 }}
                                viewport={{ once: true }}
                                className="text-center p-6 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-primary">{feature.title}</h3>
                                <p className="text-gray-600">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Room Mockup */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center gap-12">
                    <div className="w-full md:w-1/2">
                        <img src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=80" alt="Luxury Room" className="rounded-2xl shadow-xl hover:scale-[1.02] transition-transform duration-500" />
                    </div>
                    <div className="w-full md:w-1/2">
                        <h2 className="text-4xl font-serif font-bold text-primary mb-6">Suites de Ensueño</h2>
                        <p className="text-lg text-gray-600 mb-8">
                            Cada una de nuestras habitaciones ha sido diseñada para ofrecer la máxima comodidad y una conexión única con la naturaleza. Despierta con el sonido de las olas y disfruta de atardeceres inolvidables desde tu balcón privado.
                        </p>
                        <Link to="/habitaciones" className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all">
                            Ver Habitaciones <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
