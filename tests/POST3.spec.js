import{test,expect}from '@playwright/test'
//import { request } from 'node:http'

test('Verify post methos',async({request})=>{
    let response=await request.post('https://reqres.in/api/users',{
        headers:{
            'x-api-key':'reqres_fa84be393f8843c4b71132ad5e1bd8f2',
            'Content-Type':'application/json'
        },
        data:{
            'name':'Ajit',
            'job':'QA Engineer'
        }
    })
    expect(response.status()).toBe(201)
    let body=await response.json()
    expect(body.name).toBe('Ajit')
    expect(body.job).toBe('QA Engineer')
    let getid=expect(body.id).toBeDefined()
    console.log(body)

})