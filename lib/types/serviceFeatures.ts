export interface ServiceFormValues {
  name: string;
  internalCode: string;
  price: string;
  deliveryTime: string;
  status: string;
  category: string;
  features: { text: string }[];
  nonFeatures: { text: string }[];
  limitations: { text: string }[];
  requirements: { text: string }[];
}
