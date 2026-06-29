import React, {useEffect, useState} from 'react'
import appwriteService from "../appwrite/config";
import {Container, PostCard} from '../components'
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Home() {
    const [posts, setPosts] = useState([])
    const authStatus = useSelector((state) => state.auth.status)
    const userData = useSelector((state) => state.auth.userData)

    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])
  
    if (posts.length === 0) {
        return (
            <div className="w-full py-12">
                <Container>
                    <div className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white px-6 py-10 text-center shadow-sm">
                        <p className="text-sm font-semibold uppercase tracking-normal text-blue-600">
                            MegaBlog
                        </p>
                        <h1 className="mt-3 text-3xl font-bold text-slate-950">
                            {authStatus ? `Welcome${userData?.name ? `, ${userData.name}` : ''}` : 'Login to read posts'}
                        </h1>
                        <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">
                            {authStatus
                                ? 'No active posts are available right now. Create the first one and start the conversation.'
                                : 'Sign in to explore posts from the community and publish your own ideas.'}
                        </p>
                        <div className="mt-6 flex flex-wrap justify-center gap-3">
                            {authStatus ? (
                                <Link
                                    to="/add-post"
                                    className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                                >
                                    Add Post
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        to="/signup"
                                        className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-100"
                                    >
                                        Sign Up
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </Container>
            </div>
        )
    }
    return (
        <div className='w-full py-10'>
            <Container>
                {authStatus && (
                    <div className='mb-6 flex flex-wrap items-center justify-between gap-3'>
                        <div>
                            <p className='text-sm font-semibold text-blue-700'>Welcome back{userData?.name ? `, ${userData.name}` : ''}</p>
                            <h1 className='text-2xl font-bold text-slate-950'>Latest active posts</h1>
                        </div>
                        <Link
                            to="/add-post"
                            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                        >
                            Add Post
                        </Link>
                    </div>
                )}
                <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                    {posts.map((post) => (
                        <PostCard key={post.$id} {...post} />
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home
