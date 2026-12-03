import React from 'react'

import "../stylesheets/Layout.css"

import { Outlet, useNavigate } from 'react-router-dom'

import Navbar from '../../navbar/components/Navbar'
import Button from '../../button/components/Button'

export default function Layout() {
    const navigate = useNavigate()
    return (
        <div className='layout-container'>
            
            <div className="navbar">
            <Navbar />
            </div>

            <main className='main-content'>
                <Outlet />
            </main>
            
            <div className='signout'>
                <Button 
                buttonContent={"Sign Out"}
                actionOnClick={()=>navigate("/get-started")}
                />
             </div>
        </div>
    )
}
