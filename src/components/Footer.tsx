export function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">CA Monk Blog</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              A community-driven platform dedicated to financial knowledge, professional growth, and career advancement for accountants and finance professionals.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#" className="hover:text-indigo-400 transition">About Us</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">Write for Us</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">Contact</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">Subscribe</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4 text-white">Follow Us</h3>
            <p className="text-slate-400 text-sm mb-4">Stay connected with us on social media</p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-indigo-400 transition text-sm">Twitter</a>
              <a href="#" className="text-slate-400 hover:text-indigo-400 transition text-sm">LinkedIn</a>
              <a href="#" className="text-slate-400 hover:text-indigo-400 transition text-sm">Facebook</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
            <p>© 2026 CA Monk. Crafted for finance professionals.</p>
            <div className="flex gap-6 mt-4 md:mt-0 text-sm">
              <a href="#" className="hover:text-white transition">Privacy</a>
              <a href="#" className="hover:text-white transition">Terms</a>
              <a href="#" className="hover:text-white transition">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
