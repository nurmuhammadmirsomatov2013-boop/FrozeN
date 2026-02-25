import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api";

const CarDetails = () => {
  const { id } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  if (isLoading) return <div className="text-white p-10">Загрузка...</div>;
  if (error) return <div className="text-red-500 p-10">Ошибка</div>;

  const car = data.find((item) => item.id === Number(id));

  if (!car) return <div className="text-white p-10">Машина не найдена</div>;

  return (
    <div className="bg-gray-950 text-white min-h-screen p-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

        {/* Картинка */}
        <img
          src={car.image}
          alt={car.title}
          className="w-full h-96 object-cover rounded-2xl shadow-lg"
        />

        {/* Информация */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{car.title}</h1>
          <p className="text-red-500 text-2xl mb-6">{car.price}$</p>

          <p className="text-gray-300 mb-3">
            <span className="font-semibold">Год:</span> {car.year}
          </p>
          <p className="text-gray-300 mb-3">
            <span className="font-semibold">Двигатель:</span> {car.engine}
          </p>
          <p className="text-gray-300 mb-3">
            <span className="font-semibold">Коробка:</span> {car.transmission}
          </p>
          <p className="text-gray-300 mb-6">
            <span className="font-semibold">Пробег:</span> {car.mileage}
          </p>

          <p className="text-gray-400 mb-8">
            {car.description}
          </p>

          <button className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition">
            Связаться с менеджером
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
