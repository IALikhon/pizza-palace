"use client";
import Image from "next/image";
import Toppings from "@/components/toppings";
import Builds from "@/components/builds";
import { BASE_LAYER_ID, useStore } from "./store";

export default function Home() {
  // State //
  const build = useStore((store) => store.builds);
  const add = useStore((state) => state.add);
  const draggedItem = useStore((store) => store.draggedItem);
  const setDraggedItem = useStore((state) => state.setDraggedItem);

  // Functions //

  const totalPrice = build.reduce((acc, curr) => {
    return acc + curr.price;
  }, 0);

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
      }}
      onDrop={(e) => {
        if (draggedItem) {
          add(draggedItem.name, draggedItem.img, draggedItem.price)
          setDraggedItem(null)
        }
      }}
      className="flex flex-col md:flex-row justify-between mt-15 md:ml-10 px-10 max-w-7xl "
    >
      <div className="bg-black/70 flex text-center md:flex-col p-2 rounded-xl overflow-scroll scrollbar-thin scrollbar-thumb-background scrollbar-gutter-stable  max-h-100 mt-18">
        <h3 className="text-2xl min-w-40 md:border-b border-dashed py-4">
          Your Order - ${totalPrice}
        </h3>
        <div>
          <Builds />
        </div>
      </div>

      <main className="mt-5 flex flex-col justify-center items-center h-120">
        <div className="relative size-84 md:size-124 md:left-25">
          {build.map((item) => (
            <Image
              key={item.id}
              alt="Pizza-Base"
              width={400}
              height={400}
              src={item.img}
              className="absolute rounded-full"
            />
          ))}
        </div>

        <div className="md:ml-30 mt-6">
          <button className="bg-red-800 hover:bg-red-700 rounded-md p-2">
            Place an Order
          </button>
        </div>
      </main>
      <div className="z-200 flex flex-col items-center">
        <span className="border-b border-dashed text-center mb-3">
          <h1 className="text-4xl font-bold">Choose Toppings</h1>
          <p className="font-light text-sm mb-2">
            Drag or select to make your pizza
          </p>
        </span>
        <Toppings />
      </div>
    </div>
  );
}
