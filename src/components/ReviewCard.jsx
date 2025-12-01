const ReviewCard = ({ review, itemsPlace }) => {
  const { avatar, name, buyerType, comment } = review;

  return (
    <div
      className={`bg-Very-Dark-Magenta px-8 pt-10 pb-8 rounded-lg xl:h-65 ${itemsPlace}`}
    >
      <div className="flex gap-6 mb-6">
        <img className="rounded-full size-10" src={avatar} alt={name} />
        <div className="text-[1.0625rem]/[1.2rem]">
          <p className="text-Light-Grayish-Magenta font-bold">{name}</p>
          <p className="text-Soft-Pink font-bold">{buyerType}</p>
        </div>
      </div>
      <p className="text-Light-Grayish-Magenta font-medium">" {comment} "</p>
    </div>
  );
};

export default ReviewCard;
