import { auth } from "@/lib/auth";
import { getPostBySlug } from "@/lib/db/queries";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import Container  from "@/components/layout/container";
import PostForm from "@/components/post/post-form";
async function EditPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
    const {slug}=await params;
    const session=await auth.api.getSession({headers:await headers()})

    if(!session|| !session?.user)redirect('/');

    const post=await getPostBySlug(slug);
    if(!post)notFound();

    if(post.authorId!==session.user.id)notFound();
    return <Container>
        <h1 className="max-w-2xl font-bold mb-6 mt-10 text-4xl">Edit Post</h1>
        <PostForm post={post} isEditing={true}/>
    </Container>
    
}

export default EditPostPage