"use client";

import z from "zod";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { createPost, updatePost } from "@/actions/post-actions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

//post form schema for validation

const postSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters long")
    .max(255, "Title must be at most 255 characters long"),
  description: z
    .string()
    .min(5, "Content must be at least 5 characters long")
    .max(255, "Content must be at most 255 characters long"),
  content: z.string().min(10, "Content must be at least 10 characters long"),
});

interface PostFormProps {
  isEditing?: boolean;
  post?: {
    id: number;
    title: string;
    description: string;
    content: string;
  };
}

type PostFormValues = z.infer<typeof postSchema>;
function PostForm({isEditing,post}:PostFormProps) {

    const [isPending, startTransition] = useTransition();
    const router=useRouter();

    const {register,handleSubmit, formState: {errors}}=useForm<PostFormValues>({
        resolver:zodResolver(postSchema),
        defaultValues:isEditing &&post? {
            title: post.title,
            description: post.description,
            content: post.content,
          }:{
            title: "",
            description: "",
            content: "",
          },
    })

    const onFormSubmit=async(data:PostFormValues)=>{
        startTransition(async()=>{
            try {
                const formData=new FormData();
                formData.append('title',data.title);
                formData.append('description',data.description);
                formData.append('content',data.content);

                let res;
                if(isEditing && post){
                    res=await updatePost(post.id,formData);
                }else
                res=await createPost(formData);
                console.log(res);
                if(res.success){
                    toast(isEditing?'Post updated successfully.':'Post created successfully.');
                    router.refresh();
                    router.push('/');
                }else{
                    toast(res.message);
                }
            } catch (error) {
                toast(isEditing?'Failed to update post. Please try again.':'Failed to create post. Please try again.');
            }
        })
    }

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onFormSubmit)}>
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" placeholder="Enter post title" {...register("title")} 
        disabled={isPending} />
        {errors?.title && <p className="text-destructive">{errors.title.message}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          placeholder="Enter a short description"
          {...register("description")}
          disabled={isPending}
        />
        {errors?.description && (
          <p className="text-destructive">{errors.description.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="content">Content</Label>
        <Textarea
          id="content"
          className="min-h-[250px] resize-none"
          placeholder="Enter post content"
          {...register("content")}
          disabled={isPending}
        />
        {errors?.content && (
          <p className="text-destructive">{errors.content.message}</p>
        )}
      </div>
       <Button type="submit" className="mt-5 w-full">{isEditing ? 'Update Post' : isPending ? "Saving Post..." : "Create Post"}</Button>
    </form>
  );
}

export default PostForm;
