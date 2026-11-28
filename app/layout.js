import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "DisneyVerse | Disney Movie Catalog",
  description:
    "Discover magical Disney movies, stories, and characters at DisneyVerse.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
