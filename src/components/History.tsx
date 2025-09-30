import { useEffect, useState } from "react";
import type { ImageRecognitionResponse } from "../models/ImageModelResponse";

interface Log {
  invert: boolean;
  imageName: string;
  response: ImageRecognitionResponse;
  date: string;
}

function History() {
  const [history, setHistory] = useState<Log[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("history") || "[]");
    setHistory(data);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("history");
    setHistory([]);
  };

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-2xl font-bold text-indigo-700">Historial de Peticiones</h2>
      
      {history.length === 0 ? (
        <p>No hay historial aún.</p>
      ) : (
        <>
          <button
            onClick={clearHistory}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md shadow"
          >
            Borrar historial
          </button>

          {history.map((h, i) => (
            <div key={i} className="border p-3 rounded bg-white/70 shadow">
              <p><b>Fecha:</b> {new Date(h.date).toLocaleString()}</p>
              <p><b>Imagen:</b> {h.imageName}</p>
              <p><b>Invertida:</b> {h.invert ? "✅ Sí" : "❌ No"}</p>
              <p><b>Predicción:</b> {h.response?.prediction ?? "N/A"}</p>
              <p><b>Precisión:</b> {h.response?.accuracy ?? "N/A"}</p>
              <p><b>Tiempo:</b> {h.response?.process_time ?? "N/A"}</p>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export { History };
