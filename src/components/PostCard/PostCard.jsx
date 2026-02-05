import './PostCard.css'

const PostCard = (props) => {
	return (
		<article className="post-card">
			<h2 className="post-card__title">{props.title}</h2>
			<p className="post-card__body">{props.body}</p>
		</article>
	)
}

export default PostCard
