import "./globals.css";
import Providers from "@/components/Providers";

export const metadata = {
  title: "GITHUB® — Code Your Style",
  description:
    "A premium streetwear collection designed for developers. Commit Hoodie, Pull Request Jacket, Merge T-Shirt and more.",
  icons: {
    icon: "/images/icon github.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
