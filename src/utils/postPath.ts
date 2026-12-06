export const FEDPILOT_POST_SLUG = 'fl/fedpilot'

export function getPostPath(slug: string) {
	return slug === FEDPILOT_POST_SLUG ? `/${slug}/` : `/post/${slug}/`
}
