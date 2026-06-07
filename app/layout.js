import "./globals.css";
import Header from "@/components/header";
import Slider1 from "@/components/slider1";

export const metadata = {
  title: "Straw Hat Pirates",
  description: "Fan page",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Header />
        <Slider1 />
        {children}
      </body>
    </html>
  );
}
