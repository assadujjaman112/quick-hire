import { Link } from "react-router-dom";
import logo from "../../assets/Logo2.svg";
const Navbar = () => {
  return (
    <div className="mx-31 flex items-center justify-between py-5">
      <div className="flex items-center gap-12">
        <div className="flex items-center ">
          <img src={logo} alt="QuickHire Logo" className="h-8 w-auto" />
          <h4 className="ml-2 text-2xl font-bold ">QuickHire</h4>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/jobs" className="text-[#515B6F] text-[16px] font-medium">
            Find Jobs
          </Link>
          <Link
            to="/companies"
            className="text-[#515B6F] text-[16px] font-medium"
          >
            Browse Companies
          </Link>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Link
          to="/login"
          className="text-primary text-[16px] font-bold px-3 py-6 "
        >
          Login
        </Link>
        <div className="w-px h-12 bg-[#D6DDEB] "></div>
        <button className="text-white bg-primary text-[16px] font-bold px-6 py-3">
          Sign Up
        </button>
      </div>
    </div>
  );
};
export default Navbar;
