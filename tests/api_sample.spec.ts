import {test,expect} from '@playwright/test';

test("Get all users",async({request})=>{
    let response = await request.get("https://jsonplaceholder.typicode.com/users");
    expect(response.status()).toBe(200);
    //get the body
    let data = await response.json();
    console.log(
        JSON.stringify(
            {
                url:response.url(),
                 status:response.status(),
                 statusText:response.statusText(),
                 headers:response.headers(),
                 body:data,
            },null,
            2
        )
    )
    expect(data.length).toBeGreaterThan(0);
})