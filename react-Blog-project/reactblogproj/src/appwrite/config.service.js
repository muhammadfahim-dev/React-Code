import { Client, ID, Databases, Storage, Query } from "appwrite";
import config from "../config/config.js";


class Service {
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


    async createPost({ title, content, slug, userId, status, featuredImage }) {
        try {
            return await this.databases.createDocument(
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
            console.log("Appwrite service :: database service ::", error)
        }
    }

    async updatePost(slug, { title, content, userId, status, featuredImage }) {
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
            console.log("appwrite service :: update post :: error ", error)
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
            console.log("appwrite service :: deletePost :: error", error)
            return true
        }
    }

    async getSinglePost(slug) {
        try {
            return await this.databases.getDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug
            )

        } catch (error) {
            console.log("appwrite service :: getSinglePost :: error ", error)

            return false
        }
    }

    async getAllPosts(queries = [Query.equal("status", "active")]) {
        try {
            return await this.databases.listDocuments(
                config.appwriteDatabaseId,
                config.appwriteProjectId,
                queries
            )

        } catch (error) {
            console.log("appwrite service :: getAppPosts :: error", error)
            return false
        }
    }

    // storage services

    async createFile(file) {
        try {
            return await this.storage.createFile(
                config.appwriteBucketId,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log("appwrite service :: createFile :: error", error)
            return false
        }
    }

    async deleteFile(fileId) {
        try {
            await this.storage.deleteFile(
                config.appwriteBucketId,
                fileId
            )

            return true
        } catch (error) {
            console.log("appwrite service :: deleteFile :: error", error)
            return false
        }
    }

    getFilePreview(fileId) {
        this.storage.getFilePreview(
            config.appwriteBucketId,
            fileId
        )
    }
}

const service = new Service()
export default service