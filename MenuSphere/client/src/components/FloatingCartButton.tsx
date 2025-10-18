import { ShoppingCart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface FloatingCartButtonProps {
  itemCount: number;
  onClick: () => void;
}

export function FloatingCartButton({ itemCount, onClick }: FloatingCartButtonProps) {
  if (itemCount === 0) return null;
  
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 bg-gradient-to-r from-purple-600 to-purple-700 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-20"
      data-testid="button-floating-cart"
      aria-label="Abrir carrinho"
    >
      <div className="relative">
        <ShoppingCart size={28} />
        <Badge 
          className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full min-w-[24px] h-6 flex items-center justify-center px-1.5 border-2 border-white"
          data-testid="badge-cart-count"
        >
          {itemCount}
        </Badge>
      </div>
    </button>
  );
}
