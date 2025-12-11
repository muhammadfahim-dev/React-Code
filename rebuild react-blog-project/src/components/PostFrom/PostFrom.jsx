import React, { useCallback, useEffect } from 'react'
import { Input, Button, RTE, Select } from "../index.js"
import appwriteService from "../../appwrite/config.service.js"
import { useForm } from 'react-hook-form'
import { useSelector } from 'react-redux'
import { data, useNavigate } from 'react-router-dom'


function PostFrom({ post }) {

    const { register, handleSubmit, setValue, getValues, control, watch } = useForm({
        defaultValues: {
            title: post?.title || "",
            content: post?.content || "",
            slug: post?.slug || "",
            status: post?.status || "active",
        }
    })

    const navigate = useNavigate()
    const userData = useSelector((state) => state.auth.userData)

    const onSubmit = async (data) => {
        if (post) {
            const file = await data.image[0] ? appwriteService.uploadFile(data.image[0]) : null

            if (file) {
                await appwriteService.deleteFile(post.featuredImage)
            }

            const dbPost = await appwriteService.updatePost(post.$id, {
                ...data,
                featuredImage: file ? file.$id : undefined
            })

            if (dbPost) {
                navigate(`/post/${post.$id}`)
            }
        } else {
            const file = await appwriteService.uploadFile(data.image[0])

            if (file) {

                const fileId = file.$id
                data.featuredImage = fileId

                const dbPost = await appwriteService.createPost({
                    ...data,
                    userId: userData.$id
                })

                if (dbPost) {
                    navigate(`/post/${post.$id}`)
                }
            }
        }
    }

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string") {
            return value
                .trim()
                .toLocaleLowerCase(/\s+/g, "-")
                .replace(/[^a-z0-9-]/g, "")
        }

        return ""
    }, [])

    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true })
            }
        })

        return () => {
            subscription.unsubscribe()
        }
    }, [watch, setValue, slugTransform])

    return (
        <form onSubmit={handleSubmit(onsubmit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    type='text'
                    className=''
                    {...register("title", { required: true })}
                />

                <Input
                    type='text'
                    label="slug"
                    className=''
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.target.value), { shouldValidate: true })
                    }}
                />

                <RTE label="Content :" control={control} defaulValue={getValues("content")} name="content" />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Image : "
                    type='file'
                    className='mb-4'
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: true })}
                />

                {post &&
                    <div className="w-full mb-4">
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className='rounded-lg'
                        />
                    </div>
                }

                <Select
                    options={["active", "inactive"]}
                    label="Status : "
                    className='mb-4'
                    {...register("status", { required: true })}
                />

                <Button
                    type='submit'
                    bgColor={post ? 'bg-green-500' : undefined}
                >{post ? "update" : "submit"}</Button>
            </div>
        </form>
    )
}

export default PostFrom