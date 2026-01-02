import image from "../assets/OIP.jpeg";

import { Loader2 } from "lucide-react";
function AlertModal() {
    return(
   
    <div className="min-h-screen w-full flex items-center justify-center bg-black">
      <div className=" relative bg-white rounded-2xl shadow-2xl p-8 w-[340px] flex flex-col items-center  overflow-hidden">
        <div className="mt-6 mb-6">
          <div className=" w-32 h-32 rounded-full flex items-center justify-center overflow-hidden">
            <img
              src={image}
              alt="profile"
              className="w-32 h-32 object-cover"
            />
          </div>

          
          <span className="absolute top-28 left-20 text-red-500 text-xl">★</span>
          <span className="absolute top-4 right-8 text-yellow-400 text-lg">★</span>
          <span className="absolute top-32 left-18 text-blue-500 text-lg">★</span>
          <span className="absolute top-32 right-12 text-green-400 text-lg">★</span>
          <span className="absolute top-20 left-16 text-black text-lg">●</span>
          <span className="absolute top-12 right-1/4 text-gray-700 text-base">▲</span>
          <span className="absolute top-32 left-1/4 text-yellow-500 text-base">▲</span>
          <span className="absolute top-16 left-16 text-pink-500 text-xs">★</span>
        </div>

        <h2 className="text-xl font-bold text-gray-800 mb-2">Congratulations</h2>
        <p className="text-gray-600 text-center mb-6">
          Your Account is Ready to Use. You will be redirected to the Home Page
          in a Few Seconds.
        </p>

        <div className="animate-spin mb-3">
          <Loader2 className="w-6 h-6 text-blue-600" />
        </div>
      </div>
    </div>
  );
}

export default AlertModal;