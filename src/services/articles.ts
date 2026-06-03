import api from "@/lib/axios";

export interface Articles {
	id: number;
	title: string;
	html: string;
	created_at: string;
	updated_at: string;
	visit_count: number;
	created_by: string | undefined;
	updated_by: string | undefined;
}

export type ArticleProps = {
	data: Articles[],
	meta: {
		totalPages: number;
		page: number;
	}

}

export default class ArticleServices {

	static ArticleMock: Articles = {
		id: 0,
		title: "",
		html: "",
		created_at: "",
		updated_at: "",
		visit_count: 0,
		created_by: undefined,
		updated_by: undefined,
	}

	static async getAll() {

		const response = await api.get('articles', {
			method: 'GET',
			headers: { 'Content-Type': 'application/json' },
		})

		const data = response.data.data as ArticleProps;

		return data;
	}

	static async getPaginated(page: number) {
		const response = await api.get('admin/dashboard/articles/paginated', {
			method: 'GET',
			headers: { 'Content-Type': 'application/json' },
			params: {
				page
			}
		})

		const res = response.data as ArticleProps;
		return res;
	}

	static async add(data: Articles) {
		const { title, html } = data;
		const res = await api.post('admin/dashboard/articles/add', {
			title,
			html,
		})
		return res.data;
	}

	static async update(data: Articles, type: string) {
		const { id, html, title } = data;
		if (type === 'update') {
			const res = await api.put(`admin/dashboard/articles/${id}/update`, {
				html,
				title,
			});
			return res.data
		} else if (type === 'delete') {
			const res = await api.delete(`admin/dashboard/articles/${id}/delete`);
			return res.data
		}

	}
}