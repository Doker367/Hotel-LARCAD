import { useState } from "react";
import { Button } from "../components/ui/Button";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Booking() {
    const [dates, setDates] = useState({ start: "", end: "" });
    const [guests, setGuests] = useState(2);
    const [step, setStep] = useState(1);
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleQuote = () => {
        if (!dates.start || !dates.end) return alert("Selecciona fechas");
        setStep(2);
    };

    const handleConfirm = () => {
        if (!user) {
            alert("Debes iniciar sesión para confirmar.");
            navigate("/login");
            return;
        }
        setStep(3);
    };

    return (
        <div className="min-h-screen pt-24 pb-12 bg-gray-50">
            <div className="container mx-auto px-4 max-w-2xl">
                <div className="bg-white rounded-xl shadow-xl overflow-hidden">
                    <div className="bg-primary p-6 text-white text-center">
                        <h1 className="text-2xl font-serif font-bold">Reserva tu Estancia</h1>
                    </div>

                    <div className="p-8">
                        {step === 1 && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Llegada</label>
                                        <input
                                            type="date"
                                            className="w-full p-2 border rounded"
                                            onChange={(e) => setDates({ ...dates, start: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Salida</label>
                                        <input
                                            type="date"
                                            className="w-full p-2 border rounded"
                                            onChange={(e) => setDates({ ...dates, end: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Huéspedes</label>
                                    <select className="w-full p-2 border rounded" value={guests} onChange={e => setGuests(e.target.value)}>
                                        <option value="1">1 Adulto</option>
                                        <option value="2">2 Adultos</option>
                                        <option value="3">3 Adultos</option>
                                        <option value="4">4 Adultos</option>
                                    </select>
                                </div>
                                <Button onClick={handleQuote} className="w-full">
                                    Cotizar
                                </Button>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="text-center space-y-6">
                                <h3 className="text-xl font-bold text-primary">Resumen de Cotización</h3>
                                <div className="bg-gray-100 p-4 rounded-lg">
                                    <p>Del {dates.start} al {dates.end}</p>
                                    <p>{guests} Huespedes</p>
                                    <p className="text-2xl font-bold mt-2 text-primary">$1,250.00 USD</p>
                                </div>
                                <Button onClick={handleConfirm} className="w-full">
                                    Confirmar y Pagar
                                </Button>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="text-center space-y-4 py-8">
                                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-3xl">✓</div>
                                <h3 className="text-2xl font-bold text-primary">¡Reserva Exitosa!</h3>
                                <p>Gracias {user?.name}, te hemos enviado un correo de confirmación.</p>
                                <Button onClick={() => navigate("/")} variant="outline">
                                    Volver al Inicio
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
