import { GetServerSideProps, InferGetServerSidePropsType } from "next"
import { useEffect, useState } from "react"

export default function Login () {
    
    const [username,setUsername] = useState('')
    const [password,setPassword] = useState('')
    async function submitLogin(){
        try{
            const response = await fetch('http://localhost:3000/api/login', {
                method: "POST",
                body: JSON.stringify({username, password})
            })
            const data = await response.json()
            console.log('Data: ',data)
        } catch (error){
            console.error(error)
        }
    }
    return (
        <>
        <div className="w-full h-screen bg-black flex items-center justify-center">
        
        <div className="flex flex-col bg-white gap-2 p-25 border border-black rounded-md">
        <h1 className="text-center text-3xl">Login</h1>
        <label className="text-xs">Username</label>
        <input className="border border-zinc-700 py-1 px-2" type="text" value={username} onChange={(e) => setUsername(e.target.value)}></input>

        <label className="text-xs">Senha</label>
        <input className="border border-zinc-700 mb-5 px-2 py-1 " type="password" value={password} onChange={(e) => setPassword(e.target.value)}></input>

        <div className="flex justify-end gap-">
            <button onClick={submitLogin} type="submit" className="w-full py-2 bg-black text-white rounded-md cursor-pointer hover:bg-zinc-400 hover:text-black">Logar</button>
        </div>
        </div>

        </div>
        </>
    )
}

