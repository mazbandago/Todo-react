
async function stubData(){
    const resp = await fetch("https://stub.muindetuva.com/api/maz",{
        headers:{
            'Authorization': 'Bearer 13|Q6NRy2vMMT1LaPaUnKjb9Iejum3l2wiwlFDVKoph7531bcc9'
        },
    })

    if(!resp.ok){
        throw new Error("can not fetch stub")
    }

    return resp.json();
};
export default stubData;

export async function postStub(task){
    const resp = await fetch("https://stub.muindetuva.com/api/maz", {
        method: "POST",
        headers:{
            "Content-Type": "application/json",
            'Authorization': 'Bearer 13|Q6NRy2vMMT1LaPaUnKjb9Iejum3l2wiwlFDVKoph7531bcc9'
        },
        body: JSON.stringify(task),
    })

    if(!resp.ok){
        throw new Error("Can not post to stub")
    }

    return resp.json()
}

export async function patchStub(id){
    const resp = await fetch(`https://stub.muindetuva.com/api/maz/${id}`, {
        method: 'PATCH',
        headers:{
            "Content-Type": "application/json",
            'Authorization': 'Bearer 13|Q6NRy2vMMT1LaPaUnKjb9Iejum3l2wiwlFDVKoph7531bcc9'
        },
        body: JSON.stringify({completed: true})
    })

    if(!resp.ok){
        throw new Error("Can not post to stub")
    }

    return resp.json()
}

export async function deleteStub(id){
    const resp = await fetch(`https://stub.muindetuva.com/api/maz/${id}`, {
        method: 'DELETE',
        headers:{
            "Content-Type": "application/json",
            'Authorization': 'Bearer 13|Q6NRy2vMMT1LaPaUnKjb9Iejum3l2wiwlFDVKoph7531bcc9'
        }
    })

    if(!resp.ok){
        throw new Error("Can not post to stub")
    }

    return resp.json()
}
