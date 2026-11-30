import React from 'react'

import '../../../Dashboard.css'

import Section from '../../../../../components/section/components/Section'
import Cardiovascular_Prediction from './sections/Cardiovascular_Prediction.'

export default function Cardiovascular() {
    return (
        <div className='dashboard-grid'>
            <Cardiovascular_Prediction />
        </div>
    )
}
