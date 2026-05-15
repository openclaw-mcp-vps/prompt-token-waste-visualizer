import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Token Waste Visualizer',
  description: 'Visual heatmap of wasted tokens in AI prompts. Identify which parts of your prompts contribute least to output quality.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6cd96366-4545-4ce4-ae00-b36378ad0a2e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
