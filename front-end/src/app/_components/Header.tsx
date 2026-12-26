"use client";

import { FormEvent, useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Badge from "@mui/material/Badge";
import Dialog from "@mui/material/Dialog";
import Drawer from "@mui/material/Drawer";
import { Pinecone } from "./svg/Pinecone";
import { Bucket } from "./svg/Bucket";
import { Human } from "./svg/Human";
import Link from "next/link";
import { ArrowLeft } from "./svg/arrowLeft";
import { useFoodCart } from "@/provider/FoodProvider";

const formatPrice = (price: number) =>
  `${new Intl.NumberFormat("mn-MN").format(price)}₮`;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [signedInName, setSignedInName] = useState("");
  const [loginError, setLoginError] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [checkoutError, setCheckoutError] = useState("");
  const { cart, itemCount, totalPrice, updateQuantity, removeItem, placeOrder } =
    useFoodCart();

  useEffect(() => {
    setSignedInName(
      window.localStorage.getItem("food-delivery-demo-user") ?? ""
    );
  }, []);

  const handleDemoLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name")).trim();
    if (!name) {
      setLoginError("Нэрээ оруулна уу.");
      return;
    }

    try {
      window.localStorage.setItem("food-delivery-demo-user", name);
      setSignedInName(name);
      setLoginOpen(false);
      setLoginError("");
    } catch (error) {
      console.error("Could not save the demo login.", error);
      setLoginError("Нэвтрэх мэдээллийг хадгалж чадсангүй.");
    }
  };

  const handleDemoLogout = () => {
    try {
      window.localStorage.removeItem("food-delivery-demo-user");
      setSignedInName("");
      setLoginError("");
    } catch (error) {
      console.error("Could not clear the demo login.", error);
      setLoginError("Системээс гарч чадсангүй.");
    }
  };

  const handlePlaceOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    try {
      const order = placeOrder({
        customerName: String(formData.get("customerName")).trim(),
        phoneNumber: String(formData.get("phoneNumber")).trim(),
        address: String(formData.get("address")).trim(),
      });
      setConfirmation(order.orderNumber);
      setCheckoutError("");
    } catch (error) {
      setCheckoutError(
        error instanceof Error ? error.message : "Захиалга үүсгэж чадсангүй."
      );
    }
  };

  const closeDrawer = () => {
    setOpen(false);
    setConfirmation("");
    setCheckoutError("");
  };

  return (
    <div className="w-full bg-white">
      <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between px-4">
        <div className="flex items-center gap-8 text-black">
          <Link href="/home-page" aria-label="Нүүр хуудас">
            <Pinecone />
          </Link>
          <Box className="flex flex-wrap gap-5">
            <Link href="/home-page">
              <span className="font-bold">НҮҮР</span>
            </Link>
            <Link href="/menu-page">
              <span className="font-bold">ХООЛНЫ ЦЭС</span>
            </Link>
            <Link href="/map-page">
              <span className="font-bold">ХҮРГЭЛТИЙН БҮС</span>
            </Link>
          </Box>
        </div>
        <div className="flex items-center gap-5 text-black">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 font-bold"
            aria-label={`Сагс, ${itemCount} бараа`}
          >
            <span>
              <Badge badgeContent={itemCount} color="success">
                <Bucket />
              </Badge>
            </span>
            САГС
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setLoginError("");
                setLoginOpen(true);
              }}
              className="flex items-center gap-2 font-bold text-sm"
              aria-label={signedInName ? `Нэвтэрсэн: ${signedInName}` : "Нэвтрэх"}
            >
              <Human />
              {signedInName || "НЭВТРЭХ"}
            </button>
            {signedInName && (
              <button
                type="button"
                onClick={handleDemoLogout}
                className="text-sm text-gray-600 underline"
              >
                Гарах
              </button>
            )}
          </div>
        </div>
      </div>

      <Drawer anchor="right" open={open} onClose={closeDrawer}>
        <section className="flex h-full w-[min(100vw,480px)] flex-col">
          <div className="flex items-center gap-3 border-b px-6 py-5">
            <button type="button" onClick={closeDrawer} aria-label="Сагс хаах">
              <ArrowLeft />
            </button>
            <h2 className="text-xl font-bold">Таны сагс</h2>
          </div>

          {confirmation ? (
            <div
              className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center"
              role="status"
            >
              <div className="text-5xl text-[#18BA51]">✓</div>
              <h3 className="text-2xl font-bold">Захиалга амжилттай!</h3>
              <p className="text-gray-600">
                Таны захиалгын дугаар:{" "}
                <span className="font-bold text-black">{confirmation}</span>
              </p>
              <p className="text-sm text-gray-500">
                Энэ туршилтын захиалга таны төхөөрөмжид хадгалагдлаа.
              </p>
              <button
                type="button"
                onClick={closeDrawer}
                className="mt-3 rounded-md bg-[#18BA51] px-6 py-3 font-bold text-white"
              >
                Үргэлжлүүлэх
              </button>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-6">
                {cart.length === 0 ? (
                  <p className="py-12 text-center text-gray-500">
                    Таны сагс хоосон байна. Хоолны цэсээс сонголтоо хийнэ үү.
                  </p>
                ) : (
                  <ul className="divide-y">
                    {cart.map(({ food, quantity }) => (
                      <li key={food._id} className="flex gap-4 py-5">
                        <img
                          src={food.image}
                          alt={food.name}
                          className="h-20 w-20 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-bold">{food.name}</p>
                          <p className="mt-1 text-sm text-[#18BA51]">
                            {formatPrice(food.price * quantity)}
                          </p>
                          <div className="mt-2 flex items-center gap-3">
                            <button
                              type="button"
                              aria-label={`${food.name} нэгээр хасах`}
                              onClick={() =>
                                updateQuantity(food._id, quantity - 1)
                              }
                              className="h-7 w-7 rounded border"
                            >
                              −
                            </button>
                            <span>{quantity}</span>
                            <button
                              type="button"
                              aria-label={`${food.name} нэгээр нэмэх`}
                              onClick={() =>
                                updateQuantity(food._id, quantity + 1)
                              }
                              className="h-7 w-7 rounded border"
                            >
                              +
                            </button>
                            <button
                              type="button"
                              onClick={() => removeItem(food._id)}
                              className="ml-auto text-sm text-red-600"
                            >
                              Устгах
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <form
                onSubmit={handlePlaceOrder}
                className="space-y-3 border-t p-6"
              >
                <div className="flex justify-between font-bold">
                  <span>Нийт төлөх дүн</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <label className="block text-sm">
                  Нэр
                  <input
                    name="customerName"
                    required
                    defaultValue={signedInName}
                    autoComplete="name"
                    className="mt-1 w-full rounded border px-3 py-2"
                    placeholder="Таны нэр"
                  />
                </label>
                <label className="block text-sm">
                  Утасны дугаар
                  <input
                    name="phoneNumber"
                    type="tel"
                    required
                    autoComplete="tel"
                    className="mt-1 w-full rounded border px-3 py-2"
                    placeholder="99112233"
                  />
                </label>
                <label className="block text-sm">
                  Хүргэх хаяг
                  <input
                    name="address"
                    required
                    autoComplete="street-address"
                    className="mt-1 w-full rounded border px-3 py-2"
                    placeholder="Дүүрэг, хороо, байр"
                  />
                </label>
                {checkoutError && (
                  <p className="text-sm text-red-600" role="alert">
                    {checkoutError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={cart.length === 0}
                  className="w-full rounded-md bg-[#18BA51] px-5 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Захиалах
                </button>
              </form>
            </>
          )}
        </section>
      </Drawer>

      <Dialog
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        fullWidth
        maxWidth="xs"
        aria-labelledby="demo-login-title"
      >
        <form onSubmit={handleDemoLogin} className="space-y-5 p-6">
          <div>
            <h2 id="demo-login-title" className="text-2xl font-bold">
              Демо нэвтрэх
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Нэрээ оруулаад демо хэрэглэгчээр нэвтэрнэ үү. Нууц үг шаардахгүй,
              энэ нь бодит бүртгэл биш.
            </p>
          </div>
          <label className="block text-sm">
            Нэр
            <input
              name="name"
              required
              autoComplete="name"
              defaultValue={signedInName}
              className="mt-1 w-full rounded border px-3 py-2"
              placeholder="Таны нэр"
            />
          </label>
          {loginError && (
            <p className="text-sm text-red-600" role="alert">
              {loginError}
            </p>
          )}
          <button
            type="submit"
            className="w-full rounded-md bg-[#18BA51] px-5 py-3 font-bold text-white"
          >
            Нэвтрэх
          </button>
        </form>
      </Dialog>
    </div>
  );
}
