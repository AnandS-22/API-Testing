import{test,expect}from'@playwright/test'

test('Delete UserID',async({request})=>{
    let response=await request.delete('https://reqres.in/api/users/816',{
        headers:{
            'x-api-key':'reqres_fa84be393f8843c4b71132ad5e1bd8f2',
        }
    })

    expect(response.status()).toBe(204)
    console.log(response.status())
    
})