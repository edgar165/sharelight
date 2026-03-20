import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import TestimonialsSection from "../component/animatedtestominal";
import HeroSection from "../component/changingsection";
import CountUp from "../component/countup";
import DataOne from "../component/data";
import DataPart from "../component/datapart";
import FourthSection from "../component/fourthsection";
import NavBar from "../component/header";
import SectionTwo from "../component/secondsection";
import StatsSection from "../component/statesection";
import ThirdPart from "../component/thirdpart";
import UpdateOne from "../component/update";
import FoooterJsx from "../component/footer";
import ScrollNotificationPopup from "../component/liveupdate";
import AboutPage from "../component/about";
import MediaPage from "../component/mediapage";


function HomePage() {
  return (
    <>
      <HeroSection />
      <ScrollNotificationPopup />
      <SectionTwo />

      <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 ml-2 place-items-center">
        {DataOne.map(item => (
          <DataPart key={item.id} {...item} />
        ))}
      </div>

      <ThirdPart />
      <FourthSection />
      <TestimonialsSection />
      <CountUp />
      <StatsSection />
      <UpdateOne />
      <FoooterJsx />
    </>
  );
}


function Layout() {
  return (
    <>
      <NavBar />
      <Outlet /> 
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Layout wraps all pages */}
        <Route path="/" element={<Layout />}>
          {/* Home page */}
          <Route index element={<HomePage />} />
          {/* About page */}
          <Route path="about" element={<AboutPage />} />
            <Route path="media" element={<MediaPage />} />
        </Route>
      </Routes>
    </Router>
  );
}


export default App;
