import { useState } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { CategoryList } from './components/CategoryList';
import { PromoCarousel } from './components/PromoCarousel';
import { RestaurantCard, Restaurant } from './components/RestaurantCard';
import { OrderTracking } from './components/OrderTracking';
import { CartSheet } from './components/CartSheet';
import { BottomNav } from './components/BottomNav';
import { OrdersScreen } from './components/OrdersScreen';
import { AccountScreen } from './components/AccountScreen';
import { SearchScreen } from './components/SearchScreen';

const featuredRestaurants: Restaurant[] = [
  {
    id: 1,
    name: "Burger Palace",
    image: "https://images.unsplash.com/photo-1632898657999-ae6920976661?w=400",
    rating: 4.5,
    reviews: 234,
    deliveryTime: "25-35 min",
    deliveryFee: 0,
    category: "Burgers, Fast Food",
    tags: ["Popular", "Free Delivery"],
    distance: "1.2 km",
    discount: "20% OFF"
  },
  {
    id: 2,
    name: "Pizza Heaven",
    image: "https://images.unsplash.com/photo-1749169395459-9eb9835bd718?w=400",
    rating: 4.7,
    reviews: 456,
    deliveryTime: "30-40 min",
    deliveryFee: 2.99,
    category: "Italian, Pizza",
    tags: ["Authentic", "Wood Fired"],
    distance: "2.5 km"
  },
  {
    id: 3,
    name: "Sushi Master",
    image: "https://images.unsplash.com/photo-1700324822763-956100f79b0d?w=400",
    rating: 4.8,
    reviews: 189,
    deliveryTime: "35-45 min",
    deliveryFee: 3.99,
    category: "Japanese, Sushi",
    tags: ["Premium", "Fresh Fish"],
    distance: "3.1 km",
    isNew: true
  }
];

const nearbyRestaurants: Restaurant[] = [
  {
    id: 4,
    name: "Taco Fiesta",
    image: "https://images.unsplash.com/photo-1707603571504-86c1ea50903e?w=400",
    rating: 4.6,
    reviews: 312,
    deliveryTime: "20-30 min",
    deliveryFee: 1.99,
    category: "Mexican, Tacos",
    tags: ["Spicy", "Authentic"],
    distance: "1.8 km"
  },
  {
    id: 5,
    name: "Curry House",
    image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=400",
    rating: 4.4,
    reviews: 267,
    deliveryTime: "30-40 min",
    deliveryFee: 2.49,
    category: "Indian, Curry",
    tags: ["Vegetarian Options"],
    distance: "2.2 km"
  },
  {
    id: 6,
    name: "Noodle Bar",
    image: "https://images.unsplash.com/photo-1598825597844-ca90645e7ba2?w=400",
    rating: 4.5,
    reviews: 198,
    deliveryTime: "25-35 min",
    deliveryFee: 0,
    category: "Asian, Noodles",
    tags: ["Quick", "Affordable"],
    distance: "1.5 km",
    discount: "15% OFF"
  }
];

type NavItem = 'home' | 'search' | 'orders' | 'account';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavItem>('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <>
            <Header />
            <SearchBar />
            
            <div className="flex-1 overflow-y-auto pb-20">
              {/* Active Order Tracking */}
              <div className="pt-4">
                <OrderTracking
                  orderId="1234"
                  status="delivering"
                  estimatedTime="15 mins"
                  restaurantName="Burger Palace"
                />
              </div>

              {/* Promo Carousel */}
              <PromoCarousel />

              {/* Categories */}
              <CategoryList />

              {/* Featured Restaurants */}
              <div className="px-4 py-4 bg-white mt-2">
                <div className="flex items-center justify-between mb-4">
                  <h2>Featured Restaurants</h2>
                  <button className="text-sm text-orange-600 hover:text-orange-700">
                    See all
                  </button>
                </div>
                <div className="grid gap-4">
                  {featuredRestaurants.map(restaurant => (
                    <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                  ))}
                </div>
              </div>

              {/* Nearby Restaurants */}
              <div className="px-4 py-4 bg-white mt-2">
                <div className="flex items-center justify-between mb-4">
                  <h2>Nearby Restaurants</h2>
                  <button className="text-sm text-orange-600 hover:text-orange-700">
                    See all
                  </button>
                </div>
                <div className="grid gap-4">
                  {nearbyRestaurants.map(restaurant => (
                    <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                  ))}
                </div>
              </div>
            </div>
          </>
        );
      case 'search':
        return <SearchScreen />;
      case 'orders':
        return <OrdersScreen />;
      case 'account':
        return <AccountScreen />;
      default:
        return null;
    }
  };

  return (
    <div className="size-full flex flex-col bg-gray-50 max-w-screen-sm mx-auto relative">
      {renderContent()}
      <CartSheet />
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
