import React, { useState, useEffect } from 'react'
import { Container, PostForm } from "../components/index.js"
import { useNavigate, useParams } from "react-router-dom"
import appwriteService from "../appwrite/config.service.js"

function EditPost() {

    const [post, setPost] = useState([])
    const { slug } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (slug) {
            appwriteService.getSinglePost(slug).then((post) => {
                if (post) {
                    setPost(post)
                }
            })
        } else {
            navigate("/")
        }
    },
        [slug, navigate])

    return post ? (
        <div className="py-8">
            <Container >
                <PostForm post={post} />
            </Container>
        </div>
    ) : null

}

export default EditPost