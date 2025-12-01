import { reviews } from "../data/reviews";
import ReviewCard from "./ReviewCard";

const ReviewContainer = () => {
  const itemsPlace = ["xl:self-start", "xl:self-center", "xl:self-end"];
  return (
    <div className="flex flex-col gap-4 xl:flex-row xl:h-80 xl:gap-[30px]">
      {reviews.map((review, id) => (
        <ReviewCard
          key={review.id}
          review={review}
          itemsPlace={itemsPlace[id]}
        />
      ))}
    </div>
  );
};

export default ReviewContainer;
