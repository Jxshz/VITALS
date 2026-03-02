import PulseLogo from "../common/PulseLogo";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-1 text-xs text-gray-400 flex-shrink-0">
      <div className="flex items-center gap-2">
        <PulseLogo className="w-5 h-5" />
        <span className="font-black text-gray-600 tracking-wider">VITALS</span>
        <span>- Hospital Administrative Analytics</span>
      </div>
      <p>
        Developed by <span className="font-bold text-orange-500">Joshva A</span>, <span className="font-bold text-orange-500">Nandini MV</span> &amp;
        <span className="font-bold text-orange-500"> Sarvesvar S</span> | © {new Date().getFullYear()} All Rights Reserved
      </p>
    </footer>
  );
}
