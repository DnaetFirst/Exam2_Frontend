import { createContext,useContext,useEffect,useState } from 'react'
import api from '../api/apiClient';import { EP } from '../api/endpoints'
const C=createContext(null)
export function AuthProvider({children}){const[user,setUser]=useState(null);const[loading,setLoading]=useState(true);
useEffect(()=>{const t=localStorage.getItem('token');if(!t){setLoading(false);return;}
api.get(EP.me).then(r=>setUser(r.data)).catch(()=>localStorage.removeItem('token')).finally(()=>setLoading(false))},[])
const login=async(username,password)=>{const{data}=await api.post(EP.login,{username,password});localStorage.setItem('token',data.access_token);setUser(data.user)}
const logout=async()=>{try{await api.post(EP.logout)}catch{}localStorage.removeItem('token');setUser(null)}
if(loading)return<div className='p-6'>Cargando...</div>;
return <C.Provider value={{user,login,logout}}>{children}</C.Provider>}
export const useAuth=()=>useContext(C)
