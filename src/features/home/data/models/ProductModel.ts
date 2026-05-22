export interface ProductModel {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  description: string;
  category: string;
  image: string;
  rating: number;
  stock: number;
  tags: string[];
  sku: string;
  weight: number;
  dimensions: Dimensions;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: Reviews[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: MetaData;
  images: string[];
  thumbnail: string;
}

export type Dimensions = {
  length: number;
  width: number;
  depth: number;
};

export type Reviews = {
  reviewerName: string;
  reviewerEmail: string;
  rating: number;
  comment: string;
  date: string;
};

export type MetaData = {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
};
