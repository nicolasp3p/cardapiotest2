import { Plus } from 'lucide-react';
import { MenuItem } from '@shared/schema';
import { Button } from '@/components/ui/button';

interface MenuItemCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}

export function MenuItemCard({ item, onAddToCart }: MenuItemCardProps) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-lg hover-elevate transition-all" data-testid={`card-menu-item-${item.id}`}>
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <h3 className="font-bold text-lg text-foreground" data-testid={`text-item-name-${item.id}`}>
            {item.nome}
          </h3>
          <p className="text-sm text-muted-foreground mt-1" data-testid={`text-item-description-${item.id}`}>
            {item.descricao}
          </p>
          <p className="text-2xl font-bold text-red-500 mt-2" data-testid={`text-item-price-${item.id}`}>
            R$ {item.preco.toFixed(2)}
          </p>
        </div>
        
        <Button
          onClick={() => onAddToCart(item)}
          className="bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold shadow-md flex items-center gap-2 border border-green-700"
          data-testid={`button-add-to-cart-${item.id}`}
        >
          <Plus size={20} />
          <span className="hidden sm:inline">Adicionar</span>
          <span className="sm:hidden">+</span>
        </Button>
      </div>
    </div>
  );
}
