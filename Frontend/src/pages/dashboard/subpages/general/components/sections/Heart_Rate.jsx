import React from 'react'

import '../../../../Dashboard.css'

import Section from '../../../../../../components/section/components/Section'
import Vital from '../../../../../../components/vital/components/Vital'
import Heart_Rate_icon from '../../../../../../assets/icons/Heart_Rate_icon.svg'
import Heart_Rate_Card_Curve from '../../../../../../assets/images/Heart_Rate_Card_Curve.svg'
import { useSettings } from '../../../../../../context/SettingsContext'
import { useTranslation } from '../../../../../../i18n'

export default function Heart_Rate() {
    const { units } = useSettings()
    const { t } = useTranslation()
    return (
        <Section
        title={t('dashboard.heartRate')}
        logo={Heart_Rate_icon}
        negativeBadgeContent={t('dashboard.abnormal')}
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
