import stepIconBg from "../../assets/StepIconBg.png";
import "./PersonalInfoForm.css"

export default function PersonalInfoForm() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-7 md:p-6 font-sans">
      <div className="bg-white w-full max-w-4xl rounded-2xl p-7 shadow-lg md:flex md:gap-8 min-h-145">
        
        <div
          className="relative bg-violet-500 bg-cover bg-bottom rounded-xl p-6 md:p-8 md:w-70 md:shrink-0 flex md:flex-col gap-4 md:gap-6 overflow-hidden min-h-25 md:min-h-full"
          style={{ backgroundImage: `url(${stepIconBg})`}}
        >
          <div className="flex items-center gap-4 relative z-10 translate-8">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border border-white bg-white text-blue-600">
              1
            </div>
            <div className="hidden md:block">
              <p className="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Step 1</p>
              <p className="text-sm text-white font-bold tracking-wide uppercase">Your info</p>
            </div>
          </div>

          <div className="flex items-center gap-4 relative z-10 translate-8">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border border-white text-white">
              2
            </div>
            <div className="hidden md:block">
              <p className="text-[11px] text-[#abbcff] uppercase tracking-wider font-medium">Step 2</p>
              <p className="text-sm text-white font-bold tracking-wide uppercase">Select plan</p>
            </div>
          </div>

          <div className="flex items-center gap-4 relative z-10 translate-8">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border border-white text-white">
              3
            </div>
            <div className="hidden md:block ">
              <p className="text-[11px] text-[#abbcff] uppercase tracking-wider font-medium">Step 3</p>
              <p className="text-sm text-white font-bold tracking-wide uppercase">Add-ons</p>
            </div>
          </div>

          <div className="flex items-center gap-4 relative z-10 translate-8">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border border-white text-white">
              4
            </div>
            <div className="hidden md:block">
              <p className="text-[11px] text-blue-300 uppercase tracking-wider font-medium">Step 4</p>
              <p className="text-sm text-white font-bold tracking-wide uppercase">Summary</p>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-between py-6 md:py-8 px-2 md:px-6 gap-4">
          <div className="form flex flex-col gap-4 w-100">

            <div className="">
              <h1 className="text-2xl md:text-3xl font-bold text-blue-900 m-5 ">
                Personal info
              </h1>
              <p className="text-gray-400 text-sm md:text-[15px] mt-2 f font-bold">
                Please provide your name, email address, and phone number.
              </p>
            </div>

            <form className="">

              <div className="name flex flex-col">
                <label className="text-xs md:text-sm font-bold text-blue-800">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Stephen King"
                  className="w-full border border-gray-300 rounded-lg py-2.5 px-4 text-sm md:text-base font-medium text-blue-800 placeholder:text-gray-500 focus:outline-none focus:border-[#483eff] focus:ring-1 focus:ring-[#483eff] transition-all"
                />
              </div>

              <div className="email flex flex-col gap-1.5">
                <label className="text-xs md:text-sm font-bold text-blue-800">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="e.g. stephenking@lorem.com"
                  className="w-full border border-gray-300 rounded-lg py-2.5 px-4 text-sm md:text-base font-medium text-blue-800 placeholder:text-gray-500 focus:outline-none focus:border-[#483eff] focus:ring-1 focus:ring-[#483eff] transition-all"
                />
              </div>

              <div className="number flex flex-col gap-1.5">
                <label className="text-xs md:text-sm font-bold text-blue-800">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +1 234 567 890"
                  className="w-full border border-gray-300 rounded-lg py-2.5 px-4 text-sm md:text-base font-medium text-blue-800 placeholder:text-gray-400 focus:outline-none focus:border-violet-800 focus:ring-1 focus:via-violet-600 transition-all"
                />
              </div>
            </form>
          </div>

          <div className="flex justify-end mt-8 md:mt-0 ">
            <button
              type="submit"
              className="bg-blue-700 text-white hover:bg-blue-950 active:scale-95 text-sm md:text-base font-medium  rounded-lg transition-all shadow-sm -translate-7 "
            >
              Next Step
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}