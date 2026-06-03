import api from "@/lib/axios";

export interface Home {
	id: string;
	path: string;
	created_at: string;
	updated_at: string;
	created_by: string | undefined;
	updated_by: string | undefined;
	position: number;
}

export interface Banner {
	id: string;
	path: string;
	created_at: string;
	updated_at: string;
	location: string;
}

export interface Quote {
	id: string;
	text: string;
	created_at: string;
	location: string;
}

export type HomeProps = {
	data: Home[],
	meta: {
		totalPages: number;
		page: number;
	}
}

export type BannerProps = {
	status: boolean,
	data: {
		banner: Banner[],
		quote: Quote[],
	},
}

export default class HomeServices {

	static HomeMock: Home = {
		id: "",
		path: "",
		created_at: "",
		updated_at: "",
		created_by: undefined,
		updated_by: undefined,
		position: 0,
	}

	static async getAll() {

		const response = await api.get('home/gallery', {
			method: 'GET',
			headers: { 'Content-Type': 'application/json' },
		})

		const data = response.data.data as HomeProps;

		return data;
	}

	static async getPaginated(page: number) {
		const response = await api.get('admin/dashboard/home/gallery/paginated', {
			method: 'GET',
			headers: { 'Content-Type': 'application/json' },
			params: {
				page
			}
		})

		const res = response.data as HomeProps;
		return res;
	}

	static async add(data: Home) {
		const { path } = data;
		const res = await api.post('admin/dashboard/home/gallery/add', {
			path,
		})
		return res.data;
	}

	static async update(data: Home, type: string) {
		const { id, path } = data;
		if (type === 'update') {
			const res = await api.put(`admin/dashboard/home/gallery/${id}/update`, {
				path,
			});
			return res.data
		} else if (type === 'delete') {
			const res = await api.delete(`admin/dashboard/home/gallery/${id}/delete`);
			return res.data
		}

	}

	static async getBanner(location: string) {
		const response = await api.get(`admin/dashboard/home/banner/`, {
			method: 'GET',
			params: {
				location
			}
			
		})
		console.log(response.data)
		const data = response.data as BannerProps;
		return data
	}

	static async updateBanner(data: Banner, file: File) {
		const formData = new FormData();

		formData.append("file", file);
		formData.append("id", data.id);
		formData.append("location", data.location);

		const res = await api.put(
			"admin/dashboard/home/banner/update",
			formData,
			{
				withCredentials: true,
				headers: {
					"Content-Type": undefined,
				},
				transformRequest: [(data) => data],
			},
		);

		return res.data;
	}

	static async updateQuote(id: string, text: string) {
		const res = await api.put(
			"admin/dashboard/home/quote/update",
			{
				id,
				text,
			},
			{
				withCredentials: true,
				headers: {
					"Content-Type": "application/json",
				},
			},
		);

		return res.data as { success: boolean };
	}
}