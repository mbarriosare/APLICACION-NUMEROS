import { useState } from "react";
import type { ImageRecognitionResponse } from "../models/ImageModelResponse";

function ImageComponent() {
  const [invert, setInvert] = useState<boolean>(false);
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [imageResponse, setImageResponse] = useState<ImageRecognitionResponse | null>(null);

  const HandleImageEvent = (i: React.ChangeEvent<HTMLInputElement>) => {
    if (i.target.files && i.target.files.length > 0) {
      const TargetImage = i.target.files[0];
      setImage(TargetImage);
      setPreview(URL.createObjectURL(TargetImage));
    }
  };

  const HandleExceptionForm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!image) {
      alert("Debes seleccionar una imagen antes de enviar.");
      return;
    }

    const DataToSend = new FormData();
    DataToSend.append("invert", `${invert}`);
    DataToSend.append("image", image);

    try {
      const response = await fetch("http://ec2-54-81-142-28.compute-1.amazonaws.com:8080/predict", {
        method: "POST",
        body: DataToSend,
      });

      if (!response.ok) throw new Error("Error en la petición");

      const data: ImageRecognitionResponse = await response.json();
      setImageResponse(data);

      // Guardar log en localStorage (con cache local)
      const log = {
        invert,
        imageName: image.name,
        response: data,
        date: new Date().toISOString(),
      };

      const history = JSON.parse(localStorage.getItem("history") || "[]");
      history.push(log);
      localStorage.setItem("history", JSON.stringify(history));
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error al enviar la imagen.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-300 to-blue-500 px-4 space-y-10">
      <form
        onSubmit={HandleExceptionForm}
        className="w-full max-w-md bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6 space-y-5"
      >
        <h3 className="text-2xl font-bold text-center text-indigo-700">
          Procesamiento de Imágenes
        </h3>

        {/* Checkbox para invertir la imagen */}
        <div className="flex items-center justify-center gap-3">
          <input
            type="checkbox"
            id="Invert"
            checked={invert}
            onChange={(e) => setInvert(e.target.checked)}
            className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          />
          <label htmlFor="Invert" className="font-medium text-indigo-800">
            Invertir la imagen seleccionada
          </label>
        </div>

        {/* Selección de imagen */}
        <div className="space-y-2">
          <label htmlFor="Image" className="block font-medium text-indigo-800 text-center">
            Selecciona la imagen que deseas
          </label>
          <input
            type="file"
            id="Image"
            accept="image/*"
            className="w-full px-4 py-2 border border-slate-300 rounded-md bg-white text-slate-700 focus:outline-none cursor-pointer focus:ring-2 focus:ring-indigo-400"
            onChange={HandleImageEvent}
          />
          {image && (
            <p className="text-center font-medium text-indigo-800">
              Archivo seleccionado: {image.name}
            </p>
          )}
          {preview && (
            <div className="flex justify-center">
              <div className="w-28 h-28 border border-slate-600 bg-gradient-to-br from-indigo-300 to-indigo-500">
                <img
                  src={preview}
                  alt="Muestra de Imagen"
                  className="w-full h-full object-contain border border-slate-600 shadow-sm"
                />
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-2 px-4 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-md cursor-pointer transition-colors duration-200 shadow"
        >
          Enviar
        </button>
      </form>

      {imageResponse && (
        <div className="w-full flex flex-col max-w-md bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6 space-y-3">
          <h3 className="font-bold text-center text-indigo-800">Resultados:</h3>
          <p>Tiempo de procesamiento: {imageResponse.process_time}</p>
          <p>Operación: {imageResponse.operation}</p>
          <p>Predicción: {imageResponse.prediction}</p>
          <p>Precisión: {imageResponse.accuracy}</p>
        </div>
      )}
    </div>
  );
}

export { ImageComponent };
