import React, { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

import '../stylesheets/Disease_Navbar.css'

import Head_Title from '../../head_title/components/Head_Title';
import Dashboard_Page_Title_logo from '../../../assets/icons/Dashboard_Page_Title_logo.svg'
import Patient_Info_Page_Title_logo from '../../../assets/icons/Patient_Info_Page_Title_logo.svg'

import { apiRequest } from '../../../lib/api'
import { useTranslation } from '../../../i18n'

export default function Disease_Navbar({routeStart}) {
    const [userName, setUserName] = useState(' ')
    const { pathname } = useLocation()
    const { t } = useTranslation()
    const navLinkClass = ({ isActive }) =>
        `disease-nav-item ${isActive ? 'nav-link-active' : ''}`
    const generalNavLinkClass = ({ isActive }) =>
        `disease-nav-item ${isActive || pathname === '/' ? 'nav-link-active' : ''}`

    useEffect(() => {
        if (routeStart !== '/dashboard') return
        const token = localStorage.getItem('authToken') ?? sessionStorage.getItem('authToken')
        if (!token) return
        let isMounted = true
        apiRequest('/auth/me', { token })
            .then(({ user }) => {
                if (isMounted) setUserName(user.name?.trim() || t('dashboard.guest'))
            })
            .catch((error) => {
                console.error('Failed to load the dashboard user:', error)
            })
        return () => {
            isMounted = false
        }
    }, [routeStart, t])

    return (
        <div className="">
            {routeStart === '/dashboard'
            &&
            <Head_Title 
            title={t('dashboard.welcome', { name: userName })}
            pageTitle={true}
            subtitle={t('dashboard.summary')}
            logo={Dashboard_Page_Title_logo}
            />}

            {routeStart === '/patient-info'
            &&
            <Head_Title 
            title={t('patientInfo.title')}
            pageTitle={true}
            subtitle={t('patientInfo.subtitle')}
            logo={Patient_Info_Page_Title_logo}
            />}
            <div className='disease-navbar-container'>

                {routeStart === '/dashboard' && <NavLink
                to={`${routeStart}`}
                end
                className={generalNavLinkClass}
                >
                    <p className="disease-nav-link-dashboard">
                        {t('dashboard.general')}
                    </p>
                </NavLink>}
                <NavLink
                to={`${routeStart}/cardiovascular`}
                className={navLinkClass}
                >
                    <p className={routeStart === '/dashboard' ? 'disease-nav-link-dashboard' : 'disease-nav-link'}>
                        {t('dashboard.cardiovascular')}
                    </p>
                </NavLink>
                <NavLink
                to={`${routeStart}/chronic-obstructive-pulmonary`}
                className={navLinkClass}
                >
                    <p className={routeStart === '/dashboard' ? 'disease-nav-link-dashboard' : 'disease-nav-link'}>
                        {t('dashboard.copd')}
                    </p>
                </NavLink>
                <NavLink
                to={`${routeStart}/diabetes`}
                className={navLinkClass}
                >
                    <p className={routeStart === '/dashboard' ? 'disease-nav-link-dashboard' : 'disease-nav-link'}>
                        {t('dashboard.diabetes')}
                    </p>
                </NavLink>
                <NavLink
                to={`${routeStart}/heart`}
                className={navLinkClass}
                >
                    <p className={routeStart === '/dashboard' ? 'disease-nav-link-dashboard' : 'disease-nav-link'}>
                        {t('dashboard.heart')}
                    </p>
                </NavLink>
                <NavLink
                to={`${routeStart}/liver`}
                className={navLinkClass}
                >
                    <p className={routeStart === '/dashboard' ? 'disease-nav-link-dashboard' : 'disease-nav-link'}>
                        {t('dashboard.liver')}
                    </p>
                </NavLink>
            </div>
        </div>
    )
}
