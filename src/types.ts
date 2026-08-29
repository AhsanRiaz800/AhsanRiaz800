export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: string;
  emoji: string;
  slots: string[];
};
export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  color: string;
  badge: string;
};
export type HealthRecord = {
  id: string;
  title: string;
  type: string;
  date: string;
  tag: string;
  icon: string;
  color: string;
};
