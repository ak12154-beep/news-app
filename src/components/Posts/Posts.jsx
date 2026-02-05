import { useEffect, useState } from 'react'
import PostCard from '../PostCard/PostCard'
import './Posts.css'

const Posts = () => {
	const [posts, setPosts] = useState([])

	useEffect(() => {
		fetch('https://jsonplaceholder.typicode.com/posts')
			.then((response) => {
				return response.json()
			})
			.then((data) => {
				setPosts(data)
			})
	}, [])

	return (
		<section className="posts">
			<div className="posts__container">
				{posts.map((post) => (
					<PostCard key={post.id} title={post.title} body={post.body} />
				))}
			</div>
		</section>
	)
}

export default Posts
