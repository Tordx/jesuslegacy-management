import api from '@/lib/axios'

export type Ministries = {
  id: string;
  name: string;
  slug: string;
  description: string;
  created_at: string;
  created_by: number;
  updated_at: string;
  is_active: boolean;
  path: string;
}

export interface MinistriesProps {
  status: boolean;
  data: Ministries[];
  meta: {
    total: number;
    totalPages: number;
    page: number;
  }
}


export class MinistriesService {
  /**
   * Fetch all products with seller info
   */

  static productMock: Ministries = {
    id: "",
    name: "",
    slug: "",
    description: "",
    created_at: "",
    created_by: 0,
    updated_at: "",
    is_active: true,
    path: "",
  };

  /**
   * Fetch product by ID
   */
  static async getById(
    id: number
  ): Promise<Ministries | null> {
    const response = await api.get(`products/getById`, {
      params: {
        id
      }
    });
    const data = response.data as Ministries | null;
    return data || null;
  }

  /**
   * Paginated fetch
   */
  static async getPaginated(page: number) {

    const response = await api.get('admin/dashboard/ministries/paginated', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      params: { page }
    })

    const data = response.data as MinistriesProps
    return data;
  }

  /**
   * Add a new product
   */
  static async add(product: Omit<Ministries, 'id' | 'created_at'>) {
    const response = await api.post('products/add', product, {
      headers: { 'Content-Type': 'application/json' }
    })
    return response.data as Ministries
  }

  static async update(id: number, updates: Partial<Omit<Ministries, 'id' | 'created_at'>>) {
    const response = await api.put(`products/${id}/update`, updates, {
      headers: { 'Content-Type': 'application/json' }
    })
    return response.data as Ministries
  }

  static async delete(id: number) {
    const response = await api.delete(`products/${id}/delete`, {
      headers: { 'Content-Type': 'application/json' }
    })
    return response.data
  }
}