import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStore = create(
  persist((set) => ({
    toppings : [{
          cheeses: [
            {
              name: "cheesey",
              img: "/ingridients/cheesey.png",
            },
            {
              name: "mozzarella",
              img: "/ingridients/mozzarella.png",
            },
            {
              name: "seven cheese",
              img: "/ingridients/seven cheese.png",
            },
          ],
    
          meats: [
            {
              name: "chiken",
              img: "/ingridients/chiken.png",
            },
            {
              name: "beef peparoni",
              img: "/ingridients/beef peparoni.png",
            },
            {
              name: "beef",
              img: "/ingridients/beef.png",
            },
          ],
    
          vegies: [
            {
              name: "mushroom",
              img: "/ingridients/mushroom.png",
            },
            {
              name: "BBQ mushroom",
              img: "/ingridients/BBQ mushroom.png",
            },
            {
              name: "vegie",
              img: "/ingridients/peparoni&bellpaper.png",
            },
          ],
        },],
    cheakOut : [],
    
  })),
);