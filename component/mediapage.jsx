import UpdateOne from "./update";
import FoooterJsx from "./footer";


function MediaPage({ children }) {
  return (
    <div>
      
      <div className="bg-[url('/newsroom.jpg')]  h-90">
        <div className="flex flex-col gap-6 items-center justify-center p-32">
          <h1 className="text-3xl font-bold text-white">News Room</h1>

          <div className="flex text-[14px] font-medium text-white gap-1">
            <h2>Home</h2>
            <h2>/</h2>
            <h2>News Room</h2>
          </div>
        </div>
      </div>
      <div className="pt-20">

<UpdateOne/>
<FoooterJsx/>
</div>
      
    </div>
  );
}

export default MediaPage;
