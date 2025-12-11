import React, { useEffect, useState } from 'react'
import appwriteService from "../appwrite/config.service"
import { Container, PostCard } from "../components"

function AllPosts() {

    const [posts, setPosts] = useState([])

    useEffect(() => {
        appwriteService.getAllPosts([]).then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])


    return (
        <div>AllPosts</div>
    )
}

export default AllPosts