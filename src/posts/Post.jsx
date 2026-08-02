function Post({ post }) {
  return (
    <li key={post.id}>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </li>
  );
}

export default Post;
