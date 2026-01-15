import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function Menu() {
    const [dishes, setDishes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState("All");

    const categories = ["All", "Starters", "Main", "Desserts", "Drinks"];

    useEffect(() => {
        fetch("http://localhost:3000/api/dishes")
            .then((res) => res.json())
            .then((data) => {
                setDishes(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching dishes:", err);
                setLoading(false);
            });
    }, []);

    const filteredDishes =
        activeCategory === "All"
            ? dishes
            : dishes.filter((dish) => dish.category === activeCategory);

    return (
        <div className="min-h-screen bg-[#F5F5F5] pt-24 pb-20">
            <div className="container mx-auto px-4 md:px-6">
                <header className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
                        Nuestra Carta
                    </h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-8">
                        Una selección exquisita de sabores tropicales e internacionales.
                    </p>

                    {/* Category Filter */}
                    <div className="flex flex-wrap justify-center gap-4">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeCategory === cat
                                        ? "bg-primary text-white shadow-lg scale-105"
                                        : "bg-white text-gray-600 hover:bg-gray-100"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </header>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="animate-spin text-primary w-12 h-12" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredDishes.map((dish, i) => (
                            <motion.div
                                key={dish.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group"
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={dish.image}
                                        alt={dish.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                        <p className="text-white text-sm font-medium">
                                            {dish.ingredients.join(" • ")}
                                        </p>
                                    </div>
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-primary shadow">
                                        ${dish.price}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-serif font-bold text-primary">{dish.name}</h3>
                                    </div>
                                    <p className="text-gray-600 text-sm line-clamp-2">{dish.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
