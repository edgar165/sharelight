function UpdateOne(params) {
  return (
    <div>
      <div className="bg-[#a63642] flex flex-row justify-between p-14">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-6">
            <h1 className="font-bold text-2xl text-white">Important Links</h1>
            <hr className="w-13 text-white" />
          </div>
          <div className="inline-flex gap-2">
            <i className="bi bi-play-fill bg-red-600 text-white cursor-default"></i>
            <h2 className="text-white font-medium cursor-pointer">
              NHC Meter Activation Guide
            </h2>
          </div>
          <div className="inline-flex gap-2">
            <i className="bi bi-play-fill  bg-red-600 text-white"></i>
            <h2 className="text-white font-medium cursor-pointer">
              CIG Meter Activation Guide
            </h2>
          </div>
          <div className="inline-flex gap-2">
            <i className="bi bi-play-fill  bg-red-600 text-white cursor-default"></i>
            <h2 className="text-white font-medium cursor-pointer"> Meter Activation </h2>
          </div>
          <div className="inline-flex gap-2">
            <i className="bi bi-play-fill  bg-red-600 text-white cursor-default"></i>
            <h2 className="text-white font-medium cursor-pointer">Privacy Notice</h2>
          </div>
          <div className="inline-flex gap-2">
            <i className="bi bi-play-fill  bg-red-600 text-white cursor-default"></i>
            <h2 className="text-white font-medium cursor-pointer">Customer Update</h2>
          </div>
          <div className="inline-flex gap-2">
            <i className="bi bi-play-fill  bg-red-600 text-white cursor-default"></i>
            <h2 className="text-white font-medium cursor-pointer">
              Terms And Condition Of Service
            </h2>
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <h1 className="font-bold text-2xl text-white">Recent News</h1>
            <hr className="w-13 text-white" />
          </div>
          <div className="inline-block cursor-pointer">
            <h1 className="font-medium text-white">Public Notice.</h1>
            <p className="text-white font-light">December, 2025</p>
          </div>
          <div className="inline-block cursor-pointer">
            <h1 className="font-medium text-white">Public Notice.</h1>
            <p className="text-white font-light">Decemeber, 2025</p>
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-6">
            <h1 className="font-bold text-2xl text-white">Contact Info</h1>
            <hr className="w-13 text-white" />
          </div>
          <div className="inline-flex gap-3">
            <i className="bi bi-map text-white"></i>
            <h2 className="text-white font-light">
              18,Salisu road oke-afa lagos
            </h2>
          </div>
          <div className="inline-flex gap-3">
            <i className="bi bi-telephone text-white"></i>
            <p className="text-white font-light">0201--227-2940</p>
          </div>
          <div className="inline-flex  gap-3">
            <i class="bi bi-envelope text-white cursor-default"></i>
            <p className="text-white font-light cursor-pointer">CustomerCare@lightwatch.com</p>
          </div>
          
        </div>
      </div>
    </div>
  );
}
export default UpdateOne;
