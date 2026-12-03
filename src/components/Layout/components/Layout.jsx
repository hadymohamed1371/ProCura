import React from 'react'

import "../stylesheets/Layout.css"

import { Outlet, useNavigate } from 'react-router-dom'

import Navbar from '../../navbar/components/Navbar'
import Button from '../../button/components/Button'
import { useTranslation } from '../../../i18n'
import Sign_Out from '../../../assets/icons/log-out.svg'

export default function Layout() {
    const navigate = useNavigate()
    const { t } = useTranslation()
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
                buttonContent={t('common.signOut')}
                ariaLabel={t('common.signOut')}
                logoLeft={Sign_Out}
                actionOnClick={()=>navigate("/get-started")}
                />
             </div>
        </div>
    )
}
