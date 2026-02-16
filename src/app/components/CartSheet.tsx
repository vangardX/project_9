import { ShoppingBag, Minus, Plus, Trash2, Tag, Clock } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { useState } from 'react';
import { Input } from './ui/input';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  customization?: string;
}

export function CartSheet() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: 'Classic Burger',
      price: 12.99,
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1632898657999-ae6920976661?w=100',
      customization: 'No onions'
    },
    {
      id: 2,
      name: 'Margherita Pizza',
      price: 15.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1749169395459-9eb9835bd718?w=100'
    }
  ]);

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + delta) }
          : item
      ).filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 2.99;
  const discount = appliedPromo ? subtotal * 0.1 : 0;
  const total = subtotal + deliveryFee - discount;

  const applyPromo = () => {
    if (promoCode.trim()) {
      setAppliedPromo(promoCode);
    }
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          className="fixed bottom-20 right-4 size-14 rounded-full shadow-lg bg-orange-500 hover:bg-orange-600 z-40"
          size="icon"
        >
          <ShoppingBag className="size-6" />
          {cartItems.length > 0 && (
            <Badge className="absolute -top-1 -right-1 px-2 min-w-6 h-6 flex items-center justify-center bg-red-500 hover:bg-red-500">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="h-[90vh]">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="size-5" />
            Your Cart ({cartItems.length} items)
          </SheetTitle>
        </SheetHeader>

        <div className="mt-6 flex flex-col h-[calc(90vh-100px)]">
          {/* Scheduled Delivery */}
          <div className="flex items-center gap-2 p-3 bg-orange-50 rounded-lg mb-4">
            <Clock className="size-4 text-orange-600" />
            <span className="text-sm text-orange-900">Delivery in 25-35 mins</span>
            <Button variant="ghost" size="sm" className="ml-auto text-orange-600 hover:text-orange-700 hover:bg-orange-100">
              Schedule
            </Button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto space-y-4 mb-4">
            {cartItems.map(item => (
              <div key={item.id} className="flex gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="size-20 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-sm mb-1">{item.name}</h4>
                  {item.customization && (
                    <p className="text-xs text-gray-500 mb-2">{item.customization}</p>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="font-medium">${item.price.toFixed(2)}</span>
                    <div className="flex items-center gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="size-7"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        <Minus className="size-3" />
                      </Button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <Button
                        size="icon"
                        variant="outline"
                        className="size-7"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        <Plus className="size-3" />
                      </Button>
                    </div>
                  </div>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  className="size-8 text-red-500 hover:text-red-600 hover:bg-red-50"
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            ))}
          </div>

          {/* Promo Code */}
          <div className="mb-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                <Input
                  placeholder="Enter promo code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="pl-10"
                  disabled={!!appliedPromo}
                />
              </div>
              <Button
                variant="outline"
                onClick={applyPromo}
                disabled={!!appliedPromo || !promoCode.trim()}
              >
                Apply
              </Button>
            </div>
            {appliedPromo && (
              <div className="mt-2 flex items-center gap-2 text-sm text-green-600">
                <Tag className="size-4" />
                <span>Promo "{appliedPromo}" applied!</span>
              </div>
            )}
          </div>

          <Separator className="mb-4" />

          {/* Summary */}
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Delivery Fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Discount (10%)</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
            )}
            <Separator />
            <div className="flex justify-between font-medium">
              <span>Total</span>
              <span className="text-orange-600">${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Checkout Button */}
          <Button className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-base">
            Proceed to Checkout • ${total.toFixed(2)}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
