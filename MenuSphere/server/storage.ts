import { type MenuItem, type InsertMenuItem } from "@shared/schema";

export interface IStorage {
  getAllMenuItems(): Promise<MenuItem[]>;
  getMenuItemsByCategory(category: string): Promise<MenuItem[]>;
}

export class MemStorage implements IStorage {
  private menuItems: MenuItem[];

  constructor() {
    this.menuItems = [
      { id: 1, nome: 'X-Burger Clássico', descricao: 'Hambúrguer, queijo, alface, tomate e maionese especial', preco: 18.00, categoria: 'lanches' },
      { id: 2, nome: 'X-Bacon', descricao: 'Hambúrguer, bacon crocante, queijo e molho barbecue', preco: 22.00, categoria: 'lanches' },
      { id: 3, nome: 'X-Tudo', descricao: 'Hambúrguer duplo, bacon, ovo, queijo, presunto, salada completa', preco: 28.00, categoria: 'lanches' },
      { id: 4, nome: 'Veggie Burger', descricao: 'Hambúrguer de grão de bico, queijo, alface e molho tahine', preco: 20.00, categoria: 'lanches' },
      
      { id: 5, nome: 'Batata Frita (500g)', descricao: 'Batatas sequinhas com sal e orégano', preco: 15.00, categoria: 'porcoes' },
      { id: 6, nome: 'Onion Rings (400g)', descricao: 'Anéis de cebola empanados e fritos, com molho especial', preco: 18.00, categoria: 'porcoes' },
      { id: 7, nome: 'Frango à Passarinho (600g)', descricao: 'Pedaços de frango frito com alho e limão', preco: 32.00, categoria: 'porcoes' },
      { id: 8, nome: 'Calabresa Acebolada (500g)', descricao: 'Calabresa artesanal com cebola caramelizada', preco: 28.00, categoria: 'porcoes' },
      
      { id: 9, nome: 'Refrigerante Lata (350ml)', descricao: 'Coca-Cola, Guaraná, Sprite ou Fanta', preco: 6.00, categoria: 'bebidas' },
      { id: 10, nome: 'Suco Natural (500ml)', descricao: 'Laranja, limão, maracujá ou morango', preco: 10.00, categoria: 'bebidas' },
      { id: 11, nome: 'Água Mineral (500ml)', descricao: 'Com ou sem gás', preco: 4.00, categoria: 'bebidas' },
      { id: 12, nome: 'Cerveja Long Neck', descricao: 'Heineken, Stella ou Budweiser', preco: 9.00, categoria: 'bebidas' },
      
      { id: 13, nome: 'Brownie com Sorvete', descricao: 'Brownie de chocolate quente com sorvete de creme', preco: 14.00, categoria: 'sobremesas' },
      { id: 14, nome: 'Petit Gateau', descricao: 'Bolinho de chocolate com recheio cremoso e sorvete', preco: 16.00, categoria: 'sobremesas' },
      { id: 15, nome: 'Sorvete (2 bolas)', descricao: 'Chocolate, morango, creme ou flocos', preco: 12.00, categoria: 'sobremesas' },
    ];
  }

  async getAllMenuItems(): Promise<MenuItem[]> {
    return this.menuItems;
  }

  async getMenuItemsByCategory(category: string): Promise<MenuItem[]> {
    return this.menuItems.filter(item => item.categoria === category);
  }
}

export const storage = new MemStorage();
