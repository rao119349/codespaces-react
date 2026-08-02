import Post from "./Post";

function PostsList({ posts }) {
  return (
    <ul>
      {posts.map((post) => (
        <Post post={post} key={post.id} />
      ))}
    </ul>
  );
}

export default PostsList;
