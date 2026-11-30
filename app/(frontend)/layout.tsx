import type { Metadata } from "next";
import Script from "next/script";
import { Albert_Sans, Montserrat } from "next/font/google";
import "./globals.css";

const headingFont = Albert_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Varsha Group",
  description: "Varsha Group",
  icons: {
    icon: "/home_preview/assets/img/fav.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="/common/assets/css/lib/bootstrap.min.css"
        />
        <link rel="stylesheet" href="/common/assets/css/lib/all.min.css" />
        <link rel="stylesheet" href="/common/assets/css/lib/line-awesome.css" />
        <link
          rel="stylesheet"
          href="/common/assets/css/lib/themify-icons.css"
        />
        <link rel="stylesheet" href="/common/assets/css/lib/animate.css" />
        <link
          rel="stylesheet"
          href="/common/assets/css/lib/jquery.fancybox.css"
        />
        <link rel="stylesheet" href="/common/assets/css/lib/lity.css" />
        <link rel="stylesheet" href="/common/assets/css/lib/swiper8.min.css" />
        <link rel="stylesheet" href="/common/assets/css/common_style.css" />
      </head>
      <body>
        {children}

        <Script
          src="/common/assets/js/lib/jquery-3.0.0.min.js"
          strategy="beforeInteractive"
        />

        <Script
          src="/common/assets/js/lib/jquery-migrate-3.0.0.min.js"
          strategy="afterInteractive"
        />

        <Script
          src="/common/assets/js/lib/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="/common/assets/js/lib/wow.min.js"
          strategy="afterInteractive"
        />

        <Script
          src="/common/assets/js/lib/jquery.fancybox.js"
          strategy="afterInteractive"
        />

        <Script
          src="/common/assets/js/lib/lity.js"
          strategy="afterInteractive"
        />

        <Script
          src="/common/assets/js/lib/swiper8-bundle.min.js"
          strategy="beforeInteractive"
        />

        <Script
          src="/common/assets/js/lib/jquery.waypoints.min.js"
          strategy="afterInteractive"
        />

        <Script
          src="/common/assets/js/lib/jquery.counterup.js"
          strategy="afterInteractive"
        />

        <Script
          src="/common/assets/js/lib/parallaxie.js"
          strategy="afterInteractive"
        />

        <Script
          src="/common/assets/js/lib/mixitup.min.js"
          strategy="afterInteractive"
        />

        <Script
          src="/common/assets/js/gsap_lib/gsap.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="/common/assets/js/gsap_lib/ScrollSmoother.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="/common/assets/js/gsap_lib/ScrollTrigger.min.js"
          strategy="afterInteractive"
        />
        {/* <Script
          id="tawk-chat"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
              (function () {
                var s1 = document.createElement("script"),
                    s0 = document.getElementsByTagName("script")[0];
                s1.async = true;
                s1.src = "https://embed.tawk.to/6a61f333940f101d5323d212/1ju79s10h";
                s1.charset = "UTF-8";
                s1.setAttribute("crossorigin", "*");
                s0.parentNode.insertBefore(s1, s0);
              })();
            `,
          }}
        /> */}
      </body>
    </html>
  );
}
