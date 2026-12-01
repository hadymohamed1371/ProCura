import React from 'react'

import '../../../Dashboard.css'

import Blood_Pressure from './sections/Blood_Pressure'
import Heart_Rate from './sections/Heart_Rate'
import Blood_Glucose from './sections/Blood_Glucose'
import Disease_Prediction_Dashboard from '../../../components/Disease_Prediction_Dashboard'

export default function General() {
    return (
        <div className='dashboard-grid'>
            <Blood_Pressure />
            <Heart_Rate />
            <Blood_Glucose />
            <Disease_Prediction_Dashboard
                diseaseType="general"
                title="General Health"
                trendTitle="General Health Trends"
                predictionTitle="General Health Prediction"
            />
        </div>
    )
}
