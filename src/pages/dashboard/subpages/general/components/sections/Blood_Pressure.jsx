import React from 'react'

import '../../../../Dashboard.css'

import Section from '../../../../../../components/section/components/Section'
import Vital from '../../../../../../components/vital/components/Vital'

import Blood_Pressure_icon from '../../../../../../assets/icons/Blood_Pressure_icon.svg'
import Blood_Pressure_Card_Curve from '../../../../../../assets/images/Blood_Pressure_Card_Curve.svg'
import { useSettings } from '../../../../../../context/SettingsContext'
import { convertMeasurement, formatNumber } from '../../../../../../utils/measurements'

export default function Blood_Pressure() {
    const { units } = useSettings()
    const pressure = (value) => value.split('/').map((reading) => formatNumber(
        convertMeasurement(reading, 'bloodPressure', 'mmHg', units.bloodPressureUnit)
    )).join('/')
    return (
        
        <Section
        title="Blood Pressure"
        logo={Blood_Pressure_icon}
        positiveBadgeContent="Normal"
        curve={Blood_Pressure_Card_Curve}
        >
            <Vital 
            value={pressure("120/90")}
            unit={units.bloodPressureUnit}
            normalMin={pressure("90/60")}
            normalMax={pressure("120/80")}
            />
        </Section>

    )
}
