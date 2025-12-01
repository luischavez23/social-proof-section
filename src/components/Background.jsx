import ImgTopMobile from "../assets/images/bg-pattern-top-mobile.svg";
import ImgTopDesktop from "../assets/images/bg-pattern-top-desktop.svg";
import ImgBottomMobile from "../assets/images/bg-pattern-bottom-mobile.svg";
import ImgBottomDesktop from "../assets/images/bg-pattern-bottom-desktop.svg";

const Background = () => {
  return (
    <div>
      <picture className="absolute top-0 left-0 -z-1">
        <source media="(max-width: 375px)" srcset={ImgTopMobile} />
        <source media="(min-width: 376px)" srcset={ImgTopDesktop} />
        <img src={ImgTopMobile} alt="background top" />
      </picture>
      <picture className="absolute bottom-0 right-0 -z-1">
        <source media="(max-width: 375px)" srcset={ImgBottomMobile} />
        <source media="(min-width: 376px)" srcset={ImgBottomDesktop} />
        <img src={ImgBottomMobile} alt="background top" />
      </picture>
    </div>
  );
};

export default Background;
