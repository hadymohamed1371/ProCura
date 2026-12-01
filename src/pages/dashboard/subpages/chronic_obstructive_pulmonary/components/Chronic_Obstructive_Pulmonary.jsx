import React from 'react'

import '../../../Dashboard.css'
import Disease_Prediction_Dashboard from '../../../components/Disease_Prediction_Dashboard'

export default function Chronic_Obstructive_Pulmonary() {
    return (
        <div className='dashboard-grid disease-prediction-grid'>
            <Disease_Prediction_Dashboard
                diseaseType="copd"
                title="Chronic Obstructive Pulmonary"
            />
        </div>
    )
}
