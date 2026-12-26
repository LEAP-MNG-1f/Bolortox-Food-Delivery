"use client";

import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { FoodType } from "@/data/mockFoodData";
import { useFoodCart } from "@/provider/FoodProvider";
import { Minus } from "../svg/Minus";
import { Plus } from "../svg/Plus";

const formatPrice = (price: number) =>
  `${new Intl.NumberFormat("mn-MN").format(price)}₮`;

export const FoodsCart = ({
  image,
  price,
  name,
  ingredient,
  _id,
  categoryId,
}: FoodType) => {
  const [open, setOpen] = React.useState(false);
  const [quantity, setQuantity] = React.useState(1);
  const { addItem } = useFoodCart();

  const handleClose = () => setOpen(false);
  const handleAddToCart = () => {
    addItem({ _id, image, price, name, ingredient, categoryId }, quantity);
    setOpen(false);
    setQuantity(1);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white text-left transition-shadow hover:shadow-md"
      >
        <img
          src={image}
          alt={name}
          className="h-52 w-full object-cover"
        />
        <div className="flex min-h-24 flex-col gap-2 p-4">
          <span className="font-bold text-black">{name}</span>
          <span className="font-bold text-[#18BA51]">{formatPrice(price)}</span>
        </div>
      </button>

      <Dialog
        onClose={handleClose}
        aria-labelledby={`food-${_id}-title`}
        open={open}
        fullWidth
        maxWidth="md"
      >
        <IconButton
          aria-label="Хаах"
          onClick={handleClose}
          className="!absolute !right-2 !top-2"
        >
          <CloseIcon />
        </IconButton>
        <div className="grid gap-6 p-6 md:grid-cols-2">
          <img
            src={image}
            alt={name}
            className="h-72 w-full rounded-lg object-cover"
          />
          <div className="flex flex-col justify-center gap-5">
            <div>
              <h2 id={`food-${_id}-title`} className="text-2xl font-bold">
                {name}
              </h2>
              <p className="mt-2 font-bold text-[#18BA51]">
                {formatPrice(price)}
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-bold">Орц</h3>
              <p className="rounded-lg bg-gray-100 p-3 text-gray-600">
                {ingredient}
              </p>
            </div>
            <div>
              <p className="mb-2 font-bold">Тоо</p>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Тоо ширхэг хасах"
                  disabled={quantity === 1}
                  onClick={() => setQuantity((current) => current - 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#18BA51] disabled:opacity-40"
                >
                  <Minus />
                </button>
                <span aria-live="polite">{quantity}</span>
                <button
                  type="button"
                  aria-label="Тоо ширхэг нэмэх"
                  onClick={() => setQuantity((current) => current + 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#18BA51]"
                >
                  <Plus />
                </button>
              </div>
            </div>
            <DialogActions className="!p-0">
              <Button
                className="!h-12 !w-full !bg-[#18BA51] !text-white"
                onClick={handleAddToCart}
              >
                Сагслах · {formatPrice(price * quantity)}
              </Button>
            </DialogActions>
          </div>
        </div>
      </Dialog>
    </>
  );
};
