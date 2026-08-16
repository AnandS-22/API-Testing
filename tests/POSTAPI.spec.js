import{test,expect}from '@playwright/test'

test('verify post method',async({request})=>{
    let response=await request.post('https://reqres.in/api/users',{

        headers:{
            'x-api-key':'reqres_fa84be393f8843c4b71132ad5e1bd8f2',
             'Content-Type': 'application/json'
        },
        data:{
             "name": "Anand",
            "job": "QA Engineer"
        }
        
    })
     expect(response.status()).toBe(201)
    const body=await response.json()
    console.log(body)
    
    
})