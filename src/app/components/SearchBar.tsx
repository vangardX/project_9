import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { useState } from 'react';

export function SearchBar() {
  const [priceRange, setPriceRange] = useState([10, 50]);
  const [deliveryTime, setDeliveryTime] = useState([30]);
  const [minRating, setMinRating] = useState([4]);
  const [freeDelivery, setFreeDelivery] = useState(false);
  const [openNow, setOpenNow] = useState(true);

  const cuisines = ['Italian', 'Chinese', 'Mexican', 'Indian', 'Japanese', 'Thai', 'American'];
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);

  const toggleCuisine = (cuisine: string) => {
    setSelectedCuisines(prev =>
      prev.includes(cuisine) ? prev.filter(c => c !== cuisine) : [...prev, cuisine]
    );
  };

  const activeFiltersCount = selectedCuisines.length + (freeDelivery ? 1 : 0) + (openNow ? 1 : 0);

  return (
    <div className="px-4 py-3 bg-white">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <Input
            placeholder="Search restaurants or dishes..."
            className="pl-10 pr-4 h-11 bg-gray-50 border-gray-200"
          />
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="h-11 w-11 relative">
              <SlidersHorizontal className="size-4" />
              {activeFiltersCount > 0 && (
                <Badge className="absolute -top-1 -right-1 px-1.5 min-w-5 h-5 flex items-center justify-center bg-orange-500 hover:bg-orange-500 text-xs">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[80vh]">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6 space-y-6 overflow-y-auto h-[calc(80vh-100px)] pb-20">
              {/* Cuisines */}
              <div>
                <Label className="text-base mb-3 block">Cuisines</Label>
                <div className="flex flex-wrap gap-2">
                  {cuisines.map(cuisine => (
                    <Badge
                      key={cuisine}
                      variant={selectedCuisines.includes(cuisine) ? "default" : "outline"}
                      className={`cursor-pointer ${
                        selectedCuisines.includes(cuisine)
                          ? 'bg-orange-500 hover:bg-orange-600'
                          : 'hover:bg-gray-100'
                      }`}
                      onClick={() => toggleCuisine(cuisine)}
                    >
                      {cuisine}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <Label className="text-base mb-3 block">
                  Price Range: ${priceRange[0]} - ${priceRange[1]}
                </Label>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={100}
                  step={5}
                  className="mt-2"
                />
              </div>

              {/* Delivery Time */}
              <div>
                <Label className="text-base mb-3 block">
                  Max Delivery Time: {deliveryTime[0]} min
                </Label>
                <Slider
                  value={deliveryTime}
                  onValueChange={setDeliveryTime}
                  max={60}
                  step={5}
                  className="mt-2"
                />
              </div>

              {/* Rating */}
              <div>
                <Label className="text-base mb-3 block">
                  Minimum Rating: {minRating[0]} ★
                </Label>
                <Slider
                  value={minRating}
                  onValueChange={setMinRating}
                  max={5}
                  step={0.5}
                  className="mt-2"
                />
              </div>

              {/* Toggle Options */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="free-delivery" className="text-base">Free Delivery</Label>
                  <Switch
                    id="free-delivery"
                    checked={freeDelivery}
                    onCheckedChange={setFreeDelivery}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="open-now" className="text-base">Open Now</Label>
                  <Switch
                    id="open-now"
                    checked={openNow}
                    onCheckedChange={setOpenNow}
                  />
                </div>
              </div>

              <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => {
                  setSelectedCuisines([]);
                  setFreeDelivery(false);
                  setOpenNow(true);
                  setPriceRange([10, 50]);
                  setDeliveryTime([30]);
                  setMinRating([4]);
                }}>
                  Clear All
                </Button>
                <Button className="flex-1 bg-orange-500 hover:bg-orange-600">
                  Apply Filters
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
