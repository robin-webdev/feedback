import { Star } from "lucide-react";

function StarDisplay({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from(Array(5)).map((_, star) => {
        return (
          <button
            key={star}
            className="focus:outline-none transition-transform hover:scale-110"
          >
            <Star
              size={15}
              className={
                rating >= star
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

export default StarDisplay;
