import React, { useEffect, useState } from 'react'
import { Container, PostForm } from "../components"
import { useNavigate } from 'react-router-dom'
import appwriteService from "../appwrite/config.service"
import { useParams } from 'react-router-dom'

function EditPost() {

    const navigate = useNavigate()
    const [post, setPost] = useState(null)
    const { slug } = useParams()

    useEffect(() => {
        if (slug) {
            appwriteService.getOnePost(slug).then((post) => {
                if (post) {
                    setPost(post)
                }
            })
        } else {
            navigate("/")
        }
    }, [slug, navigate])


    return post ? (
        <div className="py-8">
            <Container >
                <PostForm post={post} />
            </Container>
        </div>
    ) : null
}

export default EditPost