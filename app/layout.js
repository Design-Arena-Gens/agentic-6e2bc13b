export const metadata = {
  title: "Quick Launch",
  description: "Open Google and ChatGPT",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
