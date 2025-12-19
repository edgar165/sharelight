import { useEffect, useRef, useState } from "react";

function easeOutQuad(t) {
  return t * (2 - t);
}

export default function CountUp({ end, start = false, duration = 2000 }) {
  const [value, setValue] = useState(0);
  const startTime = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!start || hasAnimated.current) return;
    hasAnimated.current = true;

    function animate(timestamp) {
      if (!startTime.current) startTime.current = timestamp;
      const progress = Math.min((timestamp - startTime.current) / duration, 1);
      const eased = easeOutQuad(progress);
      setValue(Math.floor(eased * Number(end)));

      if (progress < 1) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }, [start, end, duration]);

  return <span>{value.toLocaleString()}</span>;
}
