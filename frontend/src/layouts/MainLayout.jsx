import Navbar from '../components/Navbar';

export default function MainLayout({ children }) {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#090418] text-white">
      <Navbar />
      <main className="relative z-10 flex-1">{children}</main>
    </div>
  );
}

