import { Clock, CheckCircle, Package } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface Order {
  id: string;
  restaurantName: string;
  restaurantImage: string;
  items: number;
  total: number;
  status: 'active' | 'completed';
  date: string;
  estimatedTime?: string;
}

const orders: Order[] = [
  {
    id: '1234',
    restaurantName: 'Burger Palace',
    restaurantImage: 'https://images.unsplash.com/photo-1632898657999-ae6920976661?w=100',
    items: 3,
    total: 42.97,
    status: 'active',
    date: 'Today, 2:30 PM',
    estimatedTime: '15 mins'
  },
  {
    id: '1233',
    restaurantName: 'Sushi Master',
    restaurantImage: 'https://images.unsplash.com/photo-1700324822763-956100f79b0d?w=100',
    items: 2,
    total: 38.50,
    status: 'completed',
    date: 'Yesterday, 7:15 PM'
  },
  {
    id: '1232',
    restaurantName: 'Pizza Heaven',
    restaurantImage: 'https://images.unsplash.com/photo-1749169395459-9eb9835bd718?w=100',
    items: 1,
    total: 15.99,
    status: 'completed',
    date: 'Feb 14, 6:45 PM'
  }
];

function OrderCard({ order }: { order: Order }) {
  return (
    <Card className="p-4">
      <div className="flex gap-3 mb-3">
        <img
          src={order.restaurantImage}
          alt={order.restaurantName}
          className="size-16 rounded-lg object-cover"
        />
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-medium">{order.restaurantName}</h3>
            {order.status === 'active' && (
              <Badge className="bg-orange-500 hover:bg-orange-500">Active</Badge>
            )}
          </div>
          <p className="text-sm text-gray-500">{order.items} items • ${order.total.toFixed(2)}</p>
          <p className="text-xs text-gray-400 mt-1">{order.date}</p>
        </div>
      </div>

      {order.status === 'active' && order.estimatedTime && (
        <div className="flex items-center gap-2 p-2 bg-orange-50 rounded-lg mb-3">
          <Clock className="size-4 text-orange-600" />
          <span className="text-sm text-orange-900">Arriving in {order.estimatedTime}</span>
        </div>
      )}

      <div className="flex gap-2">
        {order.status === 'active' ? (
          <>
            <Button className="flex-1 bg-orange-500 hover:bg-orange-600">
              Track Order
            </Button>
            <Button variant="outline" className="flex-1">
              View Details
            </Button>
          </>
        ) : (
          <>
            <Button variant="outline" className="flex-1">
              View Receipt
            </Button>
            <Button className="flex-1 bg-orange-500 hover:bg-orange-600">
              Reorder
            </Button>
          </>
        )}
      </div>
    </Card>
  );
}

export function OrdersScreen() {
  const activeOrders = orders.filter(o => o.status === 'active');
  const completedOrders = orders.filter(o => o.status === 'completed');

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 bg-white border-b">
        <h1 className="text-xl">My Orders</h1>
      </div>

      <Tabs defaultValue="active" className="flex-1 flex flex-col">
        <TabsList className="grid w-full grid-cols-2 mx-4 mt-4">
          <TabsTrigger value="active">
            Active ({activeOrders.length})
          </TabsTrigger>
          <TabsTrigger value="history">
            History ({completedOrders.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="flex-1 p-4 space-y-3 overflow-y-auto mt-4">
          {activeOrders.length > 0 ? (
            activeOrders.map(order => <OrderCard key={order.id} order={order} />)
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Package className="size-16 text-gray-300 mb-4" />
              <h3 className="font-medium text-gray-900 mb-1">No active orders</h3>
              <p className="text-sm text-gray-500 mb-6">Your active orders will appear here</p>
              <Button className="bg-orange-500 hover:bg-orange-600">
                Browse Restaurants
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="history" className="flex-1 p-4 space-y-3 overflow-y-auto mt-4">
          {completedOrders.map(order => (
            <OrderCard key={order.id} order={order} />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
