import { BsFacebook, BsTwitterX, BsInstagram, BsLinkedin } from "react-icons/bs";
import Toolbar from "../permanent/toolbar";

const HeadersTop = () => {
  return (
    <div className='border-b border-gray-200 hidden dark:bg-gray-800 sm:flex'>
      <div className='container py-4'>
        <div className="flex justify-between items-center">
          {/* Social media icons */}
          <div className="flex space-x-4 w-1/3">
            <div className="header_top_icon_wrpper">
              <BsFacebook className="text-gray-500 hover:text-blue-600" />
            </div>
            <div className="header_top_icon_wrpper">
              <BsTwitterX className="text-gray-500 hover:text-blue-400" />
            </div>
            <div className="header_top_icon_wrpper">
              <BsInstagram className="text-gray-500 hover:text-pink-500" />
            </div>
            <div className="header_top_icon_wrpper">
              <BsLinkedin className="text-gray-500 hover:text-blue-700" />
            </div>
          </div>
          <div className="text-gray-900 text-[12px] Cedarville Cursive dark:text-gray-200 w-1/3 text-center">
            <strong>A Community Where Your Opinion Matters</strong>
          </div>
          <div className="w-1/3">
            <Toolbar />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeadersTop;
