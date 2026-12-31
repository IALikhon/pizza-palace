import { create } from "zustand";
import { persist } from "zustand/middleware";

export const BASE_LAYER_ID = 1;
const BASE_LAYER = {
  id: BASE_LAYER_ID,
  name: "Base Layer",
  img: "/ingridients/base.jpeg",
  price: 15,
};

export const useStore = create(
  persist(
    (set) => ({
      toppings: [
        {
          cheeses: [
            {
              name: "cheesey",
              img: "/ingridients/cheesey.png",
              price: 10,
            },
            {
              name: "mozzarella",
              img: "/ingridients/mozzarella.png",
              price: 10,
            },
            {
              name: "7cheese",
              img: "/ingridients/seven cheese.png",
              price: 10,
            },
          ],

          meats: [
            {
              name: "chicken",
              img: "/ingridients/chicken.png",
              price: 10,
            },
            {
              name: "peparoni",
              img: "/ingridients/beef peparoni.png",
              price: 10,
            },
            {
              name: "beef",
              img: "/ingridients/beef.png",
              price: 10,
            },
          ],

          vegies: [
            {
              name: "mushroom",
              img: "/ingridients/mushroom.png",
              price: 10,
            },
            {
              name: "BBQ",
              img: "/ingridients/BBQ mushroom.png",
              price: 10,
            },
            {
              name: "vegie",
              img: "/ingridients/peparoni&bellpaper.png",
              price: 10,
            },
          ],
        },
      ],
      builds: [BASE_LAYER],
      checkOut: [],
      draggedItem: null,
      setDraggedItem: (id) => {
        set({ draggedItem: id });
      },

      add: (name, img, price) => {
        set((state) => ({
          builds: [
            ...state.builds,
            {
              id: crypto.randomUUID(),
              name: name,
              img: img,
              price: price,
            },
          ],
        }));
      },

      delete: (id) => {
        set((state) => ({
          builds: state.builds.filter((item) => item.id !== id),
        }));
      },

      placeOrder: (build, quantity) => {
        set((state) => ({
          checkOut: [
            ...state.checkOut,
            {
              build,
              quantity,
            },
          ],
        }));
      },

      reset: () => {
        set({ builds: [BASE_LAYER] });
      },
    }),
    {
      name: "Pizza-Store",
      partialize: (state) => ({
        builds: state.builds,
        checkOut: state.checkOut,
      }),
      skipHydration: true,
    },
  ),
);
