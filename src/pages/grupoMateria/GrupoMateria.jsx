import { useEffect, useState } from 'react'
import api from '../../api/apiClient';import { EP } from '../../api/endpoints'
export default function GrupoMateria(){const[r,sR]=useState([]);const[l,sL]=useState(true)
useEffect(()=>{api.get(EP.grupoMateria).then(res=>sR(res.data)).finally(()=>sL(false))},[])
if(l)return<div>Cargando...</div>
return<div><h2 className='text-xl mb-4'>GrupoMateria</h2><pre className='bg-white p-4 rounded shadow overflow-auto'>{JSON.stringify(r,null,2)}</pre></div>}
