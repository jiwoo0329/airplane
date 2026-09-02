import type { Metadata } from "next";

// style
import "../../public/disc/css/reset.css";
import "../../public/disc/css/normalize.css";
import "../../public/disc/css/style.css";
import "../../public/disc/css/premium.css";
import "../../public/disc/css/wanted-sans.css";
import Header from "./includes/header";
import Footer from "./includes/footer";
import ToTopBtn from "./includes/ToTopBtn";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "INTERLINK AVIA",
  description: "Your Trusted Global Aviation Partner",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        {/* Global CSS Geometric Animated Background (Light Theme) */}
        <div className="geo_background">
          <div className="geo_blob one"></div>
          <div className="geo_blob two"></div>
          <div className="geo_blob three"></div>
        </div>
        
        <SmoothScroll>
          <Header/>
          {children}
          <Footer/>
        </SmoothScroll>
        <ToTopBtn/>
      </body>
    </html>
  );
}

