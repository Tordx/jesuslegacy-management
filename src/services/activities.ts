import api from '@/lib/axios'

export type Activities = {
  id: string;
  title: string;
  location: string;
  slug: string;
  description: string;
  created_at: string;
  created_by: number;
  updated_at: string;
  activity_date: string;
  path: string;
}

export interface ActivityImages {
  id: string;
  activity_id: string;
  image_url: string;
  caption: string;
  created_at: string;
  updated_at: string;
}

export interface ActivitiesProps {
  status: boolean;
  data: Activities[];
  meta: {
    total: number;
    totalPages: number;
    page: number;
  }
}


export class ActivitiesService {
  /**
   * Fetch all products with seller info
   */

  static productMock: Activities = {
    id: "",
    location: "",
    title: "",
    slug: "",
    description: "",
    created_at: "",
    created_by: 0,
    updated_at: "",
    activity_date: "",
    path: "",
  };

  /**
   * Paginated fetch
   */
  static async getPaginated(page: number) {

    const response = await api.get('admin/dashboard/activities/paginated', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      params: { page }
    })

    const data = response.data as ActivitiesProps
    return data;
  }

  static async getImages(id: string) {
    const response = await api.get(`admin/dashboard/activities/${id}/images`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    })
    return response.data.data as ActivityImages[]
  }


  static async patch(
    id: string,
    data: Partial<Activities>,
    banner: File | null,
    images: File[] | null
  ) {
    const formData = new FormData();

    formData.append("id", id);
    formData.append('activity_date', data.activity_date!);
    formData.append('title', data.title!);
    formData.append('description', data.description!);
    formData.append('location', data.location!);
    formData.append('path', data.path!);
    if (banner instanceof File) {
      formData.append("banner", banner);
    }

    if (images && images.length > 0) {
      images.forEach((img) => {
        if (img instanceof File) {
          formData.append("images", img);
        }
      });
    }

    const response = await api.patch(
      `admin/dashboard/activities/${id}/update`,
      formData,
      {
				withCredentials: true,
				headers: {
					"Content-Type": undefined,
				},
				transformRequest: [(data) => data],
			},
    );

    return response.data;
  }


  static async delete(id: string, channel: string) {
    const response = await api.delete(`admin/dashboard/activities/${id}/delete`, {
      headers: { 'Content-Type': 'application/json' },
      params: { channel }
    })
    return response.data
  }
}