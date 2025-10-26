import { useState } from 'react';import { useAuth } from './AuthContext'
export default function LoginPage(){const{login}=useAuth();const[u,sU]=useState('');const[p,sP]=useState('');const[e,sE]=useState('')
const sub=async(ev)=>{ev.preventDefault();sE('');try{await login(u,p);window.location.href='/';}catch{sE('Credenciales inválidas')}
}
return<div className='min-h-screen flex items-center justify-center bg-gray-100'><form onSubmit={sub} className='bg-white p-8 rounded-xl shadow w-full max-w-sm'>
<h1 className='text-2xl mb-4 font-semibold text-center'>Iniciar Sesión</h1>
<input className='border p-2 w-full mb-3 rounded' placeholder='Usuario' value={u} onChange={e=>sU(e.target.value)}/>
<input className='border p-2 w-full mb-3 rounded' type='password' placeholder='Contraseña' value={p} onChange={e=>sP(e.target.value)}/>
{e&&<div className='text-red-500 text-sm mb-2'>{e}</div>}
<button className='bg-blue-600 text-white w-full py-2 rounded'>Entrar</button></form></div>}
