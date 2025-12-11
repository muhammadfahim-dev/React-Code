import { Account, Client, ID } from "appwrite"
import config from "../config/config.js"


class AuthService {
    client = new Client()
    account;

    constructor() {
        this.client
            .setEndpoint(config.appwriteURL)
            .setProject(config.appwriteProjectId)

        this.account = new Account(this.client)
    }

    async createAccount({ email, password, name }) {
        try {
            const createdUser = await this.account.create(ID.unique(), email, password, name)

            if (createdUser) {
                // login user
                return this.login({ email, password })
            } else {
                return createdUser
            }
        } catch (error) {
            console.log("appwrite service :: createAccount :: error", error)
        }
    }

    async login({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession(email, password)
        } catch (error) {
            console.log("appwrite service :: login :: error", error)
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get()
        } catch (error) {
            console.log("appwrite service :: getCurrentUser :: error", error)
        }
    }

    async logout() {
        try {
            await this.account.deleteSessions()
        } catch (error) {
            console.log("appwrite service :: logout :: error", error)
        }
    }
}


const autherService = new AuthService()
export default autherService