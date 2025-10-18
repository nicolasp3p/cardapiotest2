import { Plus, Minus, Trash2, Send, X, ShoppingCart } from 'lucide-react';
import { CartItem } from '@shared/schema';
import { Button } from '@/components/ui/button';

interface CartModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onIncreaseQuantity: (id: number) => void;
  onDecreaseQuantity: (id: number) => void;
  onRemoveItem: (id: number) => void;
  onSubmitOrder: () => void;
}

export function CartModal({
  isOpen,
  items,
  onClose,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onRemoveItem,
  onSubmitOrder,
}: CartModalProps) {
  if (!isOpen) return null;
  
  const total = items.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-30 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto animate-in slide-in-from-bottom duration-300" data-testid="modal-cart">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <ShoppingCart size={24} />
            Seu Pedido
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
            data-testid="button-close-cart"
          >
            <X size={24} />
          </Button>
        </div>

        {items.length === 0 ? (
          <p className="text-muted-foreground text-center py-8" data-testid="text-empty-cart">
            Carrinho vazio
          </p>
        ) : (
          <>
            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-muted/30 rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
                  data-testid={`cart-item-${item.id}`}
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate" data-testid={`text-cart-item-name-${item.id}`}>
                      {item.nome}
                    </h3>
                    <p className="text-sm text-muted-foreground" data-testid={`text-cart-item-unit-price-${item.id}`}>
                      R$ {item.preco.toFixed(2)} cada
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDecreaseQuantity(item.id)}
                        className="bg-red-100 text-red-600 border-red-200"
                        data-testid={`button-decrease-${item.id}`}
                      >
                        <Minus size={16} />
                      </Button>
                      
                      <span className="font-bold text-lg w-8 text-center" data-testid={`text-quantity-${item.id}`}>
                        {item.quantidade}
                      </span>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onIncreaseQuantity(item.id)}
                        className="bg-green-100 text-green-600 border-green-200"
                        data-testid={`button-increase-${item.id}`}
                      >
                        <Plus size={16} />
                      </Button>
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onRemoveItem(item.id)}
                      className="bg-muted text-muted-foreground"
                      data-testid={`button-remove-${item.id}`}
                    >
                      <Trash2 size={16} />
                    </Button>
                    
                    <span className="font-bold text-lg text-purple-600 min-w-[90px] text-right" data-testid={`text-item-total-${item.id}`}>
                      R$ {(item.preco * item.quantidade).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xl font-bold text-foreground">Total:</span>
                <span className="text-3xl font-bold text-purple-600" data-testid="text-cart-total">
                  R$ {total.toFixed(2)}
                </span>
              </div>

              <Button
                onClick={onSubmitOrder}
                size="lg"
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white text-lg font-bold shadow-lg flex items-center justify-center gap-3 border border-green-700"
                data-testid="button-submit-order"
              >
                <Send size={24} />
                Enviar Pedido para Cozinha
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
