import { Outlet, Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
const items=[['/','Dashboard'],'usuarios','roles','permisos','docentes','materias','aulas','horarios','carreras','gestiones','grupo-materia','gmh','asistencias']
export default function DashboardLayout(){const{logout}=useAuth()
return <div className='min-h-screen grid grid-cols-[220px_1fr]'><aside className='bg-gray-900 text-white p-4 space-y-2'>
<h1 className='font-semibold mb-3'>Exam2</h1>
{items.map((it,i)=>{const path=Array.isArray(it)?it[0]:'/'+it;const label=Array.isArray(it)?it[1]:it;return <Link key={i} to={path} className='block hover:underline'>{label}</Link>})}
<button onClick={logout} className='mt-4 text-left text-red-400 hover:underline'>Salir</button></aside>
<main className='p-6 bg-gray-50'><Outlet/></main></div>}
