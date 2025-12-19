function ThirdPart(params) {
  return (
    <div className="">
      <div className="flex flex-col items-center justify-center gap-2 mb-8 ">
        <h1 className="font-bold text-3xl">How Can We Help You?</h1>
        <hr className="text-[#c02428] w-[6%] h-11  " />
      </div>
      <div className="grid grid-cols-3 gap-3 ml-10 mr-6 ">
        <div className="mb-11">
          <div className=" flex flex-col gap-4 border shadow-md border-gray-400   ">
            <img
              className="w-full h-auto object-contain"
              src="ie1.jpg"
              alt=""
            />
            <div className=" flex flex-col p-2.5 gap-6">
              <h1 className="text-2xl font-bold text-[#333333]">Get Metered</h1>
              <p className="leading-normal text-gray-500 font-light">
                Do you need a prepaid meter from us? Click the <br />
                button below to apply
              </p>
            </div>
          </div>
          <div className="flex flex-row">
            <button className="px-10 py-2 text-white bg-red-800 hover:text-red-600 cursor-pointer">
              Learn More
            </button>
            <i className="bi bi-arrow-right-short text-3xl text-white bg-red-950 px-2 py-1"></i>
          </div>
        </div>
        <div>
          <div className="flex flex-col gap-4 border shadow-md border-gray-400">
            <img
              className="w-full h-auto object-contain"
              src="ie2.jpg"
              alt=""
            />
            <div className=" flex flex-col p-2.5 gap-6">
              <h1 className="text-2xl font-bold text-[#333333] ">
                Ways To PAY
              </h1>
              <p className="leading-normal text-gray-500 font-light ">
                Pay your bill through any of our direct or <br />
                alternate payment channels
              </p>
            </div>
          </div>
          <div className="flex flex-row">
            <button className="px-10 py-2 text-white bg-red-800 hover:text-red-600 cursor-pointer">
              Learn More
            </button>
            <i className="bi bi-arrow-right-short text-3xl text-white bg-red-950 px-2 py-1"></i>
          </div>
        </div>
        <div>
          <div className="flex flex-col gap-4 border shadow-md border-gray-400">
            <img className="w-full h-auto object-cover" src="ie3.jpg" alt="" />
            <div className=" flex flex-col p-2.5 gap-6">
              <h1 className="text-2xl font-bold text-[#333333]">
                Tariff Information
              </h1>
              <p className="leading-normal text-gray-500 font-light">
                Customer tariff classification and energy charges <br />
                of Light watch Electric
              </p>
            </div>
          </div>
          <div className="flex flex-row">
            <button className="px-10 py-2 text-white bg-red-800 hover:text-red-600 cursor-pointer">
              Learn More
            </button>
            <i className="bi bi-arrow-right-short text-3xl text-white bg-red-950 px-2 py-1"></i>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ThirdPart;
