export type FoodCategory = {
  _id: string;
  name: string;
};

export type FoodType = {
  _id: string;
  name: string;
  image: string;
  ingredient: string;
  price: number;
  categoryId: FoodCategory;
};

export const mockCategories: FoodCategory[] = [
  { _id: "breakfast", name: "Өглөөний хоол" },
  { _id: "main-course", name: "Үндсэн хоол" },
  { _id: "dessert", name: "Амттан" },
  { _id: "drinks", name: "Уух зүйл" },
];

export const mockFoods: FoodType[] = [
  {
    _id: "egg-toast",
    name: "Өндөгтэй шарсан талх",
    image: "/EggToast.png",
    ingredient: "Өндөг, талх, авокадо, ногоон сонгино",
    price: 12900,
    categoryId: mockCategories[0],
  },
  {
    _id: "oat-bowl",
    name: "Жимстэй овъёос",
    image: "/OatBowl.png",
    ingredient: "Овъёос, тараг, нэрс, гүзээлзгэнэ, зөгийн бал",
    price: 14500,
    categoryId: mockCategories[0],
  },
  {
    _id: "chicken-rice",
    name: "Тахиатай будааны аяга",
    image: "/FoodImage.png",
    ingredient: "Шарсан тахиа, будаа, брокколи, амтат чинжүү",
    price: 23900,
    categoryId: mockCategories[1],
  },
  {
    _id: "garden-salad",
    name: "Шинэхэн ногооны салат",
    image: "/unsplash_fdlZBWIP0aM.png",
    ingredient: "Навчит ногоо, авокадо, өргөст хэмх, нимбэгний соус",
    price: 18900,
    categoryId: mockCategories[1],
  },
  {
    _id: "veggie-bowl",
    name: "Ногоотой будааны аяга",
    image: "/FoodImage.png",
    ingredient: "Будаа, шарсан ногоо, бууцай, кунжутын соус",
    price: 21500,
    categoryId: mockCategories[1],
  },
  {
    _id: "berry-smoothie-bowl",
    name: "Жимстэй смүүти аяга",
    image: "/OatBowl.png",
    ingredient: "Банана, нэрс, тараг, гранола",
    price: 16900,
    categoryId: mockCategories[1],
  },
  {
    _id: "ice-cream",
    name: "Ванилтай зайрмаг",
    image: "/IceCream.png",
    ingredient: "Ванилтай зайрмаг, шоколадны үйрмэг",
    price: 8900,
    categoryId: mockCategories[2],
  },
  {
    _id: "chocolate-cake",
    name: "Шоколадтай бялуу",
    image: "/FoodImage.png",
    ingredient: "Шоколад, какао, цөцгийн тос, крем",
    price: 12500,
    categoryId: mockCategories[2],
  },
  {
    _id: "fruit-yogurt",
    name: "Жимстэй тараг",
    image: "/OatBowl.png",
    ingredient: "Тараг, улирлын жимс, зөгийн бал",
    price: 9900,
    categoryId: mockCategories[2],
  },
  {
    _id: "iced-drink",
    name: "Жимстэй мөстэй ундаа",
    image: "/IceCream.png",
    ingredient: "Жимсний нухаш, нимбэг, мөс",
    price: 7900,
    categoryId: mockCategories[3],
  },
];
