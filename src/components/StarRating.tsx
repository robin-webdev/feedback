import { Star } from "lucide-react";
import { useState } from "react";

function StarRating({
  value,
  onChange,
}: {
  value: number;
  onChange: (val: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {Array.from(Array(5)).map((_, star) => {
        star = star + 1;
        return (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            className="focus:outline-none transition-transform hover:scale-110"
          >
            <Star
              size={20}
              className={
                (hovered || value) >= star
                  ? "fill-amber-400 text-amber-400 transition-colors"
                  : "fill-none text-zinc-300 transition-colors"
              }
            />
          </button>
        );
      })}
    </div>
  );
}

export default StarRating;
