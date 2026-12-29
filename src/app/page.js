import Image from "next/image";
import Toppings from "@/components/toppings";

export default function Home() {
  return (
    <div className="flex justify-center md:mt-30">
      <main>
        <div>
          <Image
            alt="Pizza-Base"
            width={300}
            height={300}
            src={"/ingridients/base.jpeg"}
            className="rounded-full relative"
          />
        </div>
      </main>

      <div className="md:ml-40">
        <Toppings />
      </div>
    </div>
  );
}
