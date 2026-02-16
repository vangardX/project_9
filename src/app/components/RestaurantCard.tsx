import { Star, Clock, DollarSign, Heart } from 'lucide-react';
import { Badge } from './ui/badge';
import { useState } from 'react';

export interface Restaurant {
  id: number;
  name: string;
  image: string;
  rating: number;
  reviews: number;
  deliveryTime: string;
  deliveryFee: number;
  category: string;
  tags: string[];
  distance: string;
  isNew?: boolean;
  discount?: string;
}

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick?: () => void;
}

export function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="relative aspect-[4/3]">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        {restaurant.discount && (
          <Badge className="absolute top-3 left-3 bg-orange-500 hover:bg-orange-500">
            {restaurant.discount}
          </Badge>
        )}
        {restaurant.isNew && (
          <Badge className="absolute top-3 left-3 bg-green-500 hover:bg-green-500">
            NEW
          </Badge>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className="absolute top-3 right-3 size-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
        >
          <Heart
            className={`size-5 ${
              isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-700'
            }`}
          />
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-medium flex-1">{restaurant.name}</h3>
          <div className="flex items-center gap-1 bg-green-50 px-2 py-0.5 rounded-md flex-shrink-0">
            <Star className="size-3.5 fill-green-600 text-green-600" />
            <span className="text-sm font-medium text-green-700">{restaurant.rating}</span>
          </div>
        </div>
        <p className="text-sm text-gray-500 mb-3">{restaurant.category}</p>
        <div className="flex items-center gap-4 text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <Clock className="size-3.5" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <DollarSign className="size-3.5" />
            <span>{restaurant.deliveryFee === 0 ? 'Free' : `$${restaurant.deliveryFee}`}</span>
          </div>
          <span>• {restaurant.distance}</span>
        </div>
        {restaurant.tags.length > 0 && (
          <div className="flex gap-1.5 mt-3 flex-wrap">
            {restaurant.tags.map(tag => (
              <span key={tag} className="text-xs px-2 py-0.5 bg-gray-100 rounded-md text-gray-600">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
