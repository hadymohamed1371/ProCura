import React, { useRef } from 'react'

import '../stylesheets/Auth_Layout.css'

import ProCura_banner from "../../../assets/logos/ProCura_banner.svg";
import Button from '../../button/components/Button'
import { Outlet, useLocation } from "react-router-dom";
// import { Outlet } from 'react-router-dom'

export default function Auth_Layout() {
    
    return (
        
        <div className="auth-layout-container">

            <main className='main-content'>

                <Outlet />
                
            </main>

        </div>
    )
}
