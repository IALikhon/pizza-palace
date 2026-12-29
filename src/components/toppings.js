'use client'
import { shallow } from "zustand/shallow";
import { useStore } from "../app/store.js";
import Image from "next/image";

export default function Toppings() {
  const toppings = useStore((store) => store.toppings, shallow)

  return (
    <div className="mt-2 border bg-white/10 rounded-2xl capitalize">
      {toppings.map((top, ind) => (
        <div key={ind}>
          <div className="flex border-b">
            {top.cheeses.map((item) => (
              <div className="text-center mx-2">
                <Image
                  key={item.name}
                  alt={item.name}
                  width={100}
                  height={100}
                  src={item.img}
                />
                <h3>{item.name}</h3>
              </div>
            ))}
          </div>
          <div className="flex border-b">
            {top.meats.map((item) => (
              <div className="text-center mx-2">
                <Image
                  key={item.name}
                  alt={item.name}
                  width={100}
                  height={100}
                  src={item.img}
                />
                <h3>{item.name}</h3>
              </div>
            ))}
          </div>
          <div className="flex ">
            {top.vegies.map((item) => (
              <div className="text-center mx-2">
                <Image
                  key={item.name}
                  alt={item.name}
                  width={100}
                  height={100}
                  src={item.img}
                />
                <h3>{item.name}</h3>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
