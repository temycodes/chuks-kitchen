import Footer from "./_components/Footer";
import "./_styles/globals.css";

export const metadata = {
  title: { default: "Chuk's Kitchen" },
  description: "The Authentic Taste of Nigeria",
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body className='relative flex flex-col min-h-screen antialiased selection:bg-white'>
        <div>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
