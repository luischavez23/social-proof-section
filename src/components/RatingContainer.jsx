import RatingCard from "./RatingCard";

const ratings = [
  "Rated 5 Stars in Reviews",
  "Rated 5 Stars in Report Guru",
  "Rated 5 Stars in BestTech",
];

const RatingContainer = () => {
  const positionClass = [
    "xl:place-self-start",
    "xl:place-self-center",
    "xl:place-self-end",
  ];
  return (
    <div className="flex flex-col gap-4 xl:w-125 xl:justify-center">
      {ratings.map((rating, index) => (
        <RatingCard
          key={index}
          text={rating}
          className={positionClass[index]}
        />
      ))}
    </div>
  );
};

export default RatingContainer;
