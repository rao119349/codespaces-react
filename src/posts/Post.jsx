function Post({ post }) {
  function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  const title = capitalizeFirstLetter(post.title);
  const body = capitalizeFirstLetter(post.body);

  return (
    <li key={post.id}>
      <h2>{title}</h2>
      <p>{body}</p>
    </li>
  );
}

export default Post;
