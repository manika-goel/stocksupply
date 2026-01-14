import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


export default function Home() {
  return (
    <div>
      <Navbar />

      <main className="p-6">
        <h1 className="text-3xl font-bold">Welcome</h1>
      </main>

      <Footer />
    </div>
  );
}

