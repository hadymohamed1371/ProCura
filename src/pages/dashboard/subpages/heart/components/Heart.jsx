import React from 'react'

import '../../../Dashboard.css'

import Section from '../../../../../components/section/components/Section'
import Heart_Prediction from './sections/Heart_Prediction'

export default function Heart() {
    return (
        <div className='dashboard-grid'>
            <Heart_Prediction />
        </div>
    )
}
