import { CheckCircle2, Circle, Package, Bike, Home } from 'lucide-react';
import { Progress } from './ui/progress';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface OrderTrackingProps {
  orderId: string;
  status: 'preparing' | 'ready' | 'delivering' | 'delivered';
  estimatedTime: string;
  restaurantName: string;
}

export function OrderTracking({ orderId, status, estimatedTime, restaurantName }: OrderTrackingProps) {
  const steps = [
    { id: 'preparing', label: 'Preparing', icon: Package },
    { id: 'ready', label: 'Ready', icon: CheckCircle2 },
    { id: 'delivering', label: 'On the way', icon: Bike },
    { id: 'delivered', label: 'Delivered', icon: Home },
  ];

  const statusIndex = steps.findIndex(step => step.id === status);
  const progress = ((statusIndex + 1) / steps.length) * 100;

  return (
    <Card className="p-5 mx-4 mb-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-medium">Order #{orderId}</h3>
          <p className="text-sm text-gray-500">{restaurantName}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Estimated</p>
          <p className="font-medium text-orange-600">{estimatedTime}</p>
        </div>
      </div>

      <Progress value={progress} className="mb-6 h-2" />

      <div className="space-y-4 mb-6">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isCompleted = index <= statusIndex;
          const isCurrent = index === statusIndex;

          return (
            <div key={step.id} className="flex items-center gap-3">
              <div
                className={`size-10 rounded-full flex items-center justify-center ${
                  isCompleted
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                <Icon className="size-5" />
              </div>
              <div className="flex-1">
                <p
                  className={`text-sm font-medium ${
                    isCurrent ? 'text-gray-900' : isCompleted ? 'text-gray-700' : 'text-gray-400'
                  }`}
                >
                  {step.label}
                </p>
                {isCurrent && (
                  <p className="text-xs text-gray-500">In progress...</p>
                )}
              </div>
              {isCompleted && !isCurrent && (
                <CheckCircle2 className="size-5 text-green-500" />
              )}
            </div>
          );
        })}
      </div>

      {status === 'delivering' && (
        <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl mb-3">
          <Avatar>
            <AvatarImage src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm font-medium">John Driver</p>
            <p className="text-xs text-gray-600">Delivery Partner</p>
          </div>
          <Button size="sm" variant="outline">
            Call
          </Button>
        </div>
      )}

      <Button className="w-full bg-orange-500 hover:bg-orange-600">
        Track on Map
      </Button>
    </Card>
  );
}
