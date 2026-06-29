import React, {useState, useEffect} from 'react'
import { Container, PostCard } from '../components'
import appwriteService from "../appwrite/config";

function AllPosts() {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        appwriteService.getPosts([]).then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])

  return (
    <div className='w-full py-10'>
        <Container>
            <div className='mb-6'>
                <p className='text-sm font-semibold text-blue-700'>Browse</p>
                <h1 className='text-3xl font-bold text-slate-950'>All posts</h1>
            </div>

            {posts.length === 0 ? (
                <div className='rounded-lg border border-dashed border-slate-300 bg-white px-6 py-12 text-center'>
                    <h2 className='text-xl font-bold text-slate-950'>No posts found</h2>
                    <p className='mt-2 text-slate-600'>Published posts will appear here.</p>
                </div>
            ) : (
                <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                    {posts.map((post) => (
                        <PostCard key={post.$id} {...post} />
                    ))}
                </div>
            )}
        </Container>
    </div>
  )
}

export default AllPosts
