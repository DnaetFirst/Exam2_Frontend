import { Navigate, createBrowserRouter } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import DashboardLayout from '../layouts/DashboardLayout'
import Dashboard from '../pages/dashboard/Dashboard'
import LoginPage from '../auth/LoginPage'
import Usuarios from '../pages/usuarios/Usuarios'
import Roles from '../pages/roles/Roles'
import Permisos from '../pages/permisos/Permisos'
import Docentes from '../pages/docentes/Docentes'
import Materias from '../pages/materias/Materias'
import Aulas from '../pages/aulas/Aulas'
import Horarios from '../pages/horarios/Horarios'
import Carreras from '../pages/carreras/Carreras'
import Gestiones from '../pages/gestiones/Gestiones'
import GrupoMateria from '../pages/grupoMateria/GrupoMateria'
import Gmh from '../pages/gmh/Gmh'
import Asistencias from '../pages/asistencias/Asistencias'

function Private({element}){const{user}=useAuth();return user?element:<Navigate to='/login' replace/>}
export const router=createBrowserRouter([
  { path:'/login', element:<LoginPage/> },
  { path:'/', element:<Private element={<DashboardLayout/>} />, children:[
      { index:true, element:<Dashboard/> },
      { path:'usuarios', element:<Usuarios/> },
      { path:'roles', element:<Roles/> },
      { path:'permisos', element:<Permisos/> },
      { path:'docentes', element:<Docentes/> },
      { path:'materias', element:<Materias/> },
      { path:'aulas', element:<Aulas/> },
      { path:'horarios', element:<Horarios/> },
      { path:'carreras', element:<Carreras/> },
      { path:'gestiones', element:<Gestiones/> },
      { path:'grupo-materia', element:<GrupoMateria/> },
      { path:'gmh', element:<Gmh/> },
      { path:'asistencias', element:<Asistencias/> },
  ] }
])
