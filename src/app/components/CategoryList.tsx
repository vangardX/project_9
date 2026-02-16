import { Pizza, Beef, Coffee, IceCream, Salad, Fish, Cake, Apple } from 'lucide-react';
import { useState } from 'react';

const categories = [
  { id: 1, name: 'Pizza', icon: Pizza, color: 'bg-orange-100 text-orange-600' },
  { id: 2, name: 'Burgers', icon: Beef, color: 'bg-red-100 text-red-600' },
  { id: 3, name: 'Coffee', icon: Coffee, color: 'bg-amber-100 text-amber-700' },
  { id: 4, name: 'Desserts', icon: IceCream, color: 'bg-pink-100 text-pink-600' },
  { id: 5, name: 'Healthy', icon: Salad, color: 'bg-green-100 text-green-600' },
  { id: 6, name: 'Seafood', icon: Fish, color: 'bg-blue-100 text-blue-600' },
  { id: 7, name: 'Bakery', icon: Cake, color: 'bg-purple-100 text-purple-600' },
  { id: 8, name: 'Vegan', icon: Apple, color: 'bg-lime-100 text-lime-700' },
];

export function CategoryList() {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  return (
    <div className="px-4 py-4 bg-white">
      <h2 className="mb-3">Categories</h2>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map(category => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(isSelected ? null : category.id)}
              className="flex flex-col items-center gap-2 flex-shrink-0"
            >
              <div
                className={`size-16 rounded-2xl flex items-center justify-center transition-all ${
                  isSelected ? 'ring-2 ring-orange-500 ring-offset-2' : ''
                } ${category.color}`}
              >
                <Icon className="size-7" />
              </div>
              <span className="text-xs text-gray-700">{category.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
