import { useStore } from "@/app/store";
import { BASE_LAYER_ID } from "@/app/store";
import { Trash2 } from "lucide-react";
import Image from "next/image";

export default function Builds() {
  const build = useStore((store) => store.builds);
  const deleteItem = useStore((state) => state.delete);
  return (
    <div className="flex md:block items-center mt-5 md:mt-0">
      {build.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center gap-2 px-2 py-2 min-w-60 border-r md:border-b md:border-r-0 border-white"
        >
          <div className="flex gap-2">
            <Image
              alt={`${item.name}+layer`}
              width={20}
              height={20}
              src={item.img}
              className="rounded-full relative bg-white/30 size-8"
            />
            {item.name} - ${item.price}
          </div>

          {item.id !== BASE_LAYER_ID && (
            <button
              className="text-red-600 hover:text-red-500"
              onClick={() => deleteItem(item.id)}
            >
              <Trash2 />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
