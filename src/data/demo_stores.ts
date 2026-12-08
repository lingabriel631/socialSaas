export interface ProductVariant {
  id: string;
  label: string;
  priceDelta?: number;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  imageUrl: string;
  imageAlt: string;
  category: string;
  isAvailable: boolean;
  variants?: ProductVariant[];
}

export interface DeliveryZone {
  id: string;
  name: string;
  fee: number;
  detail?: string;
  isActive: boolean;
}

export type PaymentMethodId = 'transfer' | 'payment_link' | 'cash_on_delivery';

export interface PaymentMethodConfig {
  id: PaymentMethodId;
  label: string;
  enabled: boolean;
  instructions: string;
  paymentUrl?: string;
}

export interface StoreConfig {
  slug: string;
  name: string;
  tagline?: string;
  statusBanner?: string;
  isOpen: boolean;
  whatsappNumber: string;
  currencySymbol: string;
  accentColor: string;
  freeShippingThreshold?: number;
  allowPickup: boolean;
  pickupLabel?: string;
  deliveryZones: DeliveryZone[];
  paymentMethods: PaymentMethodConfig[];
  products: Product[];
}

export const DEMO_STORES: Record<string, StoreConfig> = {
  'costa-azul': {
    slug: 'costa-azul',
    name: 'Costa Azul',
    tagline: 'Piezas frescas y estilo de playa listo para pedir',
    statusBanner: 'Pedidos abiertos · Envíos programados en 24–48 h',
    isOpen: true,
    whatsappNumber: '50370000000',
    currencySymbol: '$',
    accentColor: '#1e3a5f',
    freeShippingThreshold: 45,
    allowPickup: true,
    pickupLabel: 'Retiro en punto acordado ($0.00)',
    deliveryZones: [
      {
        id: 'zona-local',
        name: 'Zona Local / Punto Cercano',
        fee: 2.0,
        detail: 'Entrega en rutas principales',
        isActive: true,
      },
      {
        id: 'zona-metropolitana',
        name: 'Ruta Metropolitana',
        fee: 3.5,
        detail: 'Despacho diario programado',
        isActive: true,
      },
    ],
    paymentMethods: [
      {
        id: 'transfer',
        label: 'Transferencia bancaria',
        enabled: true,
        instructions: 'Envía tu comprobante en el chat de WhatsApp al confirmar el pedido.',
      },
      {
        id: 'payment_link',
        label: 'Enlace de pago',
        enabled: true,
        instructions: 'Completa el pago mediante el enlace compartido para tu orden.',
        paymentUrl: 'https://ejemplo-pagos.local/costa-azul',
      },
      {
        id: 'cash_on_delivery',
        label: 'Pago contra entrega',
        enabled: true,
        instructions: 'Paga en efectivo al momento de recibir o retirar.',
      },
    ],
    products: [
      {
        id: 'ca-1',
        name: 'Pareo Lino Arena',
        description: 'Tejido liviano y fresco, ideal para playa o escapadas.',
        price: 24.0,
        imageUrl: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80',
        imageAlt: 'Pareo de lino natural en tono arena',
        category: 'Ropa',
        isAvailable: true,
        variants: [
          { id: 's', label: 'Talla S' },
          { id: 'm', label: 'Talla M' },
          { id: 'l', label: 'Talla L', priceDelta: 2.0 },
        ],
      },
      {
        id: 'ca-2',
        name: 'Tote Canvas Marino',
        description: 'Lona resistente con asas firmes para uso diario.',
        price: 19.5,
        imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&q=80',
        imageAlt: 'Bolso tote de lona en tono oscuro',
        category: 'Bolsos',
        isAvailable: true,
      },
      {
        id: 'ca-3',
        name: 'Sombrero Palma Brisa',
        description: 'Ala ancha con protección solar para días soleados.',
        price: 16.0,
        imageUrl: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=800&q=80',
        imageAlt: 'Sombrero claro para sol',
        category: 'Accesorios',
        isAvailable: false,
      },
    ],
  },
};