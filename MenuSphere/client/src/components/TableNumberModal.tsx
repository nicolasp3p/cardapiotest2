import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Utensils } from 'lucide-react';

interface TableNumberModalProps {
  isOpen: boolean;
  onConfirm: (tableNumber: string) => void;
  onCancel: () => void;
}

export function TableNumberModal({ isOpen, onConfirm, onCancel }: TableNumberModalProps) {
  const [tableNumber, setTableNumber] = useState('');
  
  if (!isOpen) return null;
  
  const handleConfirm = () => {
    if (tableNumber.trim()) {
      onConfirm(tableNumber);
      setTableNumber('');
    }
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleConfirm();
    }
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-40 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-300" data-testid="modal-table-number">
        <div className="flex items-center justify-center mb-2">
          <Utensils size={32} className="text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2 text-center">
          Qual é sua mesa?
        </h2>
        <p className="text-muted-foreground text-center mb-6">
          Informe o número da mesa para continuar
        </p>
        
        <Input
          type="text"
          value={tableNumber}
          onChange={(e) => setTableNumber(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Digite o número da mesa"
          className="w-full border-2 border-primary/30 rounded-lg p-4 text-2xl text-center font-bold focus:border-primary mb-6"
          autoFocus
          data-testid="input-table-number"
        />

        <div className="flex gap-3">
          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              onCancel();
              setTableNumber('');
            }}
            className="flex-1 font-semibold"
            data-testid="button-cancel-order"
          >
            Cancelar
          </Button>
          
          <Button
            onClick={handleConfirm}
            disabled={!tableNumber.trim()}
            size="lg"
            className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold shadow-lg border border-green-700 disabled:opacity-50"
            data-testid="button-confirm-order"
          >
            Confirmar Pedido
          </Button>
        </div>
      </div>
    </div>
  );
}
