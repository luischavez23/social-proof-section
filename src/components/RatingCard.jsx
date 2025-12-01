import StartImg from "../assets/images/icon-star.svg";

const RatingCard = ({ text, className }) => {
  return (
    <div
      className={`bg-Light-Grayish-Magenta p-4 rounded-lg xl:flex xl:w-[400px] xl:gap-8 xl:text-center xl:items-center ${className}`}
    >
      <div className="flex gap-2 place-content-center mb-4 xl:mb-0 justify-self-center">
        <img className="size-4" src={StartImg} alt="start icon svg" />
        <img className="size-4" src={StartImg} alt="start icon svg" />
        <img className="size-4" src={StartImg} alt="start icon svg" />
        <img className="size-4" src={StartImg} alt="start icon svg" />
        <img className="size-4" src={StartImg} alt="start icon svg" />
      </div>
      <p className="text-Very-Dark-Magenta text-center font-bold text-[1.0625rem]">
        {text}
      </p>
    </div>
  );
};

export default RatingCard;
