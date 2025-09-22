export function CompetitiveAnalysis() {
  const platforms = [
    "Orbexa OS",
    "ROS 2 (on Linux)",
    "BlackBerry QNX",
    "NVIDIA Jetson Linux",
    "Ubuntu Core",
    "Yocto Project",
    "AWS Greengrass"
  ];

  const combinedTableData = [
    {
      feature: "Architecture",
      values: [
        "Monolithic/Microkernel with AI-integrated scheduler",
        "Middleware on General-Purpose Kernel",
        "Microkernel RTOS",
        "Monolithic (Ubuntu-based)",
        "Immutable, Container-based",
        "Custom-built from source",
        "Cloud-extension on Runtime"
      ]
    },
    {
      feature: "Primary Value Prop",
      values: [
        "Unified Real-Time AI & Security",
        "Robotics Application Framework",
        "Safety, Reliability, Determinism",
        "AI Performance & Ecosystem",
        "Secure, Managed Deployments",
        "Ultimate Customization",
        "Seamless Cloud Integration"
      ]
    },
    {
      feature: "Real-Time Capability",
      values: [
        "Hard Real-Time (Core Tenet)",
        "No (Requires RT_PREEMPT patch)",
        "Hard Real-Time",
        "No (Not an RTOS)",
        "Yes (with real-time kernel option)",
        "Yes (with RT_PREEMPT patch)",
        "No (Host OS dependent)"
      ]
    },
    {
      feature: "Safety Certification Path",
      values: [
        "Designed for certifiability",
        "Difficult /Custom Effort",
        "Pre-certified (IEC 61508, etc.)",
        "No",
        "Possible, but complex",
        "High Custom Effort",
        "N/A"
      ]
    },
    {
      feature: "AI/ML Stack",
      values: [
        "Native, Kernel-Optimized",
        "Agnostic (User-integrated)",
        "Agnostic (Runs 3rd party)",
        "Best-in-Class (CUDA, Tensor RT)",
        "Good (GPU support, snaps)",
        "Agnostic (User-integrated)",
        "Good (SageMaker integration)"
      ]
    },
    {
      feature: "Security Model",
      values: [
        "AI-driven, Proactive",
        "Standard Linux Security",
        "High (Microkernel Isolation)",
        "Standard Linux Security",
        "High (App Confinement)",
        "High (Minimalist, custom)",
        "High (AWS IAM, TLS)"
      ]
    },
    {
      feature: "Business Model",
      values: [
        "Commercial/Enterprise (TBD)",
        "Open Source (Free)",
        "Commercial (High Cost)",
        "Hardware-driven",
        "Enterprise Subscription",
        "Open Source (Free)",
        "Pay-as-you-go"
      ]
    },
    {
      feature: "Key Weakness",
      values: [
        "Yet to be discovered",
        "Lacks Product-Grade RT/Safety",
        "High Cost, Proprietary, Weak AI Stack",
        "Vendor Lock-in, Poor DX",
        "Rigid Architecture, High Cost",
        "High Eng. Overhead",
        "Not a true OS, Cloud Lock-in"
      ]
    }
  ];

  const getValueColor = (value: string, feature: string) => {
    if (feature === "Real-Time Capability") {
      if (value.includes("Hard Real-Time")) return "text-emerald-400 bg-emerald-500/10";
      if (value.includes("Yes")) return "text-cyan-400 bg-cyan-500/10";
      if (value.includes("No")) return "text-red-400 bg-red-500/10";
    }
    if (feature === "Safety Certification Path") {
      if (value.includes("Pre-certified") || value.includes("Designed for")) return "text-emerald-400 bg-emerald-500/10";
      if (value.includes("Difficult") || value.includes("High Custom") || value.includes("complex")) return "text-amber-400 bg-amber-500/10";
      if (value.includes("No") || value.includes("N/A")) return "text-red-400 bg-red-500/10";
    }
    if (feature === "AI/ML Stack") {
      if (value.includes("Best-in-Class") || value.includes("Native")) return "text-emerald-400 bg-emerald-500/10";
      if (value.includes("Good")) return "text-cyan-400 bg-cyan-500/10";
      if (value.includes("Agnostic")) return "text-amber-400 bg-amber-500/10";
    }
    if (feature === "Security Model") {
      if (value.includes("High") || value.includes("AI-driven")) return "text-emerald-400 bg-emerald-500/10";
      if (value.includes("Standard")) return "text-amber-400 bg-amber-500/10";
    }
    if (feature === "Business Model") {
      if (value.includes("Open Source")) return "text-cyan-400 bg-cyan-500/10";
      if (value.includes("Commercial") || value.includes("Enterprise")) return "text-purple-400 bg-purple-500/10";
      if (value.includes("Hardware-driven") || value.includes("Pay-as-you-go")) return "text-blue-400 bg-blue-500/10";
    }
    return "text-slate-300 bg-slate-700/50";
  };

  return (
    <section id="competitive-analysis" className="py-24 px-8 lg:px-16 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-white text-4xl lg:text-5xl font-bold mb-6">
            Competitive Landscape Analysis
          </h2>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto">
            Platforms, Frameworks, and Operating Systems Comparison
          </p>
        </div>

        {/* Combined Comparison Table */}
        <div className="mb-16">
          <h3 className="text-white text-2xl font-semibold mb-8 text-center">Comprehensive Platform Comparison</h3>
          <div className="bg-gradient-to-br from-slate-900/80 to-gray-900/80 rounded-3xl overflow-hidden border border-slate-700/50 shadow-2xl backdrop-blur-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1200px]">
                <thead className="bg-gradient-to-r from-slate-800/60 to-slate-700/60 backdrop-blur-sm">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-100 border-r border-slate-600/30 sticky left-0 bg-slate-800/80">
                      Feature
                    </th>
                    {platforms.map((platform, index) => (
                      <th key={index} className="px-4 py-4 text-center text-sm font-semibold text-slate-100 border-r border-slate-600/30 min-w-[150px]">
                        {platform}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-slate-900/40 divide-y divide-slate-700/30">
                  {combinedTableData.map((row, rowIndex) => (
                    <tr key={rowIndex} className="hover:bg-slate-800/40 transition-all duration-300">
                      <td className="px-6 py-4 text-sm text-slate-200 border-r border-slate-600/20 font-medium sticky left-0 bg-slate-900/80">
                        {row.feature}
                      </td>
                      {row.values.map((value, colIndex) => (
                        <td key={colIndex} className="px-4 py-4 text-sm text-slate-300 border-r border-slate-600/20">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getValueColor(value, row.feature)}`}>
                            {value}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Key Insights */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:from-emerald-500/20 group-hover:to-teal-500/20 transition-all duration-500 group-hover:scale-105">
              <span className="text-3xl group-hover:scale-110 transition-transform duration-300">🏆</span>
            </div>
            <h3 className="text-slate-100 text-xl font-semibold mb-4 group-hover:text-emerald-400 transition-colors duration-300">AI-Native Advantage</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Our proposed AI-Native OS offers <span className="text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-1 rounded">unified real-time AI & security</span> with <span className="text-cyan-400 font-semibold bg-cyan-500/10 px-2 py-1 rounded">kernel-optimized AI/ML stack</span>.
            </p>
          </div>
          
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:from-cyan-500/20 group-hover:to-blue-500/20 transition-all duration-500 group-hover:scale-105">
              <span className="text-3xl group-hover:scale-110 transition-transform duration-300">⚡</span>
            </div>
            <h3 className="text-slate-100 text-xl font-semibold mb-4 group-hover:text-cyan-400 transition-colors duration-300">Real-Time Focus</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Unlike most competitors, we provide <span className="text-amber-400 font-semibold bg-amber-500/10 px-2 py-1 rounded">hard real-time capabilities</span> as a core tenet, not an afterthought.
            </p>
          </div>
          
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:from-violet-500/20 group-hover:to-purple-500/20 transition-all duration-500 group-hover:scale-105">
              <span className="text-3xl group-hover:scale-110 transition-transform duration-300">🔒</span>
            </div>
            <h3 className="text-slate-100 text-xl font-semibold mb-4 group-hover:text-violet-400 transition-colors duration-300">Security Innovation</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              <span className="text-violet-400 font-semibold bg-violet-500/10 px-2 py-1 rounded">AI-driven, proactive security</span> model designed for modern threats, unlike traditional reactive approaches.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
