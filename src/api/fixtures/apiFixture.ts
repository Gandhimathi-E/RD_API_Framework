import {test as basetest} from '@playwright/test';
import { AuthService } from '../services/AuthService';
import { UserService } from '../services/UserService';

type MyFixture = {
    userService : UserService;
}

export const test = basetest.extend<MyFixture>({
    userService : async({request},use)=>{
        const authService = new AuthService(request);
        const token = await authService.login('emilys','emilyspass');
        const userService = new UserService(request,token);
        await use(userService);
    }
})
export {expect} from '@playwright/test';