import { MenuItem } from '@shared/schema';
import { MenuItemCard } from './MenuItemCard';
import { Beef, Pizza, Coffee, IceCream } from 'lucide-react';

interface CategorySectionProps {
  name: string;
  items: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
}

const categoryIcons: Record<string, typeof Beef> = {
  'Lanches': Beef,
  'Porções': Pizza,
  'Bebidas': Coffee,
  'Sobremesas': IceCream,
};

export function CategorySection({ name, items, onAddToCart }: CategorySectionProps) {
  const Icon = categoryIcons[name] || Beef;
  
  return (
    <div className="mb-8" data-testid={`section-category-${name.toLowerCase()}`}>
      <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
        <Icon size={28} />
        {name}
      </h2>
      
      <div className="space-y-3">
        {items.map((item) => (
          <MenuItemCard 
            key={item.id} 
            item={item} 
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
}
