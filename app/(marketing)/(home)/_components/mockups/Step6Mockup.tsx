import { motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";

const MastercardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="16" viewBox="0 0 24 16" fill="none">
        <path d="M22 0H2C0.89543 0 0 0.89543 0 2V14C0 15.1046 0.89543 16 2 16H22C23.1046 16 24 15.1046 24 14V2C24 0.89543 23.1046 0 22 0Z" fill="#252525" />
        <path d="M9 13C11.7614 13 14 10.7614 14 8C14 5.23858 11.7614 3 9 3C6.23858 3 4 5.23858 4 8C4 10.7614 6.23858 13 9 13Z" fill="#EB001B" />
        <path d="M15 13C17.7614 13 20 10.7614 20 8C20 5.23858 17.7614 3 15 3C12.2386 3 10 5.23858 10 8C10 10.7614 12.2386 13 15 13Z" fill="#F79E1B" />
        <path fillRule="evenodd" clipRule="evenodd" d="M12 3.99951C13.2144 4.91172 14 6.36406 14 7.99988C14 9.6357 13.2144 11.088 12 12.0002C10.7856 11.088 10 9.6357 10 7.99988C10 6.36406 10.7856 4.91172 12 3.99951Z" fill="#FF5F00" />
    </svg>
);

const VisaIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="16" viewBox="0 0 24 16" fill="none">
        <g clipPath="url(#clip0_visa)">
            <path d="M21.75 0.25H2.25C1.14543 0.25 0.25 1.14543 0.25 2.25V13.75C0.25 14.8546 1.14543 15.75 2.25 15.75H21.75C22.8546 15.75 23.75 14.8546 23.75 13.75V2.25C23.75 1.14543 22.8546 0.25 21.75 0.25Z" fill="white" stroke="black" strokeOpacity="0.2" strokeWidth="0.5" />
            <path d="M2.78773 5.91444C2.26459 5.62751 1.66754 5.39674 1 5.23659L1.028 5.11188H3.76498C4.13596 5.12489 4.43699 5.23651 4.53495 5.63071L5.12977 8.46659L5.31198 9.32073L6.97797 5.11188H8.77679L6.10288 11.2775H4.30397L2.78773 5.91444ZM10.1 11.2841H8.39883L9.46285 5.11188H11.1639L10.1 11.2841ZM16.2668 5.26277L16.0354 6.59559L15.8816 6.53004C15.5737 6.40525 15.1674 6.28054 14.6144 6.29371C13.9427 6.29371 13.6415 6.56277 13.6345 6.82546C13.6345 7.11441 13.9989 7.30484 14.5939 7.58725C15.574 8.02719 16.0286 8.56557 16.0218 9.26819C16.0081 10.5486 14.846 11.3761 13.0611 11.3761C12.2979 11.3694 11.5628 11.2181 11.1638 11.0476L11.4019 9.66205L11.6259 9.76066C12.1789 9.99071 12.5428 10.089 13.222 10.089C13.7118 10.089 14.2369 9.89838 14.2436 9.48488C14.2436 9.21565 14.0199 9.01851 13.3617 8.71646C12.7178 8.42087 11.8568 7.92848 11.8708 7.04198C11.8781 5.84042 13.0611 5 14.741 5C15.399 5 15.9312 5.13789 16.2668 5.26277ZM18.5278 9.09749H19.9417C19.8718 8.78889 19.5496 7.31147 19.5496 7.31147L19.4307 6.77964C19.3467 7.00943 19.1999 7.38373 19.2069 7.37056C19.2069 7.37056 18.6678 8.7429 18.5278 9.09749ZM20.6276 5.11188L22 11.284H20.4249C20.4249 11.284 20.2708 10.5748 20.2219 10.3581H18.0378C17.9746 10.5222 17.6808 11.284 17.6808 11.284H15.8958L18.4226 5.62399C18.5977 5.22342 18.906 5.11188 19.3118 5.11188H20.6276Z" fill="#1434CB" />
        </g>
        <defs>
            <clipPath id="clip0_visa">
                <rect width="24" height="16" fill="white" />
            </clipPath>
        </defs>
    </svg>
);

const AmexIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="16" viewBox="0 0 24 16" fill="none">
        <path d="M22 0H2C0.89543 0 0 0.89543 0 2V14C0 15.1046 0.89543 16 2 16H22C23.1046 16 24 15.1046 24 14V2C24 0.89543 23.1046 0 22 0Z" fill="#016FD0" />
        <path fillRule="evenodd" clipRule="evenodd" d="M13.7642 13.3938V7.69238L23.9117 7.70149V9.27638L22.7388 10.5298L23.9117 11.7947V13.403H22.0391L21.0439 12.3048L20.0558 13.4071L13.7642 13.3938Z" fill="#FFFFFE" />
        <path fillRule="evenodd" clipRule="evenodd" d="M14.4419 12.7687V8.31982H18.2142V9.34471H15.6633V10.0404H18.1534V11.0482H15.6633V11.7315H18.2142V12.7687H14.4419Z" fill="#016FD0" />
        <path fillRule="evenodd" clipRule="evenodd" d="M18.1952 12.7689L20.2825 10.5419L18.1951 8.32007H19.8107L21.0862 9.7301L22.3653 8.32007H23.9115V8.35507L21.8686 10.5419L23.9115 12.7057V12.7689H22.3498L21.0516 11.3447L19.7669 12.7689H18.1952Z" fill="#016FD0" />
        <path fillRule="evenodd" clipRule="evenodd" d="M14.2374 2.63184H16.6834L17.5426 4.58269V2.63184H20.5624L21.0832 4.09341L21.6057 2.63184H23.9116V8.33323H11.7251L14.2374 2.63184Z" fill="#FFFFFE" />
        <path fillRule="evenodd" clipRule="evenodd" d="M14.7006 3.25146L12.7266 7.69664H14.0805L14.4529 6.80647H16.4708L16.843 7.69664H18.2306L16.2648 3.25146H14.7006ZM14.8702 5.8089L15.4622 4.39383L16.0538 5.8089H14.8702Z" fill="#016FD0" />
        <path fillRule="evenodd" clipRule="evenodd" d="M18.2122 7.69582V3.25073L20.1153 3.25727L21.0945 5.99L22.0802 3.25073H23.9118V7.69582L22.7332 7.70625V4.6529L21.6206 7.69582H20.5448L19.4092 4.64247V7.69582H18.2122Z" fill="#016FD0" />
    </svg>
);

const DiscoverIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="16" viewBox="0 0 24 16" fill="none">
        <path d="M21.9972 15.7499L21.9994 15.7499C22.9545 15.7581 23.7381 14.9773 23.75 14.0042L23.75 2.0063C23.7462 1.53569 23.5589 1.08617 23.2297 0.756802C22.9014 0.428269 22.4589 0.246149 21.9972 0.250071L2.00064 0.250062C1.54109 0.246149 1.09858 0.428269 0.770279 0.756802C0.441145 1.08617 0.253838 1.53569 0.250008 2.00426L0.25 13.9937C0.253838 14.4643 0.441145 14.9138 0.770279 15.2432C1.09858 15.5717 1.54109 15.7538 2.00277 15.7499H21.9972Z" fill="white" stroke="black" strokeOpacity="0.2" strokeWidth="0.5" />
        <path d="M12.6123 15.9999H21.9971C22.5239 16.0043 23.0309 15.7993 23.4065 15.4299C23.7821 15.0605 23.9955 14.557 23.9999 14.0303V11.6716C20.4561 13.7059 16.6127 15.1668 12.6123 15.9999Z" fill="#F27712" />
        <path d="M12.4137 6.06885C11.5034 6.06885 10.7585 6.79712 10.7585 7.69919C10.7585 8.65919 11.4703 9.37919 12.4137 9.37919C13.3406 9.37919 14.0689 8.65092 14.0689 7.72402C14.0689 6.79712 13.3489 6.06885 12.4137 6.06885Z" fill="#F27712" />
        <path d="M7.50626 8.33643C7.50626 8.94885 7.00143 9.37092 6.27315 9.37092C5.7435 9.37092 5.36281 9.18885 5.04005 8.77505L5.49522 8.38609C5.65246 8.66747 5.91729 8.80816 6.24833 8.80816C6.56281 8.80816 6.78626 8.61781 6.78626 8.36954C6.78626 8.22885 6.72005 8.12126 6.57936 8.0385C6.4251 7.96365 6.26446 7.90271 6.09936 7.85643C5.44557 7.64954 5.22212 7.42609 5.22212 6.98747C5.22212 6.47436 5.70212 6.0854 6.33109 6.0854C6.72833 6.0854 7.08419 6.20954 7.38212 6.44126L7.01798 6.85505C6.87366 6.69683 6.66938 6.60671 6.45522 6.60678C6.15729 6.60678 5.94212 6.75574 5.94212 6.95436C5.94212 7.11988 6.06626 7.21092 6.48005 7.35161C7.27453 7.59988 7.50626 7.83161 7.50626 8.34471V8.33643ZM4.08833 6.15161H4.7835V9.30471H4.08833V6.15161ZM1.85384 9.30471H0.827637V6.15161H1.85384C2.97936 6.15161 3.75729 6.79712 3.75729 7.72402C3.75729 8.19574 3.52557 8.64264 3.12005 8.94057C2.77246 9.18885 2.3835 9.30471 1.84557 9.30471H1.85384ZM2.66488 6.93781C2.43315 6.75574 2.16833 6.68954 1.71315 6.68954H1.52281V8.77505H1.71315C2.16005 8.77505 2.44143 8.6923 2.66488 8.52678C2.90488 8.32816 3.04557 8.03023 3.04557 7.72402C3.04557 7.41781 2.90488 7.12816 2.66488 6.93781Z" fill="black" />
    </svg>
);

const CvcIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="23" height="17" viewBox="0 0 23 17" fill="none">
        <path opacity="0.2" fillRule="evenodd" clipRule="evenodd" d="M14.337 1C13.6146 1.50713 13.025 2.18088 12.6182 2.9642C12.2114 3.74753 11.9993 4.61734 12 5.5C12 6.83 12.472 8.05 13.257 9H3C2.73478 9 2.48043 9.10536 2.29289 9.29289C2.10536 9.48043 2 9.73478 2 10V11C2 11.2652 2.10536 11.5196 2.29289 11.7071C2.48043 11.8946 2.73478 12 3 12H19C19.2652 12 19.5196 11.8946 19.7071 11.7071C19.8946 11.5196 20 11.2652 20 11V10.4C20.7976 9.99172 21.484 9.39559 22 8.663V15C22 15.5304 21.7893 16.0391 21.4142 16.4142C21.0391 16.7893 20.5304 17 20 17H2C1.46957 17 0.960859 16.7893 0.585786 16.4142C0.210714 16.0391 0 15.5304 0 15V3C0 2.46957 0.210714 1.96086 0.585786 1.58579C0.960859 1.21071 1.46957 1 2 1H14.337ZM21.044 1.293C21.283 1.495 21.504 1.717 21.706 1.956C21.5406 1.68594 21.3138 1.45877 21.044 1.293Z" fill="white" />
        <path opacity="0.4" fillRule="evenodd" clipRule="evenodd" d="M12.6 3C12.1267 3.92493 11.9262 4.96542 12.022 6H0V3H12.6Z" fill="white" />
        <path fillRule="evenodd" clipRule="evenodd" d="M17.5 11C16.0413 11 14.6424 10.4205 13.6109 9.38909C12.5795 8.35764 12 6.95869 12 5.5C12 4.04131 12.5795 2.64236 13.6109 1.61091C14.6424 0.579463 16.0413 0 17.5 0C18.9587 0 20.3576 0.579463 21.3891 1.61091C22.4205 2.64236 23 4.04131 23 5.5C23 6.95869 22.4205 8.35764 21.3891 9.38909C20.3576 10.4205 18.9587 11 17.5 11ZM15.316 3.221H14.695L13.179 3.991V4.777L14.381 4.149V7.779H15.324V3.22H15.316V3.221ZM17.123 3.85C17.571 3.85 17.885 4.101 17.885 4.463C17.885 4.856 17.515 5.131 16.981 5.131H16.746V5.799H17.029C17.594 5.799 17.979 6.081 17.979 6.49C17.979 6.883 17.602 7.15 17.068 7.15C16.675 7.15 16.282 7.024 15.874 6.78V7.566C16.314 7.755 16.754 7.857 17.186 7.857C18.215 7.857 18.922 7.331 18.922 6.569C18.922 6.034 18.592 5.602 18.042 5.429C18.514 5.272 18.82 4.856 18.82 4.384C18.82 3.646 18.168 3.143 17.225 3.143C16.7998 3.14762 16.38 3.23845 15.991 3.41V4.18C16.369 3.968 16.754 3.85 17.123 3.85ZM20.517 5.563C21.091 5.563 21.491 5.901 21.491 6.341C21.491 6.804 21.091 7.126 20.517 7.126C20.171 7.126 19.81 7.016 19.441 6.789V7.598C19.826 7.771 20.219 7.858 20.604 7.858C20.808 7.858 20.996 7.826 21.177 7.778C21.5971 7.09822 21.82 6.3151 21.821 5.516L21.806 5.186C21.5138 5.01277 21.1786 4.92543 20.839 4.934C20.6891 4.93346 20.5393 4.94415 20.391 4.966V3.944H21.523C21.4247 3.69245 21.3035 3.45044 21.161 3.221H19.574V5.696C19.8817 5.61331 20.1984 5.56864 20.517 5.563Z" fill="white" />
    </svg>
);

const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, staggerChildren: 0.08 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

// Border color: #319EF6 at 40% opacity → #319EF666
const inputBorder = "border-2 border-[#319EF666]";
const cardBorder = "border-2 border-[#319EF666]";

export function Step6Mockup() {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className={`w-[500px] bg-[#111827] flex flex-col rounded-2xl ${cardBorder} shadow-2xl overflow-hidden font-sans text-white`}
        >
            {/* Header */}
            <motion.div variants={itemVariants} className="flex items-center justify-between px-6 pt-6 pb-4">
                <h3 className="text-xl font-bold text-white">Top Up Wallet</h3>
                <button className="w-8 h-8 flex items-center justify-center rounded-full text-[#FFFFFF] hover:bg-gray-700 transition-all">
                    <X className="w-4 h-4" />
                </button>
            </motion.div>

            <div className="px-6 pb-6 space-y-5">
                {/* Contact Information */}
                <motion.div variants={itemVariants} className="space-y-2">
                    <p className="text-sm font-semibold text-[#FFFFFF]">Contact information</p>
                    <div className="space-y-1.5">
                        <label className="block text-xs text-[#FFFFFF] mb-1.5">Email</label>
                        <div className={`bg-[#1C2533] ${inputBorder} rounded-xl px-4 py-3 text-sm text-[#A6A6A6]`}>
                            00Chukwudaniel@gmail.com
                        </div>
                    </div>
                </motion.div>

                {/* Payment Method */}
                <motion.div variants={itemVariants} className="space-y-3">
                    <p className="text-sm font-semibold text-[#FFFFFF]">Payment method</p>

                    {/* Card Information */}
                    <div className="space-y-1.5">
                        <label className="block text-xs text-[#FFFFFF] mb-1.5">Card information</label>

                        <div className="rounded-xl overflow-hidden border-2 border-[#319EF666]">
                            {/* Card Number Row */}
                            <div className="bg-[#1C2533] px-4 py-3 flex items-center justify-between border-b-2 border-[#319EF666]">
                                <span className="text-sm text-[#A6A6A6]">Enter text</span>
                                <motion.div
                                    className="flex items-center gap-1.5"
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5, duration: 0.4 }}
                                >
                                    <MastercardIcon />
                                    <VisaIcon />
                                    <AmexIcon />
                                    <DiscoverIcon />
                                </motion.div>
                            </div>

                            {/* MM/YY + CVC Row */}
                            <div className="grid grid-cols-2 bg-[#1C2533]">
                                {/* MM/YY */}
                                <div className="px-4 py-3 border-r-2 border-[#319EF666]">
                                    <span className="text-sm text-[#A6A6A6]">MM / YY</span>
                                </div>
                                {/* CVC */}
                                <div className="px-4 py-3 flex items-center justify-between">
                                    <span className="text-sm text-[#A6A6A6]">CVC</span>
                                    <motion.div
                                        animate={{ scale: [1, 1.1, 1] }}
                                        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                                    >
                                        <CvcIcon />
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card Holder Name */}
                    <div className="space-y-1.5">
                        <label className="block text-xs text-[#FFFFFF] mb-1.5">Card Holder Name</label>
                        <div className={`bg-[#1C2533] ${inputBorder} rounded-xl px-4 py-3 text-sm text-[#A6A6A6]`}>
                            Niazi Rahman
                        </div>
                    </div>
                </motion.div>

                {/* Subscribe Button */}
                <motion.div variants={itemVariants}>
                    <Link href="/user-dashboard/dashboard-overview" className="block w-full">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full bg-[#359CF5] hover:bg-blue-500 text-white font-semibold py-3.5 rounded-xl transition-colors shadow-lg shadow-blue-500/20 text-sm"
                        >
                            Subscribe
                        </motion.button>
                    </Link>
                </motion.div>
            </div>
        </motion.div>
    );
}
