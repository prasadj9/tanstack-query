import React from "react";
import { useQuery } from "@tanstack/react-query";

const Posts = () => {
  const fetchPosts = async () => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
    if (!res.ok) {
      throw new Error("Error while fetching data");
    }
    const data = await res.json();
    return data;
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts(),
    staleTime: 5000
  });

  if (isLoading) return <p>loading...</p>;
  if (error) return <p>Error occcured {error.message} </p>;

  return (
    <>
      {data?.map((post) => (
        <p key={post.id}>{post?.title}</p>
      ))}
    </>
  );
};

export default Posts;
