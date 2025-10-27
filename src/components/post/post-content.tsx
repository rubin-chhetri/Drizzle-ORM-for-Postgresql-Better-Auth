import { PostContentProps } from '@/lib/types'
import React from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card'
import { Car, Pencil } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { Button } from '../ui/button'
import Link from 'next/link'
import DeletePostButton from './delete-post-button'

function PostContent({post,isAuthor}:PostContentProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle className="text-2xl font-semibold">{post.title}</CardTitle>
            <CardDescription>By {post.author.name} - {formatDate(post.createdAt)}</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground text-lg mb-6">{post.description}</p>
            <p className="text-blaxk font-bold text-4xl mb-6">{post.content}</p>
        </CardContent>
        {isAuthor && (
            <CardFooter>
                <div className="flex gap-2">
                    <Button variant={`outline`} asChild size={`sm`}>
                        <Link href={`/post/edit/${post.slug}`}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                        </Link>
                    </Button>
                    <DeletePostButton postId={post.id}/>
                </div>
            </CardFooter>
        )}
    </Card>
  )
}

export default PostContent