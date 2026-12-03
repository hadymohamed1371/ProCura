import React from 'react'
import Head_Title from '../../components/head_title/components/Head_Title'
import Settings_Page_Title_logo from '../../assets/icons/Settings_Page_Title_logo.svg'
import Preferences from './sections/components/Preferences'
import Units from './sections/components/Units'
import './Settings.css'
import Navbar from '../../components/navbar/components/Navbar'

export default function Settings() {
  return (
    <div>
        <Head_Title
            title={'Settings'}
            pageTitle={true}
            subtitle={'Customize your app experience.'}
            logo={Settings_Page_Title_logo}
        />

        <div className="responsive-navbar">
            <Navbar />
        </div>

        <form method='POST' className="settings-sections-wrapper">

            <Preferences />
            
            <Units />

        </form>
    </div>
  )
}
