import { Button } from "./ui/button";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CA</span>
              </div>
              <span className="font-bold text-lg">CA MONK</span>
            </div>
            <div className="hidden md:flex gap-6">
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Tools</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Practice</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Events</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Job Board</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Points</a>
            </div>
          </div>
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">Profile</Button>
        </div>
      </div>
    </nav>
  );
}
