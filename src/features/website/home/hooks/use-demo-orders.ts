import { useState } from 'react';

export type DemoView = 'orders' | 'customers' | 'products' | 'settings';

const NAMES = ['home.vsRowSara', 'home.vsRowAli', 'home.vsRowNoor', 'home.vsRowOmar'] as const;
const FIRST = NAMES.map((who, index) => ({ id: 1042 - index, who, waiting: index === 1 }));

export function useDemoOrders() {
  const [view, setView] = useState<DemoView>('orders');
  const [query, setQuery] = useState('');
  const [orders, setOrders] = useState(FIRST);

  const add = (): void => {
    setView('orders');
    setQuery('');
    setOrders((now) => {
      const id = 1043 + now.length - FIRST.length;
      const who = NAMES[now.length % NAMES.length] ?? NAMES[0];
      return [{ id, who, waiting: true }, ...now];
    });
  };
  const toggle = (id: number): void =>
    setOrders((now) =>
      now.map((order) => (order.id === id ? { ...order, waiting: !order.waiting } : order)),
    );
  const search = (value: string): void => {
    setView('orders');
    setQuery(value);
  };

  return { view, query, orders, open: setView, add, toggle, search };
}
