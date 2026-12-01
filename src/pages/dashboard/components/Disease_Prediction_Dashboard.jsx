import React, { useEffect, useState } from 'react'

import Section from '../../../components/section/components/Section'
import Graph from '../../../components/graph/components/Graph'
import Vital from '../../../components/vital/components/Vital'
import { apiRequest } from '../../../lib/api'

const riskWarnings = {
    low: 'safe',
    moderate: 'moderate',
    high: 'danger',
}

export default function Disease_Prediction_Dashboard({
    diseaseType,
    title,
    trendTitle = `${title} Risk Trend`,
    predictionTitle = `${title} Prediction Score`,
}) {
    const [history, setHistory] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        let isMounted = true

        async function loadPredictionHistory() {
            setLoading(true)
            setError('')
            const token = localStorage.getItem('authToken') ?? sessionStorage.getItem('authToken')
            if (!token) {
                if (isMounted) {
                    setError('Sign in to view prediction history.')
                    setLoading(false)
                }
                return
            }

            try {
                const { patients } = await apiRequest('/patients', { token })
                if (!Array.isArray(patients)) {
                    throw new Error('The API response did not include patient records.')
                }

                const savedPatientId = localStorage.getItem('procuraPatientId')
                const patient = patients.find((item) =>
                    (item._id ?? item.id) === savedPatientId
                ) ?? patients[0]
                const assessments = patient?.riskAssessments ?? []
                const predictionHistory = assessments
                    .filter((assessment) => assessment.type === diseaseType)
                    .map((assessment) => {
                        const score = Number(assessment.score)
                        const evaluatedAt = new Date(assessment.evaluatedAt)
                        if (
                            !Number.isFinite(score) ||
                            score < 0 ||
                            score > 1 ||
                            !Number.isFinite(evaluatedAt.getTime())
                        ) {
                            return null
                        }

                        return {
                            date: evaluatedAt.toLocaleString(undefined, {
                                month: 'short',
                                day: 'numeric',
                                hour: 'numeric',
                                minute: '2-digit',
                            }),
                            timestamp: evaluatedAt.getTime(),
                            score: Number((score * 100).toFixed(1)),
                            category: assessment.category,
                            modelVersion: assessment.modelVersion,
                        }
                    })
                    .filter(Boolean)
                    .sort((a, b) => a.timestamp - b.timestamp)

                if (isMounted) setHistory(predictionHistory)
            } catch (requestError) {
                if (isMounted) setError(requestError.message)
            } finally {
                if (isMounted) setLoading(false)
            }
        }

        loadPredictionHistory()
        return () => {
            isMounted = false
        }
    }, [diseaseType])

    const latestPrediction = history.at(-1)
    const valueFormatter = (value) => `${Number(value).toFixed(1)}%`
    const emptyMessage = loading
        ? 'Loading prediction history...'
        : error || 'No prediction yet. Save patient data to generate a score.'

    return (
        <>
            <Section title={trendTitle}>
                {history.length > 0 ? (
                    <Graph
                        data={history}
                        xKey="date"
                        yKey1="score"
                        color1="#3478C9"
                        yDomain={[0, 100]}
                        valueFormatter={valueFormatter}
                        showLegend={false}
                    />
                ) : (
                    <p className="disease-prediction-empty" role={error ? 'alert' : undefined}>
                        {emptyMessage}
                    </p>
                )}
            </Section>
            <Section title={predictionTitle}>
                {latestPrediction ? (
                    <div className="disease-prediction-score">
                        <Vital
                            value={valueFormatter(latestPrediction.score)}
                            warning={riskWarnings[latestPrediction.category]}
                        />
                        <p className="disease-prediction-category">
                            {latestPrediction.category} risk
                        </p>
                    </div>
                ) : (
                    <p className="disease-prediction-empty" role={error ? 'alert' : undefined}>
                        {emptyMessage}
                    </p>
                )}
            </Section>
        </>
    )
}
