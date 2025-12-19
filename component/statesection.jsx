import CountUp from "./countup";
import useInView from "./useinview";

function StatsSection() {
  const [ref33kV, visible33kV] = useInView();
  const [ref11kV, visible11kV] = useInView();
  const [refInjection, visibleInjection] = useInView();
  const [refDistribution, visibleDistribution] = useInView();

  return (
    <div className="bg-white py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Distribution Network
        </h2>
        <p className="text-gray-600 mt-2">
          Overview of our operational infrastructure
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-60 text-center">
        <div ref={ref33kV}>
          <h1 className="text-6xl font-bold text-red-800">
            <CountUp end={90} start={visible33kV} />
          </h1>
          <p className="text-red-800">33kV Feeders</p>
        </div>

        <div ref={ref11kV}>
          <h1 className="text-6xl font-bold text-red-800">
            <CountUp end={286} start={visible11kV} />
          </h1>
          <p className="text-red-800">11kV Feeders</p>
        </div>

        <div ref={refInjection}>
          <h1 className="text-6xl font-bold text-red-800">
            <CountUp end={65} start={visibleInjection} />
          </h1>
          <p className="text-red-800">Injection Substations</p>
        </div>

        <div ref={refDistribution}>
          <h1 className="text-6xl font-bold text-red-700">
            <CountUp end={18499} start={visibleDistribution} />
          </h1>
          <p className="text-red-800">Distribution Substations</p>
        </div>
      </div>
    </div>
  );
}

export default StatsSection;
