import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";

export default function Login() {
    const [email, setEmail] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        login(email);
        navigate(-1); // Go back to previous page (likely booking)
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-serif font-bold mb-6 text-center text-primary">Iniciar Sesión</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            required
                            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-primary outline-none"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="tu@email.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
                        <input
                            type="password"
                            required
                            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-primary outline-none"
                            placeholder="••••••"
                        />
                    </div>
                    <Button type="submit" className="w-full">
                        Entrar
                    </Button>
                </form>
                <p className="mt-4 text-center text-sm text-gray-500">
                    ¿No tienes cuenta? <a href="#" className="text-primary font-bold">Regístrate</a>
                </p>
            </div>
        </div>
    );
}
