import React from 'react'
import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id, title, featuredImage}) {
    const imageUrl = appwriteService.getFileView(featuredImage);
    
    
  return (
    <Link to={`/post/${$id}`} className='block h-full'>
        <div className='group h-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md'>
            <div className='aspect-[4/3] w-full overflow-hidden bg-slate-200'>
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={title}
                        className='h-full w-full object-cover transition duration-300 group-hover:scale-105'
                    />
                ) : (
                    <div className='flex h-full items-center justify-center px-4 text-center text-sm font-medium text-slate-500'>
                        No image
                    </div>
                )}
            </div>
            <div className='p-4'>
                <h2 className='line-clamp-2 text-lg font-bold text-slate-950'>
                    {title}
                </h2>
                <p className='mt-2 text-sm font-medium text-blue-600'>Read post</p>
            </div>
        </div>
    </Link>
  )
}


export default PostCard
