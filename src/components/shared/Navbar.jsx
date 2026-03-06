import { Link } from "react-router-dom";
import logo from "../../assets/Logo2.svg";
import menu from "../../assets/menu.svg";
const Navbar = () => {
  return (
    <div className="px-4 lg:px-31 flex items-center justify-between py-5 bg-[#F8F8FD]">
      <div className="flex items-center gap-12">
        <div className="flex items-center ">
          <img src={logo} alt="QuickHire Logo" className="h-8 w-auto" />
          <h4 className="ml-2 text-2xl font-bold font-redhat">QuickHire</h4>
        </div>
        <div className="items-center gap-4 hidden lg:flex">
          <Link
            to="/jobs"
            className="text-[#515B6F] text-[16px] font-medium font-epilogue"
          >
            Find Jobs
          </Link>
          <Link
            to="/companies"
            className="text-[#515B6F] text-[16px] font-medium font-epilogue"
          >
            Browse Companies
          </Link>
        </div>
      </div>
      <div className=" items-center gap-4 hidden lg:flex">
        <Link
          to="/login"
          className="text-primary text-[16px] font-bold px-3 py-6 font-epilogue"
        >
          Login
        </Link>
        <div className="w-px h-12 bg-[#D6DDEB] "></div>
        <button className="text-white bg-primary text-[16px] font-bold px-6 py-3 font-epilogue">
          Sign Up
        </button>
      </div>
      <img src={menu} alt="QuickHire Menu" className="h-8 w-auto lg:hidden" />
    </div>
  );
};
export default Navbar;
