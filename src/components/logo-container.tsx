import { Link } from "react-router-dom";

export const LogoContainer = () => {
  return (
    <Link to={"/"}>
      <img
        src="../public/assets/mainLogo.png"
        alt=""
        className="min-w-10 min-h-10 h-[70px] object-contain"
      />
    </Link>
  );
};
