import React from 'react'

import '../../../Dashboard.css'
import Disease_Prediction_Dashboard from '../../../components/Disease_Prediction_Dashboard'

export default function Cardiovascular() {
    return (
        <div className='dashboard-grid disease-prediction-grid'>
            <Disease_Prediction_Dashboard
                diseaseType="cardiovascular"
                title="Cardiovascular"
            />
        </div>
    )
}
