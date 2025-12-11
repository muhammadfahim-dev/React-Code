import { Client, Storage, Databases, ID, Query } from "appwrite"
import config from "../config/config.js"


class Service {F
    client = new Client()
    databases;
    storage;

    constructor() {
        this.client
            .setEndpoint(config.appwriteURL)
            .setProject(config.appwriteProjectId)

        this.databases = new Databases(this.client)
        this.storage = new Storage(this.client)
    }

    async createPost({ title, content, featuredImage, userId, slug, status }) {
        try {
            await this.databases.createDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    userId,
                    featuredImage,
                    status
                }
            )
        } catch (error) {
            console.log("appwrite service :: createPost :: error", error)
        }
    }

    async updatePost(slug, { title, content, featuredImage, userId, status }) {
        try {
            return await this.databases.updateDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    userId,
                    status,
                    featuredImage
                }
            )
        } catch (error) {
            console.log("appwrite service :: updatePost :: error ", error)
        }
    }

    async deletePost(slug) {
        try {
            await this.databases.deleteDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug
            )

            return true
        } catch (error) {
            console.log("apapwrite service :: deletePost :: error", error)
            return false
        }
    }

    async getOnePost(slug) {
        try {
            return await this.databases.getDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug
            )
        } catch (error) {
            console.log("appwrite service :: getOnePost :: error", error)
        }
    }

    async getAllPosts(queries = [Query.equal("status", "active")]) {
        try {
            return await this.databases.listDocuments(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                queries
            )
        } catch (error) {
            console.log("appwrite service :: getAllPosts :: error", error)
        }
    }

    async uploadFile(file) {
        try {
            return await this.storage.createFile(
                config.appwriteStorageId,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log("appwrite service :: uploadFile :: error", error)
        }
    }

    async deleteFile(fileId) {
        try {
            await this.storage.deleteFile(
                config.appwriteStorageId,
                fileId
            )

            return true
        } catch (error) {
            console.log("appwrite service :: deleteFile :: error ", error)
            return false
        }
    }

    async getFilePreview(fileId) {
        this.storage.getFilePreview(
            config.appwriteStorageId,
            fileId
        )
    }
}


const service = new Service()
export default service