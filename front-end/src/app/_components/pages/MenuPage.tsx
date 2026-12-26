"use client";
import { MainCourse } from "../MenuPage/MainCourse";
import { mockCategories, mockFoods } from "@/data/mockFoodData";

export default function MenuPage() {
  return <MainCourse categories={mockCategories} foods={mockFoods} />;
}
