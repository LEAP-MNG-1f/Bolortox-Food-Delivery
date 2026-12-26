import { FoodsCart } from "../MenuPage/FoodsCart";
import { FoodType } from "../MenuPage/MainCourse";

export const HomeFood = ({ data }: { data: FoodType[] }) => {
  return (
    <div className="w-full flex justify-center">
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {data?.map((singleData) => {
          return (
            <FoodsCart
              key={singleData?._id}
              image={singleData?.image}
              name={singleData?.name}
              price={singleData?.price}
              ingredient={singleData?.ingredient}
              _id={singleData?._id}
              categoryId={singleData?.categoryId}
            />
          );
        })}
      </div>
    </div>
  );
};
