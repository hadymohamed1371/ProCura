

import React, { useEffect, useState } from 'react'

import './Edit_Profile.css'
import { useNavigate } from 'react-router-dom'

import Head_Title from '../../components/head_title/components/Head_Title'
import Profile_Page_Title_logo from '../../assets/icons/Profile_Page_Title_logo.svg'
import Section from '../../components/section/components/Section'
import Button from '../../components/button/components/Button'
// Icons
import Date_Icon from '../../assets/icons/Profile_Date.svg'
import Gender_Icon from '../../assets/icons/Profile_Gender.svg'
import Height_Icon from '../../assets/icons/Profile_Height.svg'
import Weight_Icon from '../../assets/icons/Profile_Weight.svg'

import Activity_Icon from '../../assets/icons/Profile_ActivityLevel.svg'
import Smoking_Icon from '../../assets/icons/Profile_Smoking_Health.svg'
import Alcohol_Icon from '../../assets/icons/Profile_Alcohol_Health.svg'
import Medical_Condition_Icon from '../../assets/icons/Profile_Medical_Health.svg'
import { apiRequest } from '../../lib/api'
import { useSettings } from '../../context/SettingsContext'
import { convertMeasurement, unitForSystem } from '../../utils/measurements'

const MIN_HEIGHT_CM = 50
const MIN_WEIGHT_KG = 5
const MAX_UPLOAD_FILE_SIZE = 8 * 1024 * 1024
const MAX_PROFILE_IMAGE_BYTES = 512 * 1024
const SUPPORTED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

function loadImage(imageUrl) {
    return new Promise((resolve, reject) => {
        const image = new Image()
        image.onload = () => resolve(image)
        image.onerror = () => reject(new Error('Could not read this image. Please choose another file.'))
        image.src = imageUrl
    })
}

function canvasToBlob(canvas, quality) {
    return new Promise((resolve, reject) => {
        canvas.toBlob(
            (blob) => blob
                ? resolve(blob)
                : reject(new Error('Could not process this image. Please try another file.')),
            'image/jpeg',
            quality,
        )
    })
}

function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result)
        reader.onerror = () => reject(new Error('Could not prepare this image for upload.'))
        reader.readAsDataURL(blob)
    })
}

async function prepareProfileImage(file) {
    if (!SUPPORTED_IMAGE_TYPES.has(file.type)) {
        throw new Error('Choose a JPEG, PNG, or WebP image.')
    }
    if (file.size > MAX_UPLOAD_FILE_SIZE) {
        throw new Error('Choose an image smaller than 8 MB.')
    }

    const imageUrl = URL.createObjectURL(file)
    try {
        const image = await loadImage(imageUrl)
        const canvas = document.createElement('canvas')
        let targetDimension = 512

        while (targetDimension >= 256) {
            const scale = Math.min(1, targetDimension / Math.max(image.naturalWidth, image.naturalHeight))
            canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
            canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
            const context = canvas.getContext('2d')
            if (!context) throw new Error('Your browser could not process this image.')
            context.drawImage(image, 0, 0, canvas.width, canvas.height)

            for (const quality of [0.86, 0.76, 0.66, 0.56]) {
                const blob = await canvasToBlob(canvas, quality)
                if (blob.type !== 'image/jpeg') {
                    throw new Error('Your browser could not convert this image to JPEG.')
                }
                if (blob.size <= MAX_PROFILE_IMAGE_BYTES) {
                    return await blobToDataUrl(blob)
                }
            }
            targetDimension = Math.floor(targetDimension * 0.75)
        }
    } finally {
        URL.revokeObjectURL(imageUrl)
    }

    throw new Error('This image is too large to upload. Choose a smaller image.')
}

export default function Edit_Profile() {
    const { units } = useSettings()
    const navigate = useNavigate()
    const [profileImage, setProfileImage] = useState('')
    const [profile, setProfile] = useState({
        name: 'name', email: 'email', city: 'Alexandria', country: 'Egypt',
        dateOfBirth: '', gender: 'Female', height: '', weight: '',
        activityLevel: 'Moderate', smokingStatus: 'No', alcoholStatus: 'No',
        medicalCondition: 'None',
    })
    const [submitting, setSubmitting] = useState(false)
    const [uploading, setUploading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        const token = localStorage.getItem('authToken')
        if (!token) return
        apiRequest('/auth/me', { token })
            .then(({ user }) => {
                const p = user.profile ?? {}
                setProfileImage(p.image ?? '')
                setProfile({
                    name: user.name ?? '',
                    email: user.email ?? '',
                    city: p.city ?? 'Alexandria',
                    country: p.country ?? 'Egypt',
                    dateOfBirth: p.dateOfBirth ? p.dateOfBirth.slice(0, 10) : '',
                    gender: p.gender ?? 'Female',
                    height: p.heightCm ?? '',
                    weight: p.weightKg ?? '',
                    activityLevel: p.activityLevel ?? 'Moderate',
                    smokingStatus: p.smokingStatus ?? 'No',
                    alcoholStatus: p.alcoholStatus ?? 'No',
                    medicalCondition: p.medicalCondition ?? 'None',
                })
            })
            .catch((requestError) => setError(requestError.message))
    }, [])

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')
        setSubmitting(true)
        const token = localStorage.getItem('authToken')
        try {
            const result = await apiRequest('/auth/me', {
                method: 'PUT',
                token,
                body: JSON.stringify({
                    name: profile.name,
                    email: profile.email,
                    profile: {
                        city: profile.city,
                        country: profile.country,
                        dateOfBirth: profile.dateOfBirth || undefined,
                        gender: profile.gender,
                        heightCm: profile.height ? Number(profile.height) : undefined,
                        weightKg: profile.weight ? Number(profile.weight) : undefined,
                        activityLevel: profile.activityLevel,
                        smokingStatus: profile.smokingStatus,
                        alcoholStatus: profile.alcoholStatus,
                        medicalCondition: profile.medicalCondition,
                        image: profileImage || undefined,
                    },
                }),
            })
            localStorage.setItem('authUser', JSON.stringify(result.user))
            navigate('/profile')
        } catch (requestError) {
            setError(requestError.message)
        } finally {
            setSubmitting(false)
        }
    }

    const handleImageUpload = async (event) => {
        const input = event.currentTarget
        const file = input.files?.[0]
        if (!file) return

        setError('')
        setUploading(true)
        try {
            setProfileImage(await prepareProfileImage(file))
        } catch (uploadError) {
            setError(uploadError.message)
        } finally {
            input.value = ''
            setUploading(false)
        }
    }

    const openDatePicker = (event) => {
        try {
            event.currentTarget.showPicker?.()
        } catch {

        }
    }
    return (
        <div className='edit-profile-page'>

            <Head_Title
                title={'Edit Profile'}
                pageTitle={true}
                subtitle={'Update your personal information and health details.'}
                logo={Profile_Page_Title_logo}
            />

            <form className='edit-profile-form' onSubmit={handleSubmit}>

                {/* Profile Information */}
                <div className='profile-info-section'>
                    <Section>

                        <div className='profile-info-layout'>

                            <div className='profile-photo'>
    <img
        className='profile-photo-image'
    src={profileImage || Profile_Page_Title_logo}
        alt='Profile photo'
    />

    <input
        type='file'
        id='profile-photo'
        name='profile-photo'
        accept='image/jpeg,image/png,image/webp'
        className='visually-hidden'
        onChange={handleImageUpload}
    />

    <label htmlFor='profile-photo' className='upload-photo-label'>
        {uploading ? 'Processing...' : 'Upload'}
    </label>
</div>

                            <div className='profile-fields'>

                                <div className='form-group'>
                                    <label htmlFor='full-name'>Full Name</label>
                                    <input
                                        type='text'
                                        id='full-name'
                                        name='full-name'
                                        placeholder='Enter your name'
                                        value={profile.name}
                                        onChange={(event) => setProfile((current) => ({ ...current, name: event.target.value }))}
                                    />
                                </div>

                                <div className='form-group'>
                                    <label htmlFor='email'>Email</label>
                                    <input
                                        type='email'
                                        id='email'
                                        name='email'
                                        placeholder='Enter your Email'
                                        value={profile.email}
                                        onChange={(event) => setProfile((current) => ({ ...current, email: event.target.value }))}
                                    />
                                </div>

                                <div className='form-group'>
                                    <label htmlFor='city'>City</label>
                                    <input
                                        type='text'
                                        id='city'
                                        name='city'
                                                value={profile.city}
                                                onChange={(event) => setProfile((current) => ({ ...current, city: event.target.value }))}

                                    />
                                </div>

                                <div className='form-group'>
                                    <label htmlFor='country'>Country</label>
                                    <input
                                        type='text'
                                        id='country'
                                        name='country'
                                                value={profile.country}
                                                onChange={(event) => setProfile((current) => ({ ...current, country: event.target.value }))}

                                    />
                                </div>

                            </div>

                            <div className='profile-buttons'>
    <Button
        buttonContent='Save'
        appearance='default'
        type='submit'
        disabled={submitting || uploading}
    />

    <Button
        buttonContent='Cancel'
        appearance='cancel'
        type='button'
        actionOnClick={() => navigate('/profile')}
    />
</div>

                        </div>

                    </Section>
                </div>


                {/* Personal Information */}
                <Section title={'Personal Information'}>

                    <div className='details-fields'>

                        <div className='form-group'>
                            <label htmlFor='date-of-birth'>Date of birth</label>

                            <div className='input-with-icon'>
                                <img src={Date_Icon} alt='' aria-hidden='true' className='field-icon' />

                                <input
                                    type='date'
                                    id='date-of-birth'
                                    name='date-of-birth'
                                    onClick={openDatePicker}
                                    value={profile.dateOfBirth}
                                    onChange={(event) => setProfile((current) => ({ ...current, dateOfBirth: event.target.value }))}
                                />
                            </div>
                        </div>


                        <div className='form-group'>
                            <label htmlFor='gender'>Gender</label>

                            <div className='input-with-icon'>
                                <img src={Gender_Icon} alt='' aria-hidden='true' className='field-icon' />

                                <select id='gender' name='gender' value={profile.gender} onChange={(event) => setProfile((current) => ({ ...current, gender: event.target.value }))}>
                                    <option value='Female'>Female</option>
                                    <option value='Male'>Male</option>
                                </select>
                            </div>
                        </div>


                        <div className='form-group'>
                            <label htmlFor='height'>Height ({unitForSystem('height', units.unitSystem)})</label>

                            <div className='input-with-icon'>
                                <img src={Height_Icon} alt='' aria-hidden='true' className='field-icon' />

                                <input
                                    type='number'
                                    id='height'
                                    name='height'
                                    placeholder={units.unitSystem === 'Imperial' ? '65 in' : '165 cm'}
                                    min={units.unitSystem === 'Imperial'
                                        ? convertMeasurement(MIN_HEIGHT_CM, 'height', 'cm', 'in')
                                        : MIN_HEIGHT_CM}
                                    step='0.1'
                                    value={profile.height === '' ? '' : units.unitSystem === 'Imperial'
                                        ? convertMeasurement(profile.height, 'height', 'cm', 'in').toFixed(1)
                                        : profile.height}
                                    onChange={(event) => {
                                        const height = event.target.value === '' ? '' : units.unitSystem === 'Imperial'
                                            ? convertMeasurement(event.target.value, 'height', 'in', 'cm')
                                            : event.target.value
                                        setProfile((current) => ({ ...current, height: String(height) }))
                                    }}
                                />
                            </div>
                        </div>


                        <div className='form-group'>
                            <label htmlFor='weight'>Weight ({unitForSystem('weight', units.unitSystem)})</label>

                            <div className='input-with-icon'>
                                <img src={Weight_Icon} alt='' aria-hidden='true' className='field-icon' />

                                <input
                                    type='number'
                                    id='weight'
                                    name='weight'
                                    placeholder={units.unitSystem === 'Imperial' ? '132 lbs' : '60 kg'}
                                    min={units.unitSystem === 'Imperial'
                                        ? convertMeasurement(MIN_WEIGHT_KG, 'weight', 'kg', 'lbs')
                                        : MIN_WEIGHT_KG}
                                    step='0.1'
                                    value={profile.weight === '' ? '' : units.unitSystem === 'Imperial'
                                        ? convertMeasurement(profile.weight, 'weight', 'kg', 'lbs').toFixed(1)
                                        : profile.weight}
                                    onChange={(event) => {
                                        const weight = event.target.value === '' ? '' : units.unitSystem === 'Imperial'
                                            ? convertMeasurement(event.target.value, 'weight', 'lbs', 'kg')
                                            : event.target.value
                                        setProfile((current) => ({ ...current, weight: String(weight) }))
                                    }}
                                />
                            </div>
                        </div>

                    </div>

                </Section>


                {/* Health & Lifestyle */}
                <Section title={'Health & Lifestyle'}>

                    <div className='details-fields'>

                        <div className='form-group'>
                            <label htmlFor='activity-level'>Activity Level</label>

                            <div className='input-with-icon'>
                                <img src={Activity_Icon} alt='' aria-hidden='true' className='field-icon' />

                                <select id='activity-level' name='activity-level' value={profile.activityLevel} onChange={(event) => setProfile((current) => ({ ...current, activityLevel: event.target.value }))}>
                                    <option value='Low'>Low</option>
                                    <option value='Moderate'>Moderate</option>
                                    <option value='High'>High</option>
                                </select>
                            </div>
                        </div>


                        <div className='form-group'>
                            <label htmlFor='smoking'>Smoking</label>

                            <div className='input-with-icon'>
                                <img src={Smoking_Icon} alt='' aria-hidden='true' className='field-icon' />

                                <select id='smoking' name='smoking' value={profile.smokingStatus} onChange={(event) => setProfile((current) => ({ ...current, smokingStatus: event.target.value }))}>
                                    <option value='No'>No</option>
                                    <option value='Yes'>Yes</option>
                                </select>
                            </div>
                        </div>


                        <div className='form-group'>
                            <label htmlFor='alcohol'>Alcohol</label>

                            <div className='input-with-icon'>
                                <img src={Alcohol_Icon} alt='' aria-hidden='true' className='field-icon' />

                                <select id='alcohol' name='alcohol' value={profile.alcoholStatus} onChange={(event) => setProfile((current) => ({ ...current, alcoholStatus: event.target.value }))}>
                                    <option value='No'>No</option>
                                    <option value='Yes'>Yes</option>
                                </select>
                            </div>
                        </div>


                        <div className='form-group'>
                            <label htmlFor='medical-condition'>Medical Condition</label>

                            <div className='input-with-icon'>
                                <img src={Medical_Condition_Icon} alt='' aria-hidden='true' className='field-icon' />

                                <select id='medical-condition' name='medical-condition' value={profile.medicalCondition} onChange={(event) => setProfile((current) => ({ ...current, medicalCondition: event.target.value }))}>
                                    <option value='None'>None</option>
                                    <option value='Diabetes'>Diabetes</option>
                                    <option value='Heart Disease'>Heart Disease</option>
                                    <option value='Hypertension'>Hypertension</option>
                                    <option value='Other'>Other</option>
                                </select>
                            </div>
                        </div>

                    </div>

                </Section>
                {error && <p role='alert' style={{ color: '#b91c1c' }}>{error}</p>}

            </form>

        </div>
    )
}
 
