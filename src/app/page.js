import Image from "next/image";
import Toppings from "@/components/toppings";

export default function Home() {
  return (
    <div className="md:relative flex flex-col md:flex-row justify-center md:mt-20 px-10 md:px-0 ">
      <main className="my-5 flex justify-center">
        <div>
          <Image
            alt="Pizza-Base"
            width={400}
            height={400}
            src={"/ingridients/base.jpeg"}
            className="rounded-full relative"
          />
        </div>
      </main>

      <div className="md:absolute md:right-20">
        <Toppings />
      </div>
    </div>
  );
}
