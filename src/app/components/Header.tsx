import { MapPin, ChevronDown, Bell } from 'lucide-react';
import { Badge } from './ui/badge';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MapPin className="size-5 text-orange-500" />
          <div className="flex items-center gap-1">
            <div>
              <p className="text-xs text-gray-500">Deliver to</p>
              <button className="flex items-center gap-1 font-medium text-sm">
                Downtown, NY 10001
                <ChevronDown className="size-4" />
              </button>
            </div>
          </div>
        </div>
        <button className="relative p-2 hover:bg-gray-100 rounded-full">
          <Bell className="size-5" />
          <Badge className="absolute -top-0.5 -right-0.5 px-1.5 min-w-5 h-5 flex items-center justify-center bg-orange-500 hover:bg-orange-500">
            3
          </Badge>
        </button>
      </div>
    </header>
  );
}
