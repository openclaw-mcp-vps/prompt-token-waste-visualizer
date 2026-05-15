export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-24">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          AI Prompt Optimization
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Stop Wasting Tokens on{' '}
          <span className="text-[#58a6ff]">Useless Prompt Filler</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Visual heatmaps reveal which parts of your AI prompts contribute least to output quality — so you can cut costs and improve results.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get Access — $25/mo
        </a>
        <div className="mt-12 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <div className="flex gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57] mt-1"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e] mt-1"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840] mt-1"></span>
          </div>
          <p className="text-sm font-mono leading-7">
            <span className="bg-red-900/60 text-red-300 px-1 rounded">You are a helpful assistant that always responds in a friendly, professional, and concise manner.</span>{' '}
            <span className="bg-yellow-900/50 text-yellow-300 px-1 rounded">Please make sure to consider all aspects of the question</span>{' '}
            <span className="bg-green-900/60 text-green-300 px-1 rounded">before providing your answer.</span>{' '}
            <span className="text-[#c9d1d9]">Summarize the following article in 3 bullet points: {'{article}'}</span>
          </p>
          <div className="flex gap-4 mt-4 text-xs">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-red-500 inline-block"></span> High waste</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-yellow-500 inline-block"></span> Medium waste</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-green-500 inline-block"></span> Low waste</span>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto">
          <div className="text-[#58a6ff] font-semibold mb-1">Pro</div>
          <div className="text-4xl font-bold text-white mb-1">$25<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to optimize prompts at scale</p>
          <ul className="space-y-3 mb-8 text-sm">
            {['Unlimited prompt analyses','Token importance heatmaps','OpenAI API integration','Optimization suggestions','Export reports as PDF'].map(f => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">How does token waste detection work?</h3>
            <p className="text-[#8b949e] text-sm">We run ablation experiments via the OpenAI API — systematically removing segments of your prompt and measuring output quality degradation. Segments with minimal impact get flagged as waste.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Do you store my prompts?</h3>
            <p className="text-[#8b949e] text-sm">No. Prompts are processed in-session and never persisted to a database. Your IP and API key stay private.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Which AI models are supported?</h3>
            <p className="text-[#8b949e] text-sm">Currently GPT-4o and GPT-3.5-turbo via your own OpenAI API key. Claude and Gemini support is on the roadmap.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Prompt Token Waste Visualizer. All rights reserved.
      </footer>
    </main>
  )
}
