import api from "@/api/api";

export interface LoginResponse{
    message:string
    accessToken:string
    tokenType:string
    userId:string
    fullname:string
    email:string
    role:string
}

export const login = async<LoginResponse>(email:string,password:string)=>{
    console.log(email,password)
    const response = await api.post(
        "/api/auth/login",
        {
            email:email,
            password:password
        }
    )
    

    return response.data;

}

export const checkAuth = async() =>{
    const response = await api.get("/api/auth/me")
    return response.data;
        
    
}