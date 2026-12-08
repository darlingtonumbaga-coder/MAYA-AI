export const metadata = {
  title: "Maya AI - Free AI for Business, Money, Safari & SEO",
  description: "Maya AI - Free AI assistant for business, money, management, SEO and Kenya safari agencies. Premium KES 1,000/month. Advertise KES 1,000/month.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
