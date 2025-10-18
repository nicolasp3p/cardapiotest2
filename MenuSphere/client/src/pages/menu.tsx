import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MenuItem, CartItem } from '@shared/schema';
import { CategorySection } from '@/components/CategorySection';
import { FloatingCartButton } from '@/components/FloatingCartButton';
import { CartModal } from '@/components/CartModal';
import { TableNumberModal } from '@/components/TableNumberModal';
import { useToast } from '@/hooks/use-toast';

export default function Menu() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showTableModal, setShowTableModal] = useState(false);
  const { toast } = useToast();
  
  const { data: menuItems = [], isLoading } = useQuery<MenuItem[]>({
    queryKey: ['/api/menu'],
  });
  
  const categories = [
    { name: 'Lanches', items: menuItems.filter(item => item.categoria === 'lanches') },
    { name: 'Porções', items: menuItems.filter(item => item.categoria === 'porcoes') },
    { name: 'Bebidas', items: menuItems.filter(item => item.categoria === 'bebidas') },
    { name: 'Sobremesas', items: menuItems.filter(item => item.categoria === 'sobremesas') },
  ];
  
  const handleAddToCart = (item: MenuItem) => {
    const existingItem = cart.find(i => i.id === item.id);
    
    if (existingItem) {
      setCart(cart.map(i => 
        i.id === item.id ? { ...i, quantidade: i.quantidade + 1 } : i
      ));
    } else {
      setCart([...cart, { ...item, quantidade: 1 }]);
    }
    
    toast({
      title: "Item adicionado",
      description: `${item.nome} foi adicionado ao carrinho`,
      duration: 2000,
    });
  };
  
  const handleIncreaseQuantity = (id: number) => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, quantidade: item.quantidade + 1 } : item
    ));
  };
  
  const handleDecreaseQuantity = (id: number) => {
    const item = cart.find(i => i.id === id);
    if (item && item.quantidade > 1) {
      setCart(cart.map(i => 
        i.id === id ? { ...i, quantidade: i.quantidade - 1 } : i
      ));
    } else {
      setCart(cart.filter(i => i.id !== id));
    }
  };
  
  const handleRemoveItem = (id: number) => {
    setCart(cart.filter(i => i.id !== id));
  };
  
  const handleSubmitOrder = () => {
    if (cart.length === 0) {
      toast({
        variant: "destructive",
        title: "Carrinho vazio",
        description: "Adicione itens ao carrinho antes de enviar o pedido!",
      });
      return;
    }
    setShowCart(false);
    setShowTableModal(true);
  };
  
  const handleConfirmOrder = (tableNumber: string) => {
    const orderText = cart.map(item => 
      `${item.quantidade}x ${item.nome} - R$ ${(item.preco * item.quantidade).toFixed(2)}`
    ).join('\n');
    
    const total = cart.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
    const dateTime = new Date().toLocaleString('pt-BR');
    
    const whatsappMessage = `*NOVO PEDIDO*

*MESA: ${tableNumber}*
Data/Hora: ${dateTime}

*ITENS:*
${orderText}

----------------------------
*TOTAL: R$ ${total.toFixed(2)}*`;

    const phoneNumber = '5519993535476';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    
    window.open(whatsappUrl, '_blank');
    
    toast({
      title: "Pedido enviado!",
      description: `Mesa ${tableNumber} - Total: R$ ${total.toFixed(2)}`,
      duration: 5000,
    });
    
    setCart([]);
    setShowTableModal(false);
  };
  
  const totalItems = cart.reduce((sum, item) => sum + item.quantidade, 0);
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-purple-900 pb-24">
        <div className="bg-gradient-to-r from-pink-500 to-red-500 text-white p-6 sticky top-0 z-10 shadow-lg">
          <h1 className="text-3xl font-bold text-center">Sabor & Cia</h1>
          <p className="text-center text-sm opacity-90 mt-1">Cardápio Digital</p>
        </div>
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="bg-white/20 rounded-xl p-4 h-32 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-purple-900 pb-24">
      <div className="bg-gradient-to-r from-pink-500 to-red-500 text-white p-6 sticky top-0 z-10 shadow-lg">
        <h1 className="text-3xl font-bold text-center" data-testid="text-app-title">
          Sabor & Cia
        </h1>
        <p className="text-center text-sm opacity-90 mt-1" data-testid="text-app-subtitle">
          Cardápio Digital
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {categories.map((category) => (
          category.items.length > 0 && (
            <CategorySection 
              key={category.name}
              name={category.name}
              items={category.items}
              onAddToCart={handleAddToCart}
            />
          )
        ))}
      </div>
      
      <FloatingCartButton 
        itemCount={totalItems}
        onClick={() => setShowCart(true)}
      />
      
      <CartModal
        isOpen={showCart}
        items={cart}
        onClose={() => setShowCart(false)}
        onIncreaseQuantity={handleIncreaseQuantity}
        onDecreaseQuantity={handleDecreaseQuantity}
        onRemoveItem={handleRemoveItem}
        onSubmitOrder={handleSubmitOrder}
      />
      
      <TableNumberModal
        isOpen={showTableModal}
        onConfirm={handleConfirmOrder}
        onCancel={() => setShowTableModal(false)}
      />
    </div>
  );
}
