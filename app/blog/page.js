"use client";

import { useEffect, useState } from "react";
import { fireDb } from "@/components/firebase";
import { getDocs, collection, where, query } from "firebase/firestore";
import BlogLayout from "./blogcomponents/BlogLayout";
import Link from "next/link";
import { GoDotFill } from "react-icons/go";
import { MdExpandMore } from "react-icons/md";
import RandomPosts from "./blogcomponents/RandomPosts";

export default function Page() {
  const [posts, setPosts] = useState([]);
  const [sortedPosts, setSortedPosts] = useState([]);
  const [isMounted, setIsMounted] = useState(false);
  const [loading, setLoading] = useState(true); // Added loading state

  useEffect(() => {
    setIsMounted(true);
    
    const fetchPosts = async () => {
      try {
        if (!fireDb) return; 

        const postsQuery = query(
          collection(fireDb, "blogPost"),
          where("blog_state", "==", "active"),
          where("blogfor", "==", "zuget")
        );

        const snapshot = await getDocs(postsQuery);
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        const sorted = [...data].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

        setPosts(data);
        setSortedPosts(sorted);
      } catch (err) {
        console.error("Firebase Fetch Error:", err);
      } finally {
        setLoading(false); // Turn off loader when call completes
      }
    };

    fetchPosts();
  }, []);

  if (!isMounted) {
    return <div className="min-h-screen bg-white" />; 
  }

  return (
    <BlogLayout catg="Blog">
      <div className="xl:px-32 lg:px-12 flex flex-col items-center bg-white helvetica-font text-black min-h-[50vh]">

        <div className="lg:py-10 py-5 text-center">
          <p className="text-4xl font-semibold pb-3">Blogs</p>

          <ul className="flex justify-center items-center gap-3">
            <li>Topic</li>
            <li><GoDotFill /></li>
            <li>{loading ? "..." : posts.length} stories</li>
          </ul>
        </div>

        {/* Conditional Rendering: Show loading spinner or content */}
        {loading ? (
          <div className="flex justify-center items-center py-20 w-full">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#793FDF]"></div>
          </div>
        ) : (
          <RandomPosts data={posts} />
        )}
      </div>

      {!loading && (
        <div className="py-5 lg:pl-36 pl-3">
          <Link href={`/blog/travel`} className="flex space-x-2">
            <span className="border-2 text-black rounded-full p-2 text-sm flex items-center space-x-2 hover:bg-zinc-50 transition-colors">
              <span>See more</span>
              <MdExpandMore className="text-lg" />
            </span>
          </Link>
        </div>
      )}

    </BlogLayout>
  );
}

export const runtime = 'nodejs';