"use client";
import { useStore } from "../app/store.js";
import Image from "next/image";

export default function Toppings() {
  // State //
  const toppings = useStore((store) => store.toppings);
  const add = useStore((state) => state.add);
  const setDraggedItem = useStore((state) => state.setDraggedItem)

  // Styles //
  const size = 70;
  const tops = "bg-white/20 rounded-full m-4";

  return (
    <div className=" border bg-black/70 rounded-2xl capitalize">
      {toppings.map((top, ind) => (
        <div key={ind}>
          <div className="flex justify-center border-b">
            {top.cheeses.map((item) => (
              <div
                key={item.name}
                onClick={() => add(item.name, item.img, item.price)}
                className="text-center mx-2 cursor-grab"
                draggable
                onDragStart={() =>
                  setDraggedItem(item)
                }
              >
                <Image
                  alt={item.name}
                  width={size}
                  height={size}
                  src={item.img}
                  className={tops}
                />
                <h3>
                  {item.name}-${item.price}
                </h3>
              </div>
            ))}
          </div>
          <div className="flex justify-center border-b">
            {top.meats.map((item) => (
              <div
                key={item.name}
                onClick={() => add(item.name, item.img, item.price)}
                className="text-center mx-2 cursor-grab "
                draggable
                                onDragStart={() =>
                  setDraggedItem(item)
                }

              >
                <Image
                  alt={item.name}
                  width={size}
                  height={size}
                  src={item.img}
                  className={tops}
                />
                <h3>
                  {item.name}-${item.price}
                </h3>
              </div>
            ))}
          </div>
          <div className="flex justify-center">
            {top.vegies.map((item) => (
              <div
                key={item.name}
                onClick={() => add(item.name, item.img, item.price)}
                className="text-center mx-2 pb-2 cursor-grab"
                draggable
                                onDragStart={() =>
                  setDraggedItem(item)
                }

              >
                <Image
                  alt={item.name}
                  width={size}
                  height={size}
                  src={item.img}
                  className={tops}
                />
                <h3>
                  {item.name}-${item.price}
                </h3>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
