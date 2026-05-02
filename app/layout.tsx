import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TaxCalc for Freelancers — Auto-calculate taxes from Stripe invoices',
  description: 'Connect your Stripe account, categorize payments automatically, and get accurate quarterly tax estimates with deductions. Built for freelancers earning $50k+ annually.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="abb99832-63e9-413e-87e5-1542e2866622"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
