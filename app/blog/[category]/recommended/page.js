"use client";

import BlogLayout from '../../blogcomponents/BlogLayout';
import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation'; 
import { getDocs, collection, query, where } from 'firebase/firestore';
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { BiCategory } from "react-icons/bi";
import { FaRegComment } from "react-icons/fa";
import { GrLike } from "react-icons/gr";
import Link from 'next/link';
import Image from 'next/image';
import Head from 'next/head';

// Internal Components
import StaticData from '@/components/StaticData';
import Loading from '@/components/Loading';
import { fireDb } from '@/components/firebase';

const ComponentName = () => {
    // 1. Get the dynamic category from the URL using useParams
    const params = useParams();
    const category = params?.category;

    // 2. State Management
    const [postlist, setPostlist] = useState([]);
    const [filteredPosts, setFilteredPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [canonicalUrl, setCanonicalUrl] = useState('');

    // 3. Fetching Data and setting Canonical URL
    useEffect(() => {
        const fetchData = async () => {
            if (!category) return;
            
            setLoading(true);
            try {
                // Set Canonical URL based on browser host
                if (typeof window !== 'undefined') {
                    const host = window.location.host;
                    const url = host.includes('.in')
                        ? `https://www.longdrivecars.in/blog/${category}/recommended`
                        : `https://www.longdrivecars.com/blog/${category}/recommended`;
                    setCanonicalUrl(url);
                }

                // Fetch posts for the selected category from Firebase
                const postsQuery = query(
                    collection(fireDb, "blogPost"),
                    where("categoryname", "array-contains", category),
                    where("blog_state", "==", "active")
                );
                
                const querySnapshot = await getDocs(postsQuery);
                const posts = querySnapshot.docs.map(doc => ({ 
                    id: doc.id, 
                    ...doc.data() 
                }));

                // Sort by date (descending)
                const sorted = posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                
                setPostlist(sorted);
                setFilteredPosts(sorted);
            } catch (err) {
                console.error("Firebase Fetch Error:", err);
                setError('Failed to load stories. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [category]);

    // 4. Client-side Search Logic
    useEffect(() => {
        if (!searchQuery.trim()) {
            setFilteredPosts(postlist);
        } else {
            const filtered = postlist.filter(post =>
                post.title?.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setFilteredPosts(filtered);
        }
    }, [searchQuery, postlist]);

    if (loading) return <Loading />;
    if (error) return <div className="p-20 text-center text-red-500">{error}</div>;

    return (
        <BlogLayout onSearch={setSearchQuery} catg={category} recommended={true}>
            <Head>
                <title>No Deposit | Unlimited Kms - Recommended Stories</title>
                <meta name="description" content="Self-drive cars start at 62/hr. Unlimited km and no deposit." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>

            <div className="flex flex-col lg:flex-row">
                {/* Sidebar Section */}
                <div className="w-full lg:w-2/5 bg-white lg:pt-24 px-4 lg:pl-20 lg:sticky lg:top-0 h-fit">
                    <div className="flex flex-wrap flex-col gap-y-9 capitalize items-center py-7">
                        <p className="flex items-center gap-2 text-sm lg:text-base text-gray-500">
                            <span className="font-medium text-black">{category}</span>
                            <MdOutlineKeyboardArrowRight size={20} />
                            <span>Recommended stories</span>
                        </p>

                        <h1 className="text-center text-2xl lg:text-4xl font-semibold lg:w-80 leading-relaxed">
                            Recommended stories in "{category}"
                        </h1>
                    </div>
                </div>

                {/* Posts Section */}
                <div className="w-full lg:w-3/5 bg-slate-50 pt-7 lg:pt-24 px-4 lg:pl-10 min-h-screen">
                    <div className="flex flex-col gap-6 max-w-3xl">
                        {filteredPosts.length > 0 ? (
                            filteredPosts.map((post) => (
                                <div
                                    key={post.id}
                                    className="border-b border-gray-200 flex flex-row gap-4 pb-6 items-start"
                                >
                                    {/* Text Content */}
                                    <div className="w-2/3 lg:w-3/4">
                                        <Link 
                                            href={`/blog/posts/${post.slug?.toLowerCase().replace(/ /g, "-")}`}
                                            className="group"
                                        >
                                            <h2 className="mb-2 font-bold text-lg lg:text-2xl group-hover:text-orange-500 transition-colors">
                                                {post.title}
                                            </h2>
                                        </Link>
                                        
                                        <p className="text-gray-600 text-sm lg:text-base line-clamp-2 mb-4">
                                            {post.description}
                                        </p>

                                        <div className="flex items-center gap-4 text-xs text-gray-500">
                                            <span className="hidden sm:block">{StaticData(post?.time?.seconds)}</span>
                                            <div className="flex items-center gap-1">
                                                <BiCategory className="text-blue-400" />
                                                <span>{Array.isArray(post.categoryname) ? post.categoryname[0] : post.categoryname}</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className="flex items-center gap-1"><GrLike size={12} /> {post.likes || 0}</span>
                                                <span className="flex items-center gap-1"><FaRegComment size={12} /> {post.comments?.length || 0}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Thumbnail Image */}
                                    <div className="w-1/3 lg:w-1/4">
                                        <Link href={`/blog/posts/${post.slug?.toLowerCase().replace(/ /g, "-")}`}>
                                            {post.coverimages ? (
                                                <Image
                                                    className="rounded-md object-cover aspect-[4/3]"
                                                    src={post.coverimages}
                                                    alt={post.cialt || "Post thumbnail"}
                                                    width={400}
                                                    height={300}
                                                />
                                            ) : (
                                                <div className="bg-gray-200 rounded-md aspect-[4/3] flex items-center justify-center text-gray-400 text-xs">No Image</div>
                                            )}
                                        </Link>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="py-20 text-center">
                                <p className="text-gray-500">No stories found in this category.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </BlogLayout>
    );
};

export default ComponentName;