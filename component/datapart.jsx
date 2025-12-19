function DataPart({ Image, location, cities, cities2, cities3 }) {
  return (
    <div className="p-4 flex gap-4 w-[300px] h-[160px] border rounded-xl bg-white mt-8 mb-8 ml-6 ">

      
      <div className="bg-green-50 p-3 rounded-lg flex items-center justify-center w-20 h-20">
        <img 
          src={Image} 
          alt={location} 
          className="w-16 h-16 object-contain"
        />
      </div>

      
      <div className="flex flex-col w-[180px] overflow-hidden">
        <h2 className="font-semibold text-gray-900 text-lg leading-snug mb-1">
          {location}
        </h2>

        <p className="text-sm text-gray-600 leading-normal break-words">
          {cities}
        </p>

        {cities2 && (
          <p className="text-sm text-gray-600 leading-normal break-words">
            {cities2}
          </p>
        )}

        {cities3 && (
          <p className="text-sm text-gray-600 leading-normal break-words">
            {cities3}
          </p>
        )}
      </div>

    </div>
  );
}

export default DataPart;
