import React from 'react'

import '../../../Dashboard.css'

import Section from '../../../../../components/section/components/Section'
import Chronic_Obstructive_Pulmonary_Prediction_Prediction from './sections/Chronic_Obstructive_Pulmonary_Prediction'

export default function Chronic_Obstructive_Pulmonary() {
    return (
        <div className='dashboard-grid'>
            <Chronic_Obstructive_Pulmonary_Prediction_Prediction />
        </div>
    )
}
