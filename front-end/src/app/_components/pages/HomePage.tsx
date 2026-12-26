import { HomePageBody } from "../HomePage/HomePageBody";
import { HomePageInfo } from "../HomePage/HomePageInfo";
import { HomeFood } from "../HomePage/HomeFood";
import { mockFoods } from "@/data/mockFoodData";
import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <HomePageBody />
      <HomePageInfo />
      <section className="mx-auto w-full max-w-[1200px] px-4 py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-black">Онцлох хоол</h2>
            <p className="mt-2 text-gray-600">
              Өдөр бүр шинэхэн бэлтгэсэн хоолноос сонгоорой.
            </p>
          </div>
          <Link
            href="/menu-page"
            className="rounded-md bg-[#18BA51] px-5 py-3 font-bold text-white"
          >
            Бүх хоол харах
          </Link>
        </div>
        <HomeFood data={mockFoods.slice(0, 4)} />
      </section>
    </div>
  );
}
