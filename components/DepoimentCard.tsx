import Image from "next/image";
import { FaStar } from "react-icons/fa";

interface Props {
  text: string;
  name: string;
  image: string;
}

export default function DepoimentCard({ text, name, image }: Props) {
  return (
    <div className="flex flex-col gap-4 max-w-sm">
      <div className="flex gap-1 text-black text-sm">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </div>

      <p className="text-lg text-neutral-800 leading-relaxed">
        "{text}"
      </p>

      <div className="w-12 h-12 rounded-full overflow-hidden">
        <Image
          src={image}
          alt={name}
          width={40}
          height={40}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col leading-tight">
        <span className="font-semibold text-sm text-black">
          {name}
        </span>

        <span className="text-xs text-neutral-900">
          Paciente satisfeita
        </span>
      </div>
    </div>
  );
}