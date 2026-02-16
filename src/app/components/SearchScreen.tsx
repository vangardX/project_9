import { Search, TrendingUp, Clock, X } from 'lucide-react';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { useState } from 'react';
import { RestaurantCard, Restaurant } from './RestaurantCard';

const trendingSearches = [
  'Pizza',
  'Burgers',
  'Sushi',
  'Thai Food',
  'Vegan',
  'Chinese',
  'Mexican',
  'Italian'
];

const recentSearches = [
  'Burger near me',
  'Pizza delivery',
  'Chinese restaurants'
];

const allRestaurants: Restaurant[] = [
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
  },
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

export function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearchesList, setRecentSearchesList] = useState(recentSearches);

  const filteredRestaurants = searchQuery
    ? allRestaurants.filter(
        r =>
          r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          r.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const removeRecentSearch = (search: string) => {
    setRecentSearchesList(prev => prev.filter(s => s !== search));
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 bg-white border-b">
        <h1 className="text-xl mb-3">Search</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <Input
            placeholder="Search for restaurants or dishes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10 h-11 bg-gray-50 border-gray-200"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="size-4 text-gray-400" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-20">
        {!searchQuery ? (
          <>
            {/* Trending Searches */}
            <div className="p-4 bg-white mb-2">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="size-4 text-orange-600" />
                <h2 className="font-medium">Trending Searches</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingSearches.map(search => (
                  <Badge
                    key={search}
                    variant="outline"
                    className="cursor-pointer hover:bg-gray-100"
                    onClick={() => setSearchQuery(search)}
                  >
                    {search}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Recent Searches */}
            {recentSearchesList.length > 0 && (
              <div className="p-4 bg-white">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="size-4 text-gray-600" />
                  <h2 className="font-medium">Recent Searches</h2>
                </div>
                <div className="space-y-2">
                  {recentSearchesList.map(search => (
                    <div
                      key={search}
                      className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
                      onClick={() => setSearchQuery(search)}
                    >
                      <span className="text-sm">{search}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeRecentSearch(search);
                        }}
                        className="p-1 hover:bg-gray-200 rounded"
                      >
                        <X className="size-3.5 text-gray-400" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="p-4">
            {filteredRestaurants.length > 0 ? (
              <>
                <p className="text-sm text-gray-600 mb-4">
                  Found {filteredRestaurants.length} results for "{searchQuery}"
                </p>
                <div className="grid gap-4">
                  {filteredRestaurants.map(restaurant => (
                    <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Search className="size-16 text-gray-300 mb-4" />
                <h3 className="font-medium text-gray-900 mb-1">No results found</h3>
                <p className="text-sm text-gray-500">
                  Try searching for something else
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
