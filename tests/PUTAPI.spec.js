import{test,expect}from '@playwright/test'
import { request } from 'node:http'
test('verify Post method',async({request})=>{
    let response=await request.put('https://reqres.in/api/users/509',{
        headers:{
            'x-api-key':'reqres_fa84be393f8843c4b71132ad5e1bd8f2',
            'Content-type':'application/json'
        },
        data:{
            'name':'Ajit',
            'job':'Devloper'
        }
    })
    expect(response.status()).toBe(200)
    let body=await response.json
})