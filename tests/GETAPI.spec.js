import{test,expect}from '@playwright/test'

test('GET ALL products request',async({request})=>{
const response=await request.get('https://automationexercise.com/api/productsList')
//console.log(response)
await expect(response.status()).toBe(200)

})