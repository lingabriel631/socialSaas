export type OrderStatus = 'pendiente' | 'pagado' | 'en_camino' | 'entregado' | 'cancelado';

export interface BusinessOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryType: 'envio' | 'retiro';
  deliveryZone?: string;
  address?: string;
  paymentMethod: string;
  total: number;
  status: OrderStatus;
  trackingCode?: string;
  createdAt: string;
}

export const DEMO_ORDERS: BusinessOrder[] = [
  {
    id: 'ord-1',
    orderNumber: 'CA-108',
    customerName: 'Sofía Hernández',
    customerPhone: '+503 7890-1234',
    deliveryType: 'envio',
    deliveryZone: 'Ruta Metropolitana',
    address: 'Col. Escalón, calle principal, casa #18',
    paymentMethod: 'Transferencia bancaria',
    total: 43.0,
    status: 'en_camino',
    trackingCode: 'G-99412',
    createdAt: 'Hoy, 4:20 p. m.',
  },
  {
    id: 'ord-2',
    orderNumber: 'CA-107',
    customerName: 'Diego Morales',
    customerPhone: '+503 7111-2233',
    deliveryType: 'retiro',
    paymentMethod: 'Pago contra entrega',
    total: 19.5,
    status: 'pendiente',
    createdAt: 'Hoy, 2:05 p. m.',
  },
  {
    id: 'ord-3',
    orderNumber: 'CA-106',
    customerName: 'Valeria Castro',
    customerPhone: '+503 7654-9876',
    deliveryType: 'envio',
    deliveryZone: 'Zona Local / Punto Cercano',
    address: 'Centro de Santa Ana, frente al parque',
    paymentMethod: 'Enlace de pago',
    total: 26.0,
    status: 'pagado',
    createdAt: 'Ayer, 6:10 p. m.',
  },
];