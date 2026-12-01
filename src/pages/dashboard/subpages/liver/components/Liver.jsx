import React from 'react'

import '../../../Dashboard.css'
import Disease_Prediction_Dashboard from '../../../components/Disease_Prediction_Dashboard'

export default function Liver() {
    return (
        <div className='dashboard-grid disease-prediction-grid'>
            <Disease_Prediction_Dashboard
                diseaseType="liver"
                title="Liver"
            />
        </div>
    )
}
