import { useState } from "react";

function FourthSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="mt-8">
      <div className="flex flex-row items-start justify-center gap-20">
        <div className="flex flex-col gap-3 text-start items-start">
          <h1 className="bg-red-800 text-white font-light text-[20px] py-1 px-2 rounded-2xl">
            FAQs
          </h1>
          <h1 className="text-3xl font-bold">
            Frequently Asked <br /> Questions
          </h1>
          <p className="text-gray-500 leading-normal font-medium">
            We have compiled questions to provide <br />
            you with information and enhance your <br />
            overall experience
          </p>
          <button className="text-white bg-red-800 px-4 py-2 rounded-2xl hover:bg-red-400">
            Ask Something Else
          </button>
        </div>

        <div className="flex flex-col gap-6">
          <div
            className={`flex flex-col gap-4 border border-slate-700 p-6 rounded-2xl transition-all duration-300 ${
              openIndex === 0 ? "min-h-[250px]" : "min-h-[80px]"
            }`}
          >
            <div
              className="flex flex-row justify-between cursor-pointer"
              onClick={() => toggle(0)}
            >
              <h1 className="text-black text-[20px] font-black">
                What is LIGHTWATCH?
              </h1>
              <i
                className={`bi text-2xl ${
                  openIndex === 0
                    ? "bi-chevron-compact-up"
                    : "bi-chevron-compact-down"
                }`}
              ></i>
            </div>

            {openIndex === 0 && (
              <p className="font-stretch-condensed text-gray-500">
                LIGHTWATCH is an online platform that enables users in Nigeria
                to purchase prepaid and <br />
                postpaid meter units from Nigerian electricity distribution
                companies (DisCos) like <br />
                AEDC, JED, EKEDC, IBEDC, IKEDC, EEDC, KAEDCO, KEDCO, and PHED.
                As a sub-brand <br />
                of Gate Africa Limited, Lightwatch also supports airtime, mobile
                data, messaging, and <br />
                electricity payments across Nigeria.
              </p>
            )}
          </div>

          <div
            className={`flex flex-col gap-4 border border-slate-700 p-6 rounded-2xl transition-all duration-300 ${
              openIndex === 1 ? "min-h-[250px]" : "min-h-[80px]"
            }`}
          >
            <div
              className="flex flex-row justify-between cursor-pointer"
              onClick={() => toggle(1)}
            >
              <h1 className="text-black text-[20px] font-black">
                How do I use LIGHTWATCH?
              </h1>
              <i
                className={`bi text-2xl ${
                  openIndex === 1
                    ? "bi-chevron-compact-up"
                    : "bi-chevron-compact-down"
                }`}
              ></i>
            </div>

            {openIndex === 1 && (
              <p className="font-stretch-condensed text-gray-500">
                Using LIGHTWATCH is simple! Visit www.lightWatch.ng, select your
                electricity provider (DisCo), <br />
                choose prepaid or postpaid, enter your meter number, and
                complete your payment with <br />
                the available options. Once your payment is processed, your
                meter units will be credited <br />
                immediately.
              </p>
            )}
          </div>

          <div
            className={`flex flex-col gap-4 border border-slate-700 p-6 rounded-2xl transition-all duration-300 ${
              openIndex === 2 ? "min-h-[200px]" : "min-h-[80px]"
            }`}
          >
            <div
              className="flex flex-row justify-between cursor-pointer"
              onClick={() => toggle(2)}
            >
              <h1 className="text-black text-[20px] font-black">
                What distribution companies (DisCos) are available?
              </h1>
              <i
                className={`bi text-2xl ${
                  openIndex === 2
                    ? "bi-chevron-compact-up"
                    : "bi-chevron-compact-down"
                }`}
              ></i>
            </div>

            {openIndex === 2 && (
              <p className="font-stretch-condensed text-gray-500">
                LIGHTWATCH supports meter unit purchases for Nigerian DisCos
                including AEDC, JED, <br />
                EKEDC, IBEDC, IKEDC, EEDC, KAEDCO, KEDCO, and PHED.
              </p>
            )}
          </div>

          <div
            className={`flex flex-col gap-4 border border-slate-700 p-6 rounded-2xl transition-all duration-300 ${
              openIndex === 3 ? "min-h-[200px]" : "min-h-[80px]"
            }`}
          >
            <div
              className="flex flex-row justify-between cursor-pointer"
              onClick={() => toggle(3)}
            >
              <h1 className="text-black text-[20px] font-black">
                What payment options does LIGHTWATCH offer?
              </h1>
              <i
                className={`bi text-2xl ${
                  openIndex === 3
                    ? "bi-chevron-compact-up"
                    : "bi-chevron-compact-down"
                }`}
              ></i>
            </div>

            {openIndex === 3 && (
              <p className="font-stretch-condensed text-gray-500">
                LIGHTWATCH provides multiple payment options for convenience,
                including debit/credit <br />
                card payments, bank transfers, and mobile money wallets.
              </p>
            )}
          </div>

          <div
            className={`flex flex-col gap-4 border border-slate-700 p-6 rounded-2xl transition-all duration-300 ${
              openIndex === 4 ? "min-h-[250px]" : "min-h-[80px]"
            }`}
          >
            <div
              className="flex flex-row justify-between cursor-pointer"
              onClick={() => toggle(4)}
            >
              <h1 className="text-black text-[20px] font-black">
                Is LIGHTWATCH Secure?
              </h1>
              <i
                className={`bi text-2xl ${
                  openIndex === 4
                    ? "bi-chevron-compact-up"
                    : "bi-chevron-compact-down"
                }`}
              ></i>
            </div>

            {openIndex === 4 && (
              <p className="font-stretch-condensed text-gray-500">
                Yes, LightNG ensures the safety of your data and transactions
                through industry- <br />
                standard encryption and advanced security measures to protect
                your personal and <br /> payment information. LIGHTWATCH is NDPR
                Act 2025 compliant.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FourthSection;
