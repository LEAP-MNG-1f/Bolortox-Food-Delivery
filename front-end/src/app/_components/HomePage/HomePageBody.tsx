import { Line } from "../svg/Line";
import Link from "next/link";

export const HomePageBody = () => {
  return (
    <div
      style={{
        background: "url('./GreenBackground.png'), #18BA51",
      }}
      className="flex min-h-[650px] w-full justify-center lg:min-h-[788px]"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-center gap-10 px-6 py-12 text-center lg:flex-row lg:justify-between lg:gap-6 lg:py-0 lg:text-left">
        <div className="flex w-full max-w-[440px] flex-col items-center gap-6 text-white lg:items-start">
          <h1 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl">
            Pinecone Food Delivery
          </h1>
          <div>
            <Line />
          </div>
          <p className="text-xl sm:text-2xl">
            Шинэхэн, амттай хоолыг таны үүдэнд хүргэнэ.
          </p>
          <Link
            href="/menu-page"
            className="rounded-md bg-white px-6 py-3 font-bold text-[#18BA51]"
          >
            Хоол захиалах
          </Link>
        </div>
        <div className="relative h-[300px] w-full max-w-[588px] sm:h-[380px] lg:h-[438px]">
          <img
            src="./HomePic.png"
            alt="Өдрийн хоолны зураг"
            className="absolute left-0 top-0 h-auto w-[78%] max-w-[443px]"
          />
          <img
            src="./HomePic1.png"
            alt="Шинэхэн бэлтгэсэн хоол"
            className="absolute left-[45%] top-[24%] h-auto w-[55%] max-w-[313px]"
          />
        </div>
      </div>
    </div>
  );
};
