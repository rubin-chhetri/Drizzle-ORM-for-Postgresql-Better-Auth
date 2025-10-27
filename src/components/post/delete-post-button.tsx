"use client"
import {DeletePostButtonProps} from "@/lib/types"
import { Button } from "../ui/button"
import { Trash2 } from "lucide-react"
import { useState } from "react"
import { deletePost } from "@/actions/post-actions"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { fi } from "zod/v4/locales"


function DeletePostButton({postId}:DeletePostButtonProps) {
  const [deleting,setDeleting]=useState(false)
  const router=useRouter()
  async function handleDelete(){
    setDeleting(true)
    try {
      const res = await deletePost(Number(postId))
      if(res.success){
        toast('Post deleted successfully.');
        router.push('/');
        router.refresh();
      }else{
        toast(res.message);
      }
    } catch (error) {
      toast('Failed to delete post. Please try again.');
    }finally{
      setDeleting(false)
    }
  }
  return (
    <Button onClick={handleDelete} variant={`destructive`} size={`sm`}>
      <Trash2 className="h-4 w-4 "/>
      {deleting?'Deleting...':'Delete'}
    </Button>
  )
}

export default DeletePostButton