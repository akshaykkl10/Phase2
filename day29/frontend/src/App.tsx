import { Routes, Route } from 'react-router'
import './App.css'
import AppLayout from './layout/AppLayout'
import Dashboard from './pages/DashBoardPage'
import NotFoundPage from './pages/NotFoundPage'
import AuthLayout from './layout/AuthLayout'
import LoginCard from './components/LoginCard/LoginCard'
import RegisterCard from './components/RegisterCard/RegisterCard'
import Projects from './pages/ProjectsPage'
import Issues from './pages/IssuesPage'
import RequireAuth  from './components/RequireAuth/RequireAuth'
import RequireRole from './components/RequireRole/RequireRole'
// import IssueDetail from './components/IssueDetail/IssueDetail'

function App() {

  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path='/login' element={<LoginCard/>}/>
        <Route path='/register' element={<RegisterCard/>}/>
      </Route>
      <Route path='/' element={
        <RequireAuth>
          <AppLayout />
        </RequireAuth>
        }>
        <Route index element={ <Dashboard/ >}/>
        <Route path='/dashboard' element={ <Dashboard/ >}/>
        <Route path='/projects' element={
           <RequireRole allowedRoles={['ADMIN']}>
             <Projects/ >
           </RequireRole>
           }
        />
        <Route path='/admin' element={
          <RequireRole allowedRoles={['ADMIN']}>
            <Dashboard />
          </RequireRole>
        } />
        <Route path='issues' element={ <Issues/ >} />
        {/* <Route path='/issues/:id' element={<IssueDetail />}/> */}
      </Route>
      <Route path='*' element={<NotFoundPage />}/>
    </Routes>
  )
}

export default App
