import conf from "../conf/conf.js";
import {Client,Account,ID} from "appwrite"
export class AuthUser{
     client=new Client();
     account;
     constructor(){
        this.client
            .setEndpoint(conf.appwrite_Project_Url)
            .setProject(conf.appwrite_Project_Id);
        this.account=new Account(this.client);
     }
     async createAccount({email,password,name}){
        try{
            const acc=await this.account.create(ID.unique(),email,password,name)
            if(acc){
                //login page call
                 return this.login(email,password);
            }
            else{
                console.log("account is not created");
                return acc;
            }
        }
        catch(e){
            throw e;
        }
     }
     async login({email,password}){
        try{
            return await this.account.createEmailPasswordSession(email,password);
        }
        catch(e){
            throw e;
        }
     }
     async getCurrentUser(){
        try{
            return await this.account.get();
        }
        catch(e){
            console.log("Appwrite::getCurrentUser::errror",e);
        }
        return null;
     }
     async logout(){
        try{
            await this.account.deleteSessions();
        }
        catch(e){
            console.log("Appwrite::logout::error",e);
            
        }
     }
}
const authUser=new AuthUser();
export default authUser;