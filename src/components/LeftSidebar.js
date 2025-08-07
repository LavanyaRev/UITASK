import React from 'react';
import { Users, ShoppingCart, BookOpen, Wrench } from 'lucide-react';

function LeftSidebar() {
  return (
    <div className="w-64 h-screen bg-gray-100 border-r border-gray-200 flex flex-col justify-between">
      
      {/* Nav Items */}
      <div className="px-4 py-6 space-y-2 text-gray-800 text-sm font-medium">
        <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-200 cursor-pointer transition-all">
          <Users size={18} />
          <span>Study Group</span>
        </div>
        <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-200 cursor-pointer transition-all">
          <ShoppingCart size={18} />
          <span>Cart (0)</span>
        </div>
        <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-200 cursor-pointer transition-all">
          <BookOpen size={18} />
          <span>Books</span>
        </div>
        <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-200 cursor-pointer transition-all">
          <Wrench size={18} />
          <span>Study Tools</span>
        </div>
      </div>

      {/* Bottom */}
      <div className="px-4 py-4 text-xs text-gray-500 text-center border-t border-gray-200">
        © INTERNSHIP
      </div>
      
    </div>
  );
}

export default LeftSidebar;
