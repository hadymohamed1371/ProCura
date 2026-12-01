import React from 'react'

import '../../../../Dashboard.css'

import Section from '../../../../../../components/section/components/Section'
import Vital from '../../../../../../components/vital/components/Vital'
import Heart_Rate_icon from '../../../../../../assets/icons/Heart_Rate_icon.svg'
import Heart_Rate_Card_Curve from '../../../../../../assets/images/Heart_Rate_Card_Curve.svg'
import { useSettings } from '../../../../../../context/SettingsContext'

export default function Heart_Rate() {
    const { units } = useSettings()
    return (
        <Section
        title="Heart Rate"
        logo={Heart_Rate_icon}
        negativeBadgeContent="Abnormal"
        curve={Heart_Rate_Card_Curve}
        >
            <Vital 
            value={"50"}
            unit={units.heartRateUnit}
            normalMin={"60"}
            normalMax={"100"}
            />
        </Section>
    )
}
