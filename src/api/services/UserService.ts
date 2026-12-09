import { APIRequestContext, errors } from "@playwright/test";
import { APiClient } from "../core/ApiClient";

export class UserService extends APiClient{
    private token: string;
    constructor(request:APIRequestContext,token:string){
        super(request,"https://dummyjson.com/");
        this.token=token;
    }
    async getProfile()
    {
        return super.get('auth/me',{
            Authorization : `Bearer ${this.token}`
        });
    }
}