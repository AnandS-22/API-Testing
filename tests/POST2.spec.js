import{test,expect}from '@playwright/test'
import { request } from 'node:http'

test('Verify Get method2',async({request})=>{
    let response=await request.post('https://reqres.in/api/users',{
        headers:{
            'x-api-key':'reqres_fa84be393f8843c4b71132ad5e1bd8f2',
            'Content-Type':'application/json'
        },
        data:{
            'name':'John',
            'Job':'Software engineer'
        }
    })
    expect(response.status()).toBe(201)
    
    let body=await response.json()
    expect(body.name).toBe('John')
    expect(body.Job).toBe('Software engineer')
    expect(body.id).toBeDefined()

    console.log(body)
})
