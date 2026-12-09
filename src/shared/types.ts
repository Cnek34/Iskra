interface ServiceColumn {
  title: string;
  time: string;
  price: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  columns: ServiceColumn[];
  image: string;
}