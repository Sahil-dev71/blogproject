import conf from "../conf/conf.js";
import { ID,Databases,Storage,Query ,Client} from "appwrite";
export class Data{
    client=new Client();
    databases;
    bucket;
    constructor(){
        this.client
            .setEndpoint(conf.appwrite_Project_Url)
            .setProject(conf.appwrite_Project_Id);
        this.databases=new Databases(this.client);
        this.bucket=new Storage(this.client);
    }
    async createPost({title,slug,content,featuredImage,userId,status})
    {
        try {
           return await this.createDocument(
                conf.appwrite_Database_Id,
                conf.appwrite_Collection_Id,
                slug,
                {
                    title,content,featuredImage,userId,status
                }
            )
        } catch (error) {
            console.log("Appwrite::CreateDocument::error",error);
            return false;
        }
    }
    async updatePost(slug,{title,content,featuredImage,status})
    {
        try {
            return await this.databases.updateDocument(
                conf.appwrite_Database_Id,
                conf.appwrite_Collection_Id,
                slug,
                {
                    title,content,featuredImage,status
                }
            )
        } catch (error) {
            console.log("Appwrite::UpdateDocumet::error",error);
            return false;
        }
    }
    async deletePost(slug){
        try {
            await this.databases.deleteDocument(
                conf.appwrite_Database_Id,
                conf.appwrite_Collection_Id,
                slug
            ) 
            return true;
        } catch (error) {
            console.log("Appwrite::DeleteDocument::error",error);
            return false;
        }

    }
    async getPost(slug){
        try {
            await this.databases.getDocument(
                 conf.appwrite_Database_Id,
                conf.appwrite_Collection_Id,
                slug
            );
            return true;
            
        } catch (error) {
            console.log("Appwrite::GetPost::error",error);
            return false;
        }
    }
    async getAllPost(queries=[Query.equal('status','active')]){
        try {
             await this.databases.listDocuments(conf.appwrite_Database_Id,
                conf.appwrite_Collection_Id,
                queries,)
        } catch (error) {
            console.log("Appwrite::GetAllPost::error",error);
            return false;
        }
    }
    ////////////////// UPLOAD FILE /////////////////////////
    async uploadFile(file){
        try {
           return await this.bucket.createFile(
                conf.appwrite_Bucket_Id,
                ID.unique(),
                file,
            )
        } catch (error) {
            console.log("Appwrite::UploadFile::error",error);
            return false;
        }
    }
    async deleteFile(fileId){
        try {
            await this.bucket.deleteFile(
                conf.appwrite_Bucket_Id,
                fileId
            )
            return true;
        } catch (error) {
            console.log("Appwrite::DeleteFile::error",error);
            return false;
        }
    }
    getFilePreview(fileId){
     this.bucket.getFilePreview(
                conf.appwrite_Bucket_Id,
                fileId
            )
    }

}
 const data=new Data();
export default data;