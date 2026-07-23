import { Inter } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "animate.css";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Next Store",
  description: "Ecome Landing Page Clone",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}