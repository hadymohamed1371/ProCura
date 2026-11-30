import React from 'react'

import '../../../Dashboard.css'

import Section from '../../../../../components/section/components/Section'
import Diabetes_Prediction from './sections/Diabetes_Prediction'

export default function Diabetes() {
    return (
        <div className='dashboard-grid'>
            <Diabetes_Prediction />
        </div>
    )
}
