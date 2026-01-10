type Status = 'active' | 'inactive' | 'pending';
type ProductStatus = 'available' | 'low_stock' | 'out_of_stock';
type OrderStatus =
  | 'delivered'
  | 'shipped'
  | 'processing'
  | 'cancelled'
  | 'pending';
type ProjectStatus = 'completed' | 'in_progress' | 'planning' | 'on_hold';
export type Order = {
  priority: 'express' | 'standard';
  status?: OrderStatus;
};
type Label = 'Entregado' | 'Enviado' | 'Cancelado' | 'Pendiente' | 'Procesando';
type Color = 'default' | 'success' | 'primary' | 'danger' | 'warning';
export type PriorityLabel =
  | 'Completado'
  | 'En Progreso'
  | 'Planificación'
  | 'En Pausa';

// Sample data types
export interface User {
  id: number;
  key: string;
  name: string;
  email: string;
  role: string;
  status: Status;
  createdAt: string;
}

export interface UserProp {
  avatar: string;
  name: string;
  salary: number;
  performance: number;
  image: string;
  price: number;
  stock: number;
  rating: number;
  reviews: string;
  total: number;
  orderDate: string;
  progress: number;
  budget: number;
  spent: number;
  status?: ProductStatus;
}

export interface Project {
  team: string[];
  member: string[];
  status?: ProjectStatus;
}

export interface Product {
  delivered: {
    color: Color;
    label: Label;
  };
  shipped: {
    color: Color;
    label: Label;
  };
  processing: {
    color: Color;
    label: Label;
  };
  cancelled: {
    color: Color;
    label: Label;
  };
  pending: {
    color: Color;
    label: Label;
  };
}
