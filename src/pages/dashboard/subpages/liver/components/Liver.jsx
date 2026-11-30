import React from 'react'

import '../../../Dashboard.css'

import Section from '../../../../../components/section/components/Section'
import Liver_Prediction from './sections/Liver_Prediction'

export default function Liver() {
    return (
        <div className='dashboard-grid'>
            <Liver_Prediction />
        </div>
    )
}
