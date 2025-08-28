
export interface Review {
  name: string;
  text: string;
  avatar: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  originalPrice: string;
  features: string[];
  badge?: string;
  popular?: boolean;
}

export interface CourseModule {
  title: string;
  description: string;
}
