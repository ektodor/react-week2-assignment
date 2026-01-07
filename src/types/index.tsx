export type TLoginResponese = {
  status: boolean;
  message: string;
  uid: string;
  token: string;
  expired: number;
};

export type TProduct = {
  category: string;
  content: string;
  description: string;
  id: string;
  imageUrl: string;
  imagesUrl: string[];
  is_enabled: number;
  num: number;
  origin_price: number;
  price: number;
  title: string;
  unit: string;
};
