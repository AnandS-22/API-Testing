import{test,expect}from'@playwright/test'
import { request } from 'node:http'
test('Verify put method',async({request})=>{
    let response=await request.put('https://reqres.in/api/users/816',{
        headers:{
            'x-api-key':'reqres_fa84be393f8843c4b71132ad5e1bd8f2',
            'Content-type':'application/json'
        },
        data:{
            name:'Manisha',
            job:'Dev'
        }
    })
    expect(response.status()).toBe(200)

    let body=await response.json()

    expect(body.name).toBe('Manisha')

})