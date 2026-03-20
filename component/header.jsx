import { Link, Outlet } from "react-router-dom";
function NavBar(params) {
  return (
    <nav className="w-full">
      <div className="bg-[#c02428] p-4">
        <div className="flex flex-row justify-between ml-12 mr-12">
          <div className="flex flex-row gap-6 text-white">
            <div className="flex flex-row gap-2 items-center">
              <i className="bi bi-envelope"></i>
              <p>info@lightwatch.com</p>
            </div>

            <div className="flex flex-row gap-2 items-center">
              <i className="bi bi-telephone"></i>

              <p>0201-4567-9725, +2347011047958</p>
            </div>
          </div>

          <div className="flex flex-row gap-6 text-white items-center ">
            <span className="cursor-pointer hover:text-cyan-900">
              Nerc Update
            </span>
            <span className="cursor-pointer hover:text-cyan-900">
              Check your bill
            </span>
            <span className="cursor-pointer hover:text-cyan-900">
              Whistleblowing
            </span>
            <span className="cursor-pointer hover:text-cyan-900">
              Contact Us
            </span>
          </div>

          <div className="flex flex-row gap-4 text-white items-center">
            <i className="bi bi-facebook fa-solid fa-heart animate-bounce  hover:text-cyan-600 cursor-pointer"></i>
            <i className="bi bi-twitter fa-solid fa-heart animate-bounce hover:text-cyan-600 cursor-pointer"></i>
            <i className="bi bi-youtube fa-solid fa-heart animate-bounce hover:text-cyan-600 cursor-pointer"></i>
            <i className="bi bi-linkedin fa-solid fa-heart animate-bounce hover:text-cyan-600 cursor-pointer"></i>
            <i className="bi bi-search fa-solid fa-heart animate-bounce hover:text-cyan-600 cursor-pointer"></i>
          </div>
        </div>
      </div>

      <div className="px-10">
        <div className="flex flex-row justify-between items-center">
          {/* LIGHTWATCH LOGO */}
          <div className="py-4">
            <svg
              viewBox="0 0 400 400"
              xmlns="http://www.w3.org/2000/svg"
              className="h-16 w-auto"
            >
              <defs>
                {/* Radial gradient for the watch face */}
                <radialGradient id="watchGlow" cx="50%" cy="50%" r="50%">
                  <stop
                    offset="0%"
                    style={{ stopColor: "#FFF5E6", stopOpacity: 1 }}
                  />
                  <stop
                    offset="50%"
                    style={{ stopColor: "#FFD93D", stopOpacity: 0.8 }}
                  />
                  <stop
                    offset="100%"
                    style={{ stopColor: "#FFA500", stopOpacity: 0.3 }}
                  />
                </radialGradient>

                {/* Linear gradient for lightning bolt */}
                <linearGradient
                  id="boltGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    style={{ stopColor: "#FFD93D", stopOpacity: 1 }}
                  />
                  <stop
                    offset="50%"
                    style={{ stopColor: "#FF8C42", stopOpacity: 1 }}
                  />
                  <stop
                    offset="100%"
                    style={{ stopColor: "#FF6B35", stopOpacity: 1 }}
                  />
                </linearGradient>

                {/* Outer glow effect */}
                <filter id="glow">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                {/* Energy pulse animation */}
                <radialGradient id="pulseGradient" cx="50%" cy="50%" r="50%">
                  <stop
                    offset="0%"
                    style={{ stopColor: "#FFD93D", stopOpacity: 0.8 }}
                  >
                    <animate
                      attributeName="stop-opacity"
                      values="0.8;0.3;0.8"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </stop>
                  <stop
                    offset="100%"
                    style={{ stopColor: "#FF6B35", stopOpacity: 0 }}
                  >
                    <animate
                      attributeName="stop-opacity"
                      values="0;0.2;0"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </stop>
                </radialGradient>
              </defs>

              {/* Animated energy pulse background */}
              <circle
                cx="200"
                cy="200"
                r="150"
                fill="url(#pulseGradient)"
                opacity="0.6"
              >
                <animate
                  attributeName="r"
                  values="140;160;140"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>

              {/* Outer watch circle with premium gradient */}
              <circle
                cx="200"
                cy="200"
                r="120"
                fill="none"
                stroke="url(#boltGradient)"
                strokeWidth="8"
                opacity="0.9"
              />

              {/* Inner watch face */}
              <circle
                cx="200"
                cy="200"
                r="110"
                fill="url(#watchGlow)"
                opacity="0.95"
              />

              {/* Watch tick marks (representing precision and reliability) */}
              <g stroke="#FF6B35" strokeWidth="3" opacity="0.7">
                <line
                  x1="200"
                  y1="95"
                  x2="200"
                  y2="105"
                  transform="rotate(0 200 200)"
                />
                <line
                  x1="200"
                  y1="95"
                  x2="200"
                  y2="105"
                  transform="rotate(30 200 200)"
                />
                <line
                  x1="200"
                  y1="95"
                  x2="200"
                  y2="105"
                  transform="rotate(60 200 200)"
                />
                <line
                  x1="200"
                  y1="95"
                  x2="200"
                  y2="105"
                  transform="rotate(90 200 200)"
                />
                <line
                  x1="200"
                  y1="95"
                  x2="200"
                  y2="105"
                  transform="rotate(120 200 200)"
                />
                <line
                  x1="200"
                  y1="95"
                  x2="200"
                  y2="105"
                  transform="rotate(150 200 200)"
                />
                <line
                  x1="200"
                  y1="95"
                  x2="200"
                  y2="105"
                  transform="rotate(180 200 200)"
                />
                <line
                  x1="200"
                  y1="95"
                  x2="200"
                  y2="105"
                  transform="rotate(210 200 200)"
                />
                <line
                  x1="200"
                  y1="95"
                  x2="200"
                  y2="105"
                  transform="rotate(240 200 200)"
                />
                <line
                  x1="200"
                  y1="95"
                  x2="200"
                  y2="105"
                  transform="rotate(270 200 200)"
                />
                <line
                  x1="200"
                  y1="95"
                  x2="200"
                  y2="105"
                  transform="rotate(300 200 200)"
                />
                <line
                  x1="200"
                  y1="95"
                  x2="200"
                  y2="105"
                  transform="rotate(330 200 200)"
                />
              </g>

              {/* Central lightning bolt (power symbol) */}
              <path
                d="M 200 140 L 180 200 L 210 200 L 190 260 L 230 190 L 205 190 Z"
                fill="url(#boltGradient)"
                filter="url(#glow)"
                opacity="0.95"
              >
                <animateTransform
                  attributeName="transform"
                  type="scale"
                  values="1;1.05;1"
                  dur="1.5s"
                  repeatCount="indefinite"
                  additive="sum"
                  calcMode="spline"
                  keySplines="0.4 0 0.6 1; 0.4 0 0.6 1"
                  keyTimes="0;0.5;1"
                />
              </path>

              <g fill="#FFD93D" filter="url(#glow)">
                <path
                  d="M 200 125 L 204 135 L 215 135 L 206 142 L 210 152 L 200 145 L 190 152 L 194 142 L 185 135 L 196 135 Z"
                  opacity="0.9"
                >
                  <animate
                    attributeName="opacity"
                    values="0.7;1;0.7"
                    dur="1.2s"
                    repeatCount="indefinite"
                  />
                </path>
              </g>

              <circle
                cx="200"
                cy="200"
                r="85"
                fill="none"
                stroke="#FF8C42"
                strokeWidth="2"
                opacity="0.4"
                strokeDasharray="5,5"
              >
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 200 200"
                  to="360 200 200"
                  dur="30s"
                  repeatCount="indefinite"
                />
              </circle>

              <text
                x="200"
                y="315"
                fontFamily="'Montserrat', 'Arial Black', sans-serif"
                fontSize="42"
                fontWeight="900"
                fill="#FF6B35"
                textAnchor="middle"
                letterSpacing="2"
              >
                LIGHTWATCH
              </text>

              <text
                x="200"
                y="340"
                fontFamily="'Arial', sans-serif"
                fontSize="13"
                fontWeight="600"
                fill="#FF8C42"
                textAnchor="middle"
                letterSpacing="3"
                opacity="0.9"
              >
                POWERING EXCELLENCE
              </text>

              <line
                x1="120"
                y1="345"
                x2="280"
                y2="345"
                stroke="url(#boltGradient)"
                strokeWidth="2"
                opacity="0.6"
              />
            </svg>
          </div>

          <ul className="flex flex-row gap-4 text-[#c02428] font-medium items-center">
            <li className="cursor-pointer hover:text-black">
              <Link to="/about" className="items-center gap-1">
                <span >About</span>
                <span>LW</span>
                <i className="bi bi-chevron-compact-down"></i>
              </Link>
            </li>

            <li className="cursor-pointer hover:text-black"> 
                <Link to="/media" className="items-center gap-1">
              <span>Media</span>
              <i className="bi bi-chevron-compact-down"></i>
              </Link>
            </li>

            <li className="cursor-pointer hover:text-black">
                <Link to="" className="items-center gap-1"></Link>
              <span>Metering</span>
              <i className="bi bi-chevron-compact-down"></i>
            </li>

            <li className="cursor-pointer hover:text-black">Marketing
                <Link to="" ></Link>
            </li>

            <li className="cursor-pointer hover:text-black">
                <Link to="" className=""></Link>
              <span>Customer</span>
              <span>Services</span>
              <i className="bi bi-chevron-compact-down"></i>
            </li>

            <li className="cursor-pointer hover:text-black">
                <Link to="" className="items-center gap-1"></Link>
              <span>Payments </span>
              <span>Center</span>
              <i className="bi bi-chevron-compact-down"></i>
            </li>

            <li className="cursor-pointer hover:text-black" >
                <Link to="" className="items-center gap-1"></Link>
              <span>Live </span>
              <span>Update</span>
              <i className="bi bi-chevron-compact-down"></i>
            </li>
          </ul>

          <div className="flex flex-row gap-3 items-center ml-2">
            <button
              className="bg-yellow-400 text-black px-6 py-2 rounded-full font-semibold hover:bg-yellow-500
             hover: transition-transform duration-500 ease-in-out hover:scale-110 active:scale-105 cursor-grab "
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
