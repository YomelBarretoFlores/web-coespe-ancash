export function LogoCloud() {
    const logos = [
        { name: "INEI", width: 100 },
        { name: "UNASAM", width: 120 },
        { name: "GORE ANCASH", width: 100 },
        { name: "COESPE NACIONAL", width: 100 },
        { name: "MUNICIPALIDAD HUARAZ", width: 100 },
        { name: "SUNEDU", width: 90 },
    ];

    return (
        <div className="bg-white">
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12 sm:py-16 border-x border-b border-gray-200">
                <div className="text-center mb-8 text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Nuestros Aliados Estratégicos
                </div>


                <div className="hidden lg:grid mx-auto max-w-lg grid-cols-4 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-6">
                    {logos.map((logo) => (
                        <div
                            key={logo.name}
                            className="col-span-2 flex justify-center grayscale opacity-70 hover:opacity-100 transition-opacity max-h-12 w-full object-contain lg:col-span-1 text-sm font-bold text-gray-600 text-center"
                        >
                            {logo.name}
                        </div>
                    ))}
                </div>


                <div className="lg:hidden flex overflow-hidden w-full mask-gradient">
                    <div className="flex animate-scroll gap-12 w-max">

                        {[...logos, ...logos, ...logos].map((logo, index) => (
                            <div
                                key={`${logo.name}-${index}`}
                                className="flex justify-center items-center grayscale opacity-70 max-h-12 w-[150px] object-contain text-sm font-bold text-gray-600 text-center shrink-0"
                            >
                                {logo.name}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
