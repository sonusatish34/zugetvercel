"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation'; // Use useParams instead of useRouter
import { fireDb } from '@/components/firebase'; // Adjust path to your firebase config
import { getDocs, collection, query, where } from 'firebase/firestore';
import PostsListing from '../blogcomponents/PostsListing';
import BlogLayout from '../blogcomponents/BlogLayout';
import { GoDotFill } from "react-icons/go";
import Link from 'next/link';
import Loading from '@/components/Loading'; // Adjust path
import { MdExpandMore } from "react-icons/md";
import RandomPosts from '../blogcomponents/RandomPosts';

const CategoryPage = () => {
    const [postlist, setPostlist] = useState([]);
    const [randomPostlist, setRandomPostlist] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredPosts, setFilteredPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    // Get the dynamic [category] from the URL
    const params = useParams();
    const category = params?.category;

    useEffect(() => {
        if (!category) return;

        const fetchCatAndPosts = async () => {
            setLoading(true);
            try {
                // Fetch posts for the selected category
                const postsQuery = query(
                    collection(fireDb, "blogPost"),
                    where("categoryname", "array-contains", category),
                    where("blog_state", "==", "active"),
                    where("blogfor", "==", "zuget")
                );
                
                const postsQuerySnapshot = await getDocs(postsQuery);
                const posts = postsQuerySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                const sortedPosts = posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                setPostlist(sortedPosts);

                // Fetch random posts
                const postsQuery2 = query(
                    collection(fireDb, "blogPost"),
                    where("blog_state", "==", "active"),
                    where("blogfor", "==", "zuget")
                );
                const postsQuerySnapshot2 = await getDocs(postsQuery2);
                const posts2 = postsQuerySnapshot2.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                setRandomPostlist(posts2);

            } catch (err) {
                setError('Failed to load data');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchCatAndPosts();
    }, [category]);

    useEffect(() => {
        if (searchQuery) {
            const filtered = postlist.filter(post =>
                post.title.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setFilteredPosts(filtered);
        } else {
            setFilteredPosts(postlist);
        }
    }, [searchQuery, postlist]);

    if (loading) return <Loading />;
    if (error) return <div className="text-center py-20">Error: {error}</div>;

    return (
        <div>
            <BlogLayout onSearch={setSearchQuery} catg={category}>
                <div className='xl:px-32 lg:px-12 helvetica-font text-black'>
                    <div className='lg:py-10 py-5 justify-center sm:justify-items-center px-[6px]'>
                        <p className="capitalize text-4xl text-center font-semibold lg:pt-3 pb-3 buch-font">
                            {decodeURIComponent(category)}
                        </p>
                        <ul className='flex justify-center items-center pt-2 gap-3'>
                            <li>Topic</li>
                            <li><GoDotFill /></li>
                            <li>{postlist?.length} stories</li>
                        </ul>
                        <div className='text-center flex justify-center lg:pt-10 pt-4'>
                            <PostsListing catg={category} data={filteredPosts} />
                        </div>
                        <RandomPosts data={randomPostlist} />
                    </div>
                </div>
                <div className="py-2 pb-9 lg:py-5 flex flex-row xl:pl-36 lg:pl-20 pl-3 helvetica-font">
                    <Link href={`/blog/${category ? category + '/' : ''}recommended`} className="flex space-x-2">
                        <span className="border-2 text-white rounded-full p-2 bg-[#1859c9] text-sm flex items-center space-x-2">
                            <span>See more</span>
                            <MdExpandMore className="text-lg" />
                        </span>
                    </Link>
                </div>
            </BlogLayout>
        </div>
    );
};

export default CategoryPage;