import {test,expect} from '@playwright/test';
import Ajv from 'ajv';

test('API Schema Validation', async({request})=>{
     const response = await request.get("https://jsonplaceholder.typicode.com/users/1");
     expect(response.status()).toBe(200);
     const responseBody = await response.json();
     const schema = {
        type:'object',
        properties: {
            id:{type:'number'},
            name: {type:'string'},
            username: {type:'string'},
            email: {type:'string'}
        },
        required: ['id', 'name', 'username', 'email']
     }
     const ajv = new Ajv();
     const vaidate = ajv.compile(schema);
     const isValid = vaidate(responseBody);
     expect(isValid).toBe(true);
})
