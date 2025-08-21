// src/services/api.ts
import { useQuery } from '@tanstack/react-query';

const API_BASE_URL = 'http://localhost:3001/api';

// Interfaces de tus datos
export interface MenuItem {
  id: number;
  name: string;
  price: number;
  description?: string;
  categoryId?: number;
  active?: boolean;
  featured?: boolean;
}

export interface Category {
  id: number;
  name: string;
}

export interface OrderItem {
  menuItemId: number;
  quantity: number;
}

export interface CreateOrderRequest {
  items: OrderItem[];
  deliveryMethod: string;
  paymentMethod: string;
  customerName: string;
  customerAddress?: string;
}

export interface Order {
  id: number;
  items: OrderItem[];
  total: number;
  status: string;
  createdAt: string;
}

// Tipado genérico de respuesta API
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// Clase para errores de API
class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.status = status;
  }
}

// Servicio principal
class ApiService {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    const config: RequestInit = {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options,
    };
    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) throw new ApiError(data.message || `Error ${response.status}: ${response.statusText}`, response.status);

      return data;
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error);
      throw error;
    }
  }

  async getMenuItems(params?: { category?: string; search?: string; active?: boolean }): Promise<ApiResponse<MenuItem[]>> {
    const searchParams = new URLSearchParams();
    if (params?.category) searchParams.append('category', params.category);
    if (params?.search) searchParams.append('search', params.search);
    if (params?.active !== undefined) searchParams.append('active', params.active.toString());
    const endpoint = `/menu${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;
    return this.request<MenuItem[]>(endpoint);
  }

  async getMenuItem(id: number): Promise<ApiResponse<MenuItem>> {
    return this.request<MenuItem>(`/menu/${id}`);
  }

  async getFeaturedItems(): Promise<ApiResponse<MenuItem[]>> {
    return this.request<MenuItem[]>('/menu/featured/list');
  }

  async getCategories(): Promise<ApiResponse<Category[]>> {
    return this.request<Category[]>('/categories');
  }

  async createOrder(orderData: CreateOrderRequest): Promise<ApiResponse<{ order: Order; order_number: string }>> {
    return this.request<{ order: Order; order_number: string }>('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async getOrder(id: number): Promise<ApiResponse<{ order: Order; order_number: string }>> {
    return this.request<{ order: Order; order_number: string }>(`/orders/${id}`);
  }

  async healthCheck(): Promise<ApiResponse<{ status: string; timestamp: string; uptime: number }>> {
    return this.request<{ status: string; timestamp: string; uptime: number }>('/health');
  }
}

export const apiService = new ApiService(API_BASE_URL);

// Formateadores
export const formatPrice = (price: number) =>
  new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', minimumFractionDigits: 0 }).format(price);

export const formatOrderNumber = (id: number) => `SK-${id.toString().padStart(6, '0')}`;

export const formatDate = (dateStr: string) =>
  new Intl.DateTimeFormat('es-CL', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(dateStr));

// Constantes
export const ORDER_STATUSES = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  READY: 'ready',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

export const PAYMENT_METHODS = { EFECTIVO: 'efectivo', TARJETA: 'tarjeta', TRANSFERENCIA: 'transferencia' } as const;
export const DELIVERY_METHODS = { DELIVERY: 'delivery', PICKUP: 'pickup' } as const;

// Hooks con React Query v5
export const useMenuItems = (params?: { category?: string; search?: string; active?: boolean }) =>
  useQuery({
    queryKey: ['menuItems', params],
    queryFn: () => apiService.getMenuItems(params),
  });

export const useMenuItem = (id: number) =>
  useQuery({
    queryKey: ['menuItem', id],
    queryFn: () => apiService.getMenuItem(id),
  });

export const useFeaturedItems = () =>
  useQuery({
    queryKey: ['featuredItems'],
    queryFn: () => apiService.getFeaturedItems(),
  });

export const useCategories = () =>
  useQuery({
    queryKey: ['categories'],
    queryFn: () => apiService.getCategories(),
  });

export const useOrder = (id: number) =>
  useQuery({
    queryKey: ['order', id],
    queryFn: () => apiService.getOrder(id),
  });

export const useHealthCheck = () =>
  useQuery({
    queryKey: ['health'],
    queryFn: () => apiService.healthCheck(),
  });
