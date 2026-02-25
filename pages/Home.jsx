import React from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api";

const Home = () => {
  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-950 text-white">
        Загрузка автомобилей...
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-950 text-red-500">
        Ошибка загрузки данных
      </div>
    );
  }

  return (
    <div className="bg-gray-950 text-white">
      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center text-center">
        <img
          src="https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1920"
          alt="Car"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Премиум Автосалон
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            Найдите автомобиль своей мечты уже сегодня
          </p>
          <button
            onClick={() => navigate("/products")}
            className="px-8 py-3 bg-red-600 hover:bg-red-700 transition rounded-full text-lg font-semibold shadow-lg"
          >
            Смотреть автомобили
          </button>
        </div>
      </section>

      {/* POPULAR CARS */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">
          Популярные модели
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {data?.map((car) => (
            <div
              key={car.id}
              className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl transform hover:-translate-y-3 hover:shadow-red-500/30 transition duration-500"
            >
              <img
                src={car.image}
                alt={car.title}
                className="w-full h-60 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2">{car.title}</h3>
                <p className="text-red-500 text-xl font-bold mb-4">
                  {car.price}
                </p>
                <button
                  onClick={() => navigate(`/products/${car.id}`)}
                  className="w-full py-2 bg-white text-black rounded-lg hover:bg-gray-200 transition"
                >
                  Подробнее
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
