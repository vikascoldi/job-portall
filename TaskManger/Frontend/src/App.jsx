import React from 'react'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import Login from './pages/Auth/Login'
import SignUp from './pages/Auth/SignUp'
import PrivateRoutes from './routes/PrivateRoutes'
import Dashboard from './pages/Admin/Dashboard'
import ManageTasks from './pages/Admin/ManageTasks'
import CreateTask from './pages/Admin/CreateTask'
import ManageUsers from './pages/Admin/ManageUsers'
import MyTask from './pages/User/MyTask'
import ViewTaskDetails from './pages/User/ViewTaskDetails'
import UsersDashboard from './pages/User/UsersDashboard'

const App = () => {
  return (
    <Router>
      <Routes>

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Admin */}
        <Route path="/admin" element={<PrivateRoutes allowedRoles={["admin"]} />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="tasks" element={<ManageTasks />} />
          <Route path="create-task" element={<CreateTask />} />
          <Route path="users" element={<ManageUsers />} />
        </Route>

        {/* User */}
        <Route path="/user" element={<PrivateRoutes allowedRoles={["user"]} />}>
          <Route path="dashboard" element={<UsersDashboard />} />
          <Route path="my-tasks" element={<MyTask />} />
          <Route path="my-tasks-details/:id" element={<ViewTaskDetails />} />
        </Route>

      </Routes>
    </Router>
  )
}

export default App