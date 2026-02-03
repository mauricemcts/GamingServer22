
export enum Currency {
  BRL = 'BRL',
  MXN = 'MXN'
}

export interface PricingPlan {
  name: string;
  description: string;
  price: {
    [Currency.BRL]: number;
    [Currency.MXN]: number;
  };
  features: string[];
  isPopular?: boolean;
}

export interface Partner {
  name: string;
  logo: string;
}
