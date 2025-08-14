import React from "react";
import { useQuery } from "@tanstack/react-query";

const PostById = ({id}) => {
  const fetchPosts = async (id) => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    if (!res.ok) {
      throw new Error("Error while fetching data");
    }
    const data = await res.json();
    return data;
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["posts", id],
    queryFn: fetchPosts(id),
    staleTime: 5000
  });

  if (isLoading) return <p>loading...</p>;
  if (error) return <p>Error occcured {error.message} </p>;

  return (
    <>
        <p >{data?.title}</p>
    </>
  );
};

export default PostById;
