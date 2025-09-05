import React from 'react'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import WebRoutes from './WebRoutes'
import AdminRoutes from './AdminRoutes'
import UserRoutes from './UserRoutes'
import DoctorRoutes from './DoctorRoutes'


const Navigation = () => {
    return (
        <>
            <Router>
                <Routes>
                    <Route path='/' element={<WebRoutes />} />
                    <Route path='/admin' element={<AdminRoutes />} />
                    <Route path='/user' element={<UserRoutes />} />
                    <Route path='/doctor' element={<DoctorRoutes />} />
                </Routes>
            </Router >
        </>
    )
}

export default Navigation 