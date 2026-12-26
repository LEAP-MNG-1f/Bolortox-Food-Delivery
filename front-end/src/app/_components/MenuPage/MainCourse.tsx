"use client";
import * as React from "react";
import { FoodsCart } from "./FoodsCart";
import { Button } from "@mui/material";
import { FoodCategory, FoodType } from "@/data/mockFoodData";

export type { FoodType } from "@/data/mockFoodData";

interface MainCourseProps {
  foods: FoodType[];
  categories: FoodCategory[];
}

export const MainCourse: React.FC<MainCourseProps> = ({
  foods,
  categories,
}) => {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");
  const filteredFoods =
    selectedCategory === "All"
      ? foods
      : foods.filter((food) => food.categoryId._id === selectedCategory);

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-[1200px] px-4 py-8 flex flex-col">
        <h1 className="mb-6 text-3xl font-bold text-black">Хоолны цэс</h1>
        <div className="flex flex-wrap gap-3 mb-6">
          <Button
            className="!min-w-[130px] !h-[43px]"
            color="success"
            key="all"
            onClick={() => setSelectedCategory("All")}
            variant={selectedCategory === "All" ? "contained" : "outlined"}
          >
            Бүгд
          </Button>
          {categories?.map((category) => (
            <Button
              className="!min-w-[130px] !h-[43px]"
              color="success"
              key={category._id}
              onClick={() => setSelectedCategory(category._id)}
              variant={
                selectedCategory === category._id ? "contained" : "outlined"
              }
            >
              {category.name}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredFoods.map((food) => (
            <FoodsCart
              key={food._id}
              price={food.price}
              image={food.image}
              name={food.name}
              ingredient={food.ingredient}
              _id={food._id}
              categoryId={food.categoryId}
            />
          ))}
          {filteredFoods.length === 0 && (
            <p className="col-span-full py-12 text-center text-gray-500">
              Энэ ангилалд одоогоор хоол байхгүй байна
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
