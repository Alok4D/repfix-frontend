"use client";

import { motion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";

interface TopUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (amount: number) => void;
}

const MastercardIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="16"
    viewBox="0 0 24 16"
    fill="none"
  >
    <path
      d="M22 0H2C0.89543 0 0 0.89543 0 2V14C0 15.1046 0.89543 16 2 16H22C23.1046 16 24 15.1046 24 14V2C24 0.89543 23.1046 0 22 0Z"
      fill="#252525"
    />
    <path
      d="M9 13C11.7614 13 14 10.7614 14 8C14 5.23858 11.7614 3 9 3C6.23858 3 4 5.23858 4 8C4 10.7614 6.23858 13 9 13Z"
      fill="#EB001B"
    />
    <path
      d="M15 13C17.7614 13 20 10.7614 20 8C20 5.23858 17.7614 3 15 3C12.2386 3 10 5.23858 10 8C10 10.7614 12.2386 13 15 13Z"
      fill="#F79E1B"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M12 4C13.2144 4.91221 14 6.36455 14 8.00037C14 9.63618 13.2144 11.0885 12 12.0007C10.7856 11.0885 10 9.63618 10 8.00037C10 6.36455 10.7856 4.91221 12 4Z"
      fill="#FF5F00"
    />
  </svg>
);

const VisaIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="16"
    viewBox="0 0 24 16"
    fill="none"
  >
    <g clip-path="url(#clip0_4177_7547)">
      <path
        d="M21.75 0.25H2.25C1.14543 0.25 0.25 1.14543 0.25 2.25V13.75C0.25 14.8546 1.14543 15.75 2.25 15.75H21.75C22.8546 15.75 23.75 14.8546 23.75 13.75V2.25C23.75 1.14543 22.8546 0.25 21.75 0.25Z"
        fill="white"
        stroke="black"
        stroke-opacity="0.2"
        stroke-width="0.5"
      />
      <path
        d="M2.78773 5.91444C2.26459 5.62751 1.66754 5.39674 1 5.23659L1.028 5.11188H3.76498C4.13596 5.12489 4.43699 5.23651 4.53495 5.63071L5.12977 8.46659L5.31198 9.32073L6.97797 5.11188H8.77679L6.10288 11.2775H4.30397L2.78773 5.91444ZM10.1 11.2841H8.39883L9.46285 5.11188H11.1639L10.1 11.2841ZM16.2668 5.26277L16.0354 6.59559L15.8816 6.53004C15.5737 6.40525 15.1674 6.28054 14.6144 6.29371C13.9427 6.29371 13.6415 6.56277 13.6345 6.82546C13.6345 7.11441 13.9989 7.30484 14.5939 7.58725C15.574 8.02719 16.0286 8.56557 16.0218 9.26819C16.0081 10.5486 14.846 11.3761 13.0611 11.3761C12.2979 11.3694 11.5628 11.2181 11.1638 11.0476L11.4019 9.66205L11.6259 9.76066C12.1789 9.99071 12.5428 10.089 13.222 10.089C13.7118 10.089 14.2369 9.89838 14.2436 9.48488C14.2436 9.21565 14.0199 9.01851 13.3617 8.71646C12.7178 8.42087 11.8568 7.92848 11.8708 7.04198C11.8781 5.84042 13.0611 5 14.741 5C15.399 5 15.9312 5.13789 16.2668 5.26277ZM18.5278 9.09749H19.9417C19.8718 8.78889 19.5496 7.31147 19.5496 7.31147L19.4307 6.77964C19.3467 7.00943 19.1999 7.38373 19.2069 7.37056C19.2069 7.37056 18.6678 8.7429 18.5278 9.09749ZM20.6276 5.11188L22 11.284H20.4249C20.4249 11.284 20.2708 10.5748 20.2219 10.3581H18.0378C17.9746 10.5222 17.6808 11.284 17.6808 11.284H15.8958L18.4226 5.62399C18.5977 5.22342 18.906 5.11188 19.3118 5.11188H20.6276Z"
        fill="#1434CB"
      />
    </g>
    <defs>
      <clipPath id="clip0_4177_7547">
        <rect width="24" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const AmexIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="16"
    viewBox="0 0 24 16"
    fill="none"
  >
    <path
      d="M22 0H2C0.89543 0 0 0.89543 0 2V14C0 15.1046 0.89543 16 2 16H22C23.1046 16 24 15.1046 24 14V2C24 0.89543 23.1046 0 22 0Z"
      fill="#016FD0"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M13.7637 13.3948V7.69336L23.9112 7.70246V9.27736L22.7383 10.5308L23.9112 11.7956V13.4039H22.0386L21.0434 12.3058L20.0553 13.4081L13.7637 13.3948Z"
      fill="#FFFFFE"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M14.4414 12.7692V8.32031H18.2137V9.3452H15.6628V10.0409H18.1529V11.0487H15.6628V11.732H18.2137V12.7692H14.4414Z"
      fill="#016FD0"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M18.1954 12.7691L20.2827 10.5421L18.1953 8.32031H19.811L21.0865 9.73035L22.3656 8.32031H23.9117V8.35532L21.8689 10.5421L23.9117 12.706V12.7691H22.35L21.0519 11.3449L19.7671 12.7691H18.1954Z"
      fill="#016FD0"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M14.2369 2.63281H16.6829L17.5421 4.58366V2.63281H20.5619L21.0827 4.09438L21.6052 2.63281H23.9111V8.3342H11.7246L14.2369 2.63281Z"
      fill="#FFFFFE"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M14.7006 3.25L12.7266 7.69517H14.0805L14.4529 6.80501H16.4708L16.843 7.69517H18.2306L16.2648 3.25H14.7006ZM14.8702 5.80744L15.4622 4.39236L16.0538 5.80744H14.8702Z"
      fill="#016FD0"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M18.2119 7.69508V3.25L20.115 3.25654L21.0943 5.98927L22.0799 3.25H23.9115V7.69508L22.7329 7.70551V4.65217L21.6204 7.69508H20.5446L19.4089 4.64174V7.69508H18.2119Z"
      fill="#016FD0"
    />
  </svg>
);

const DiscoverIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="16"
    viewBox="0 0 24 16"
    fill="none"
  >
    <path
      d="M21.9972 15.7499L21.9994 15.7499C22.9545 15.7581 23.7381 14.9773 23.75 14.0042L23.75 2.0063C23.7462 1.53569 23.5589 1.08617 23.2297 0.756802C22.9014 0.428269 22.4589 0.246149 21.9972 0.250071L2.00064 0.250062C1.54109 0.246149 1.09858 0.428269 0.770279 0.756802C0.441145 1.08617 0.253838 1.53569 0.250008 2.00426L0.25 13.9937C0.253838 14.4643 0.441145 14.9138 0.770279 15.2432C1.09858 15.5717 1.54109 15.7538 2.00277 15.7499H21.9972ZM21.9962 16.2499C21.9958 16.2499 21.9955 16.2499 21.9951 16.2499L21.9972 16.2499H21.9962Z"
      fill="white"
      stroke="black"
      stroke-opacity="0.2"
      stroke-width="0.5"
    />
    <path
      d="M12.6123 16.0002H21.9971C22.5239 16.0046 23.0309 15.7995 23.4065 15.4301C23.7821 15.0607 23.9955 14.5573 23.9999 14.0305V11.6719C20.4561 13.7062 16.6127 15.167 12.6123 16.0002Z"
      fill="#F27712"
    />
    <path
      d="M23.172 9.29595H22.3196L21.3596 8.02974H21.2685V9.29595H20.5734V6.15112H21.5996C22.4023 6.15112 22.8658 6.48215 22.8658 7.07801C22.8658 7.56629 22.5761 7.88077 22.0547 7.98008L23.172 9.29595ZM22.1458 7.10284C22.1458 6.79663 21.914 6.63939 21.4837 6.63939H21.2685V7.59112H21.4671C21.914 7.59112 22.1458 7.4256 22.1458 7.10284ZM18.1403 6.15112H20.1099V6.68077H18.8354V7.38422H20.0603V7.92215H18.8354V8.77457H20.1099V9.30422H18.1403V6.15112ZM15.9058 9.3787L14.3996 6.14284H15.1609L16.1127 8.26146L17.0727 6.14284H17.8175L16.2947 9.3787H15.9223H15.9058ZM9.60784 9.37043C8.54853 9.37043 7.72094 8.65043 7.72094 7.71526C7.72094 6.80491 8.56508 6.06836 9.62439 6.06836C9.92232 6.06836 10.1706 6.12629 10.4768 6.2587V6.98698C10.2449 6.75916 9.93291 6.63139 9.60784 6.63112C8.94577 6.63112 8.44094 7.11112 8.44094 7.71526C8.44094 8.3525 8.93749 8.80767 9.64094 8.80767C9.95542 8.80767 10.1954 8.70836 10.4768 8.46008V9.18836C10.1623 9.32077 9.89749 9.37043 9.60784 9.37043ZM7.50577 8.33595C7.50577 8.94836 7.00094 9.37043 6.27267 9.37043C5.74301 9.37043 5.36232 9.18836 5.03956 8.77457L5.49473 8.3856C5.65198 8.66698 5.9168 8.80767 6.24784 8.80767C6.56232 8.80767 6.78577 8.61732 6.78577 8.36905C6.78577 8.22836 6.71956 8.12077 6.57887 8.03801C6.42461 7.96316 6.26397 7.90223 6.09887 7.85595C5.44508 7.64905 5.22163 7.4256 5.22163 6.98698C5.22163 6.47388 5.70163 6.08491 6.3306 6.08491C6.72784 6.08491 7.0837 6.20905 7.38163 6.44077L7.01749 6.85457C6.87317 6.69635 6.66889 6.60622 6.45473 6.60629C6.1568 6.60629 5.94163 6.75526 5.94163 6.95388C5.94163 7.11939 6.06577 7.21043 6.47956 7.35112C7.27404 7.59939 7.50577 7.83112 7.50577 8.34422V8.33595ZM4.08784 6.15112H4.78301V9.30422H4.08784V6.15112ZM1.85336 9.30422H0.827148V6.15112H1.85336C2.97887 6.15112 3.7568 6.79664 3.7568 7.72353C3.7568 8.19526 3.52508 8.64215 3.11956 8.94008C2.77198 9.18836 2.38301 9.30422 1.84508 9.30422H1.85336ZM2.66439 6.93733C2.43267 6.75526 2.16784 6.68905 1.71267 6.68905H1.52232V8.77457H1.71267C2.15956 8.77457 2.44094 8.69181 2.66439 8.52629C2.90439 8.32767 3.04508 8.02974 3.04508 7.72353C3.04508 7.41732 2.90439 7.12767 2.66439 6.93733Z"
      fill="black"
    />
    <path
      d="M12.414 6.06836C11.5036 6.06836 10.7588 6.79664 10.7588 7.6987C10.7588 8.6587 11.4705 9.3787 12.414 9.3787C13.3409 9.3787 14.0691 8.65043 14.0691 7.72353C14.0691 6.79664 13.3491 6.06836 12.414 6.06836Z"
      fill="#F27712"
    />
  </svg>
);

const TopUpModal = ({ isOpen, onClose, onSuccess }: TopUpModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-2xl"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="relative w-full max-w-[520px] bg-white/5 border border-white/10 rounded-2xl shadow-2xl p-8 overflow-hidden backdrop-blur-md"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-white">Top Up Wallet</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="space-y-6">
          {/* Contact Information */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-200">
              Contact information
            </h3>
            <div className="space-y-1.5">
              <label className="text-[11px] font-medium text-slate-500">
                Email
              </label>
              <input
                type="email"
                placeholder="00Chukwudaniel@gmail.com"
                className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-sm text-slate-300 focus:outline-none focus:border-blue-500/50 placeholder:text-slate-600"
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-200">
              Payment method
            </h3>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-slate-500">
                  Card information
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Enter text"
                    className="w-full bg-white/5 border border-white/10 rounded-t-lg py-3 px-4 text-sm text-slate-300 focus:outline-none focus:border-blue-500/50 placeholder:text-slate-600"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-2 items-center">
                    <MastercardIcon />
                    <VisaIcon />
                    <AmexIcon />
                    <DiscoverIcon />
                  </div>
                </div>
                <div className="flex bg-white/5 border-x border-b border-white/10 rounded-b-lg">
                  <input
                    type="text"
                    placeholder="MM / YY"
                    className="w-1/2 bg-transparent py-3 px-4 text-sm text-slate-300 focus:outline-none border-r border-white/10 placeholder:text-slate-600"
                  />
                  <div className="w-1/2 relative">
                    <input
                      type="text"
                      placeholder="CVC"
                      className="w-full bg-transparent py-3 px-4 text-sm text-slate-300 focus:outline-none placeholder:text-slate-600"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <svg
                        width="24"
                        height="15"
                        viewBox="0 0 24 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect
                          width="24"
                          height="15"
                          rx="3"
                          fill="#64748B"
                          fillOpacity="0.4"
                        />
                        <circle
                          cx="18"
                          cy="7.5"
                          r="3.5"
                          stroke="white"
                          strokeWidth="1"
                        />
                        <path
                          d="M6 4H14"
                          stroke="white"
                          strokeWidth="1"
                          strokeLinecap="round"
                        />
                        <path
                          d="M6 7H12"
                          stroke="white"
                          strokeWidth="1"
                          strokeLinecap="round"
                        />
                        <path
                          d="M6 10H10"
                          stroke="white"
                          strokeWidth="1"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-slate-500">
                  Card Holder Name
                </label>
                <input
                  type="text"
                  placeholder="Niazi Rahman"
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-sm text-slate-300 focus:outline-none focus:border-blue-500/50 placeholder:text-slate-600"
                />
              </div>
            </div>
          </div>

          {/* Country or region */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-200">
              Country or region
            </h3>
            <div className="space-y-2">
              <div className="relative">
                <select className="w-full bg-white/5 border border-white/10 rounded-t-lg py-3 px-4 text-sm text-slate-300 focus:outline-none appearance-none cursor-pointer">
                  <option>Nigeria</option>
                </select>
                <ChevronDown
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                  size={16}
                />
              </div>
              <div className="space-y-0 group border border-white/10 rounded-b-lg overflow-hidden divide-y divide-white/10">
                <input
                  type="text"
                  placeholder="Address line 1"
                  className="w-full bg-white/5 py-3 px-4 text-sm text-slate-300 focus:outline-none placeholder:text-slate-600"
                />
                <input
                  type="text"
                  placeholder="Address line 2"
                  className="w-full bg-white/5 py-3 px-4 text-sm text-slate-300 focus:outline-none placeholder:text-slate-600"
                />
                <input
                  type="text"
                  placeholder="Suburb"
                  className="w-full bg-white/5 py-3 px-4 text-sm text-slate-300 focus:outline-none placeholder:text-slate-600"
                />
                <div className="flex divide-x divide-white/10">
                  <input
                    type="text"
                    placeholder="City"
                    className="w-1/2 bg-white/5 py-3 px-4 text-sm text-slate-300 focus:outline-none placeholder:text-slate-600"
                  />
                  <input
                    type="text"
                    placeholder="Postal code"
                    className="w-1/2 bg-white/5 py-3 px-4 text-sm text-slate-300 focus:outline-none placeholder:text-slate-600"
                  />
                </div>
                <div className="relative bg-white/5">
                  <select className="w-full bg-transparent py-3 px-4 text-sm text-slate-300 focus:outline-none appearance-none cursor-pointer">
                    <option>State</option>
                  </select>
                  <ChevronDown
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                    size={16}
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSuccess(500)}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-500/20 active:scale-95 mt-4"
          >
            Subscribe
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default TopUpModal;
