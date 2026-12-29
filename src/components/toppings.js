import Image from "next/image";
import {Fragment} from "react";


export default function Toppings() {
  const toppings = [
    {
      cheeses: [
        {
          name: "cheesey",
          img: "/ingridients/cheesey.png",
        },
        {
          name: "Mozzarella",
          img: "/ingridients/Mozzarella.png",
        },
        {
          name: "seven cheese",
          img: "/ingridients/seven cheese.png",
        },
      ],
      meats: [
        {
          name: "beef peparoni",
          img: "/ingridients/beef peparoni.png",
        },
        {
          name: "Mozzarella",
          img: "/ingridients/Mozzarella.png",
        },
        {
          name: "seven cheese",
          img: "/ingridients/seven cheese.png",
        },
      ],
    },
  ];
  return (
    <div className="flex flex-wrap max-w-80 border bg-white/10 rounded-2xl">
      {toppings.map((top, index) => (

        <Fragment key={index}>

          {top.cheeses.map((cheese) => (
            <Image
              key={`cheese-${cheese.name}`}
              alt={cheese.name}
              width={100}
              height={100}
              src={cheese.img}
            />
          ))}

          {top.meats.map((meat) => (
            <Image
              key={`meat-${meat.name}`}
              alt={meat.name}
              width={100}
              height={100}
              src={meat.img}
            />
          ))}
        </Fragment>
      ))}
      

    </div>
  );
}
