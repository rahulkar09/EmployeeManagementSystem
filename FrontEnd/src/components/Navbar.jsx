import React from "react";

function Navbar() {
  return (
    <nav className="bg-neutral-900 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Brand */}
        <h1 className="text-white text-2xl font-bold">Employee Manager</h1>

        {/* Links */}
        <ul className="flex space-x-6 text-white font-medium">
          <li className="hover:text-gray-200 cursor-pointer">Home</li>
          <li className="hover:text-gray-200 cursor-pointer">Employees</li>
          <li className="hover:text-gray-200 cursor-pointer">About</li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
