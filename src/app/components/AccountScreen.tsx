import { User, MapPin, Heart, CreditCard, HelpCircle, Settings, LogOut, ChevronRight } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Separator } from './ui/separator';

const menuItems = [
  {
    id: 1,
    icon: MapPin,
    label: 'Saved Addresses',
    description: '3 addresses',
    action: () => {}
  },
  {
    id: 2,
    icon: Heart,
    label: 'Favorite Restaurants',
    description: '12 restaurants',
    action: () => {}
  },
  {
    id: 3,
    icon: CreditCard,
    label: 'Payment Methods',
    description: '2 cards saved',
    action: () => {}
  },
  {
    id: 4,
    icon: HelpCircle,
    label: 'Help & Support',
    description: 'FAQs, Contact us',
    action: () => {}
  },
  {
    id: 5,
    icon: Settings,
    label: 'Settings',
    description: 'Notifications, Privacy',
    action: () => {}
  }
];

export function AccountScreen() {
  return (
    <div className="flex flex-col h-full">
      <div className="p-4 bg-white border-b">
        <h1 className="text-xl">Account</h1>
      </div>

      <div className="flex-1 overflow-y-auto pb-20">
        {/* Profile Section */}
        <div className="p-4 bg-white">
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="size-20">
              <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-lg font-medium">John Doe</h2>
              <p className="text-sm text-gray-500">john.doe@email.com</p>
              <p className="text-sm text-gray-500">+1 (555) 123-4567</p>
            </div>
          </div>
          <Button variant="outline" className="w-full">
            Edit Profile
          </Button>
        </div>

        <Separator className="my-2" />

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 p-4 bg-white">
          <Card className="p-4 text-center">
            <p className="text-2xl font-medium text-orange-600">24</p>
            <p className="text-xs text-gray-500 mt-1">Orders</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-medium text-orange-600">$845</p>
            <p className="text-xs text-gray-500 mt-1">Total Spent</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-medium text-orange-600">350</p>
            <p className="text-xs text-gray-500 mt-1">Points</p>
          </Card>
        </div>

        <Separator className="my-2" />

        {/* Menu Items */}
        <div className="bg-white">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.id}>
                <button
                  onClick={item.action}
                  className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="size-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <Icon className="size-5 text-gray-700" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-sm">{item.label}</p>
                    <p className="text-xs text-gray-500">{item.description}</p>
                  </div>
                  <ChevronRight className="size-5 text-gray-400" />
                </button>
                {index < menuItems.length - 1 && <Separator />}
              </div>
            );
          })}
        </div>

        <Separator className="my-2" />

        {/* Logout */}
        <div className="p-4 bg-white">
          <Button variant="outline" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50">
            <LogOut className="size-4 mr-2" />
            Logout
          </Button>
        </div>

        <div className="p-4 text-center text-xs text-gray-400">
          Version 2.1.0
        </div>
      </div>
    </div>
  );
}
