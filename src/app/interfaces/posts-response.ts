export interface PostsResponse {
    first: number | null;
    prev: number | null;
    next: number | null;
    last: number | null;
    pages: number | null;
    items: number | null;
    data: Post[];
}

export interface Post {
    id: number;
    title: string;
    content: string;
    category: string;
    tags: string[];
    author: string;
    date: Date;
}
