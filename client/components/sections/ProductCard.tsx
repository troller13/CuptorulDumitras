import { Heart, Star } from "lucide-react";
import { useState } from "react";

type Props = {
  image: string;
  title: string;
  description: string;
  rating: number;

  ctaVariant?: "dark" | "light";
};

export default function ProductCard({
  image,
  title,
  description,
  rating,
  ctaVariant = "light",
}: Props) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="relative w-full rounded-[22px] bg-white border border-black/10 shadow-[0_16px_36px_rgba(0,0,0,0.10)] overflow-hidden">
      {/* heart */}
      <button
        onClick={() => setLiked((v) => !v)}
        className="absolute top-4 left-4 z-20 h-8 w-8 rounded-full bg-white border border-black/10 shadow-sm flex items-center justify-center"
        aria-label="favorite"
      >
        <Heart
          className={`h-4 w-4 ${
            liked ? "text-rose-600 fill-rose-600" : "text-black/35"
          }`}
        />
      </button>

      {/* rating */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-1 text-[12px] text-black/70">
        <span className="font-medium">{rating.toFixed(2)}</span>
        <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
      </div>

      {/* image frame */}
      <div className="px-5 pt-10">
        <div className="rounded-[14px] bg-gradient-to-l from-[#f3e2cf] to-white h-[290px] flex items-center justify-center overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-[175px] w-auto object-contain drop-shadow-md"
            draggable={false}
          />
        </div>
      </div>

      {/* content */}
      <div className="px-5 pt-5 pb-7">
        <h3 className="text-[13px] font-semibold text-black/80 line-clamp-1">
          {title}
        </h3>

        <p className="mt-2 text-[10.5px] leading-4 text-black/55 line-clamp-3">
          {description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <button
            className={[
              "h-9 px-5 rounded-full text-[11px] font-medium transition",
              ctaVariant === "dark"
                ? "bg-black text-white hover:bg-black/90"
                : "bg-black/10 text-black/70 hover:bg-black/15",
            ].join(" ")}
          >
            Adaugă la comandă
          </button>
        </div>

        {/* tiny bakery line */}
        <div className="mt-3 text-[10px] text-black/45">
          Cuptorul Dumitraș • Proaspăt zilnic
        </div>
      </div>
    </div>
  );
}
``;
