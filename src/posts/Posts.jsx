import useFetch from "../hooks/useFetch";
import PostsList from "./PostsList";
import User from "../User";

function Posts() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/posts",
  );

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <User />
      <h1>Your Posts are here!</h1>
      <PostsList posts={data} />
    </div>
  );
}

export default Posts;
