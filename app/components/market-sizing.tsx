export function MarketSizing() {
  const marketData = [
    {
      segment: "AI in Robotics",
      size2025: "$6.19 - $20.82",
      size2032: "$32.26 - $149.34",
      cagr: "22.16% - 32.5%",
      keyDrivers: "Industrial Automation, Labor Shortages, Technological Advancements"
    },
    {
      segment: "Edge AI",
      size2025: "$11.8 - $25.65",
      size2032: "$109.4 - $269.82",
      cagr: "21.04% - 36.9%",
      keyDrivers: "Real-Time Processing Needs, 5G Rollout, IoT Data Volume Growth"
    },
    {
      segment: "IoT Security",
      size2025: "$28.3 - $43.44",
      size2032: "$106.4 - $275.47",
      cagr: "18.4% - 30.2%",
      keyDrivers: "Proliferation of Connected Devices, Escalating Cyber Threats, Regulatory Compliance"
    },
    {
      segment: "Converged TAM Estimate",
      size2025: "$46.29 - $89.91",
      size2032: "$408.15 - $694.63",
      cagr: "~24% (Blended)",
      keyDrivers: "Synergy of Autonomy, Intelligence, and Secure Connectivity"
    }
  ];

  return (
    <section id="market-sizing" className="py-24 px-8 lg:px-16 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-white text-4xl lg:text-5xl font-bold mb-6">
            Market Sizing and Growth Trajectories
          </h2>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto">
            Establishing the Total Addressable Market (TAM) for AI-native operating systems
          </p>
        </div>

        {/* Table Container */}
        <div className="bg-gradient-to-br from-slate-900/80 to-gray-900/80 rounded-3xl overflow-hidden border border-slate-700/50 shadow-2xl backdrop-blur-sm">
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Header */}
              <thead className="bg-gradient-to-r from-slate-800/60 to-slate-700/60 backdrop-blur-sm">
                <tr>
                  <th className="px-8 py-6 text-left text-sm font-semibold text-slate-100 border-r border-slate-600/30">
                    Market Segment
                  </th>
                  <th className="px-8 py-6 text-left text-sm font-semibold text-slate-100 border-r border-slate-600/30">
                    2025 Estimated Size (USD Billion)
                  </th>
                  <th className="px-8 py-6 text-left text-sm font-semibold text-slate-100 border-r border-slate-600/30">
                    2032 Projected Size (USD Billion)
                  </th>
                  <th className="px-8 py-6 text-left text-sm font-semibold text-slate-100 border-r border-slate-600/30">
                    Forecast Period CAGR (%)
                  </th>
                  <th className="px-8 py-6 text-left text-sm font-semibold text-slate-100">
                    Key Drivers
                  </th>
                </tr>
              </thead>
              
              {/* Body */}
              <tbody className="bg-slate-900/40 divide-y divide-slate-700/30">
                {marketData.map((row, index) => (
                  <tr key={index} className={index === marketData.length - 1 ? "bg-gradient-to-r from-blue-900/30 to-indigo-900/30 font-semibold border-t border-blue-500/50" : "hover:bg-slate-800/40 transition-all duration-300"}>
                    <td className="px-8 py-6 text-sm text-slate-200 border-r border-slate-600/20 font-medium">
                      {row.segment}
                    </td>
                    <td className="px-8 py-6 text-sm text-slate-300 border-r border-slate-600/20">
                      <span className="text-emerald-400 font-semibold bg-emerald-500/10 px-3 py-1 rounded-full text-xs">{row.size2025}</span>
                    </td>
                    <td className="px-8 py-6 text-sm text-slate-300 border-r border-slate-600/20">
                      <span className="text-cyan-400 font-semibold bg-cyan-500/10 px-3 py-1 rounded-full text-xs">{row.size2032}</span>
                    </td>
                    <td className="px-8 py-6 text-sm text-slate-300 border-r border-slate-600/20">
                      <span className="text-amber-400 font-semibold bg-amber-500/10 px-3 py-1 rounded-full text-xs">{row.cagr}</span>
                    </td>
                    <td className="px-8 py-6 text-sm text-slate-400 leading-relaxed">
                      {row.keyDrivers}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Note */}
        <div className="mt-8 p-8 bg-gradient-to-r from-slate-800/40 to-slate-700/40 rounded-3xl border border-slate-600/30 backdrop-blur-sm">
          <div className="flex items-start">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-xl flex items-center justify-center mr-4 mt-0.5 flex-shrink-0">
              <span className="text-blue-400 text-lg">ℹ</span>
            </div>
            <div>
              <h4 className="text-slate-100 text-lg font-semibold mb-2">Analytical Note</h4>
              <p className="text-slate-300 text-sm leading-relaxed">
                The Converged TAM Estimate is an analytical synthesis representing the overlapping 
                market opportunities across AI in Robotics, Edge AI, and IoT Security sectors, accounting for potential 
                market synergies and cross-sector growth drivers.
              </p>
            </div>
          </div>
        </div>

        {/* Key Insights */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:from-emerald-500/20 group-hover:to-teal-500/20 transition-all duration-500 group-hover:scale-105">
              <span className="text-3xl group-hover:scale-110 transition-transform duration-300">📈</span>
            </div>
            <h3 className="text-slate-100 text-xl font-semibold mb-4 group-hover:text-emerald-400 transition-colors duration-300">Massive Growth Potential</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Combined TAM projected to reach <span className="text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-1 rounded">$408-695 billion</span> by 2032, representing <span className="text-amber-400 font-semibold bg-amber-500/10 px-2 py-1 rounded">24% blended CAGR</span>.
            </p>
          </div>
          
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:from-cyan-500/20 group-hover:to-blue-500/20 transition-all duration-500 group-hover:scale-105">
              <span className="text-3xl group-hover:scale-110 transition-transform duration-300">🎯</span>
            </div>
            <h3 className="text-slate-100 text-xl font-semibold mb-4 group-hover:text-cyan-400 transition-colors duration-300">Strategic Focus Areas</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              <span className="text-cyan-400 font-semibold bg-cyan-500/10 px-2 py-1 rounded">Edge AI</span> and <span className="text-indigo-400 font-semibold bg-indigo-500/10 px-2 py-1 rounded">IoT Security</span> show the highest growth rates, making them prime targets for AI-native OS.
            </p>
          </div>
          
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:from-violet-500/20 group-hover:to-purple-500/20 transition-all duration-500 group-hover:scale-105">
              <span className="text-3xl group-hover:scale-110 transition-transform duration-300">🔗</span>
            </div>
            <h3 className="text-slate-100 text-xl font-semibold mb-4 group-hover:text-violet-400 transition-colors duration-300">Market Synergies</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Convergence of <span className="text-orange-400 font-semibold bg-orange-500/10 px-2 py-1 rounded">robotics</span>, <span className="text-cyan-400 font-semibold bg-cyan-500/10 px-2 py-1 rounded">edge computing</span>, and <span className="text-rose-400 font-semibold bg-rose-500/10 px-2 py-1 rounded">security</span> creates unique opportunities for integrated solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
