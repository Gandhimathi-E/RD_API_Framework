import { APIRequestContext, errors } from "@playwright/test";
import { APiClient } from "../core/ApiClient";

export class AuthService extends APiClient{
    private token:string|null=null;
    constructor(request:APIRequestContext){
        super(request,"https://dummyjson.com");
    }
    async login(username:string,password:string):Promise<string>{
        const response = await this.post('/auth/login',{
            username,password
        });
        const body = await response.json();
        console.log("Response body:",body);
        if(!body.accessToken){
            throw new Error('Token not received');
        }
        this.token = body.accessToken;
        console.log("this.token:",this.token);
        return this.token!;
    }

}