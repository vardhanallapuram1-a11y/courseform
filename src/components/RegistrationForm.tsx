"use client";

import React, { useState } from 'react';
import {
    User, Mail, GraduationCap, BookOpen,
    Calendar, Award, CreditCard, CheckCircle2,
    ChevronRight, ChevronLeft, Send, MapPin, Phone
} from 'lucide-react';

// Types for form data
export type FormData = {
    fullName: string;
    dob: string;
    gender: string;
    email: string;
    mobile: string;
    altPhone: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    qualification: string;
    college: string;
    status: string;
    courseCategory: string[];
    specificCourse: string;
    learningMode: string;
    batchPreference: string;
    startMonth: string;
    experienceLevel: string;
    careerGoal: string;
    referralSource: string;
    referralCode: string;
    paymentPlan: string;
    couponCode: string;
    confirmInfo: boolean;
    agreeTerms: boolean;
};

const initialData: FormData = {
    fullName: '',
    dob: '',
    gender: '',
    email: '',
    mobile: '',
    altPhone: '',
    city: '',
    state: '',
    pincode: '',
    country: '',
    qualification: '',
    college: '',
    status: '',
    courseCategory: [],
    specificCourse: '',
    learningMode: '',
    batchPreference: '',
    startMonth: '',
    experienceLevel: '',
    careerGoal: '',
    referralSource: '',
    referralCode: '',
    paymentPlan: '',
    couponCode: '',
    confirmInfo: false,
    agreeTerms: false,
};

interface StepProps {
    data: FormData;
    update: (fields: Partial<FormData>) => void;
}

export default function RegistrationForm() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<FormData>(initialData);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const totalSteps = 2; // Simplified to 2 steps

    const updateFields = (fields: Partial<FormData>) => {
        setFormData(prev => ({ ...prev, ...fields }));
    };

    const nextStep = () => {
        if (step < totalSteps) setStep(s => s + 1);
    };

    const prevStep = () => {
        if (step > 1) setStep(s => s - 1);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (step === totalSteps) {
            console.log('Form Submitted:', formData);
            setIsSubmitted(true);
        } else {
            nextStep();
        }
    };

    if (isSubmitted) {
        return (
            <div className="premium-container animate-fade-in text-center">
                <div className="flex justify-center mb-6">
                    <CheckCircle2 size={80} color="var(--success)" />
                </div>
                <h1 className="text-3xl font-bold mb-4 title-gradient">Registration Successful!</h1>
                <p className="text-sub mb-8">
                    Thank you for choosing <strong>The Correct Steps</strong>. <br />
                    Our team will contact you shortly with the enrollment details.
                </p>
                <button
                    onClick={() => window.location.reload()}
                    className="btn btn-primary"
                >
                    Register Another Student
                </button>
            </div>
        );
    }

    return (
        <div className="premium-container animate-fade-in">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold mb-4 uppercase tracking-wider">
                    Course Registration Form
                </h1>
                <p className="text-lg text-sub opacity-80">The Correct Steps – CAD, CAE & Design Courses</p>
            </div>

            <div className="step-indicator">
                {[1, 2].map((s) => (
                    <div
                        key={s}
                        className={`step-dot ${step === s ? 'active' : ''} ${step > s ? 'completed' : ''}`}
                        style={{ width: '45%' }}
                    >
                        {step > s ? <CheckCircle2 size={16} /> : (s === 1 ? 'Personal' : 'Academic')}
                    </div>
                ))}
            </div>

            <form onSubmit={handleSubmit}>
                {step === 1 && <PersonalAndContact data={formData} update={updateFields} />}
                {step === 2 && <AcademicAndEnrollment data={formData} update={updateFields} />}

                <div className="button-group">
                    {step > 1 ? (
                        <button
                            type="button"
                            onClick={prevStep}
                            className="btn btn-secondary flex items-center gap-2"
                        >
                            <ChevronLeft size={20} /> Previous
                        </button>
                    ) : <div />}

                    <button
                        type="submit"
                        className="btn btn-primary flex items-center gap-2"
                    >
                        {step === totalSteps ? (
                            <>Submit Application <Send size={20} /></>
                        ) : (
                            <>Academic Details <ChevronRight size={20} /></>
                        )}
                    </button>
                </div>
            </form>

            {/* Bottom Corner Accents */}
            <div className="corner-bl"></div>
            <div className="corner-br"></div>
        </div>
    );
}

// --- Combined Steps ---

function PersonalAndContact({ data, update }: StepProps) {
    return (
        <div className="animate-fade-in">
            <h3 className="section-title flex items-center gap-2">
                <User size={20} /> Personal Information
            </h3>
            <div className="form-group">
                <label className="label">Full Name *</label>
                <input required type="text" className="input" placeholder="Enter your full name" value={data.fullName} onChange={e => update({ fullName: e.target.value })} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-group">
                    <label className="label">Date of Birth *</label>
                    <input required type="date" className="input" value={data.dob} onChange={e => update({ dob: e.target.value })} />
                </div>
                <div className="form-group">
                    <label className="label">Gender *</label>
                    <select className="select" required value={data.gender} onChange={e => update({ gender: e.target.value })}>
                        <option value="">Select Gender</option>
                        {['Male', 'Female', 'Prefer not to say'].map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                </div>
            </div>

            <h3 className="section-title flex items-center gap-2">
                <Phone size={20} /> Contact Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-group">
                    <label className="label">Email Address *</label>
                    <input required type="email" className="input" placeholder="email@example.com" value={data.email} onChange={e => update({ email: e.target.value })} />
                </div>
                <div className="form-group">
                    <label className="label">Mobile Number *</label>
                    <input required type="tel" className="input" placeholder="+91 XXXXX XXXXX" value={data.mobile} onChange={e => update({ mobile: e.target.value })} />
                </div>
            </div>

            <div className="form-group">
                <label className="label">Address / Location</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <input required type="text" className="input col-span-2" placeholder="City" value={data.city} onChange={e => update({ city: e.target.value })} />
                    <input required type="text" className="input" placeholder="State" value={data.state} onChange={e => update({ state: e.target.value })} />
                    <input required type="text" className="input" placeholder="Pincode" value={data.pincode} onChange={e => update({ pincode: e.target.value })} />
                </div>
            </div>
        </div>
    );
}

function AcademicAndEnrollment({ data, update }: StepProps) {
    const categories = [
        'CAD Design Courses', 'CAE / Simulation', 'Graphic Designing',
        '3D Design & animation', 'CAD + CAE', 'Physics of Design'
    ];

    const courseOptions: Record<string, string[]> = {
        'CAD Courses': ['AutoCAD', 'SolidWorks', 'CATIA'],
        'CAE Courses': ['ANSYS', 'HyperMesh', 'CFD Simulation'],
        'Design Courses': ['Graphic Design', 'Motion Graphics', '3D Modeling & Rendering']
    };

    const toggleCategory = (cat: string) => {
        const current = data.courseCategory || [];
        if (current.includes(cat)) {
            update({ courseCategory: current.filter((c: string) => c !== cat) });
        } else {
            update({ courseCategory: [...current, cat] });
        }
    };

    return (
        <div className="animate-fade-in">
            <h3 className="section-title flex items-center gap-2">
                <GraduationCap size={20} /> Educational Background
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-group">
                    <label className="label">Highest Qualification</label>
                    <select className="select" value={data.qualification} onChange={e => update({ qualification: e.target.value })}>
                        <option value="">Select Qualification</option>
                        {['10th', '12th', 'Diploma', 'B.Tech / B.E', 'M.Tech', 'Other'].map(q => <option key={q} value={q}>{q}</option>)}
                    </select>
                </div>
                <div className="form-group">
                    <label className="label">Current Status</label>
                    <select className="select" value={data.status} onChange={e => update({ status: e.target.value })}>
                        <option value="">Select Status</option>
                        {['Student', 'Graduate', 'Working Professional'].map(q => <option key={q} value={q}>{q}</option>)}
                    </select>
                </div>
            </div>
            <div className="form-group">
                <label className="label">College / University Name</label>
                <input type="text" className="input" placeholder="Enter your college name" value={data.college} onChange={e => update({ college: e.target.value })} />
            </div>

            <h3 className="section-title flex items-center gap-2">
                <BookOpen size={20} /> Course Selection
            </h3>
            <div className="form-group">
                <label className="label">Course Categories (Multiple Select)</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {categories.map(cat => (
                        <label key={cat} className={`checkbox-option ${data.courseCategory.includes(cat) ? 'selected' : ''}`}>
                            <input type="checkbox" checked={data.courseCategory.includes(cat)} onChange={() => toggleCategory(cat)} className="hidden" />
                            <span className="text-sm">{cat}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-group">
                    <label className="label">Learning Mode</label>
                    <select className="select" value={data.learningMode} onChange={e => update({ learningMode: e.target.value })}>
                        <option value="">Select Mode</option>
                        {['Online', 'Hybrid', 'Offline'].map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                </div>
                <div className="form-group">
                    <label className="label">Batch Preference</label>
                    <select className="select" value={data.batchPreference} onChange={e => update({ batchPreference: e.target.value })}>
                        <option value="">Select Batch</option>
                        {['Weekday Batch', 'Weekend Batch', 'Flexible Timing'].map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                </div>
            </div>

            <h3 className="section-title flex items-center gap-2">
                <CreditCard size={20} /> Payment & Acknowledgement
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-group">
                    <label className="label">Course Fee Plan</label>
                    <div className="flex gap-4">
                        {['Full Payment', 'Installments'].map(plan => (
                            <label key={plan} className={`radio-option flex-1 justify-center ${data.paymentPlan === plan ? 'selected' : ''}`}>
                                <input type="radio" checked={data.paymentPlan === plan} onChange={() => update({ paymentPlan: plan })} className="hidden" />
                                {plan}
                            </label>
                        ))}
                    </div>
                </div>
                <div className="form-group">
                    <label className="label">Coupon Code (if any)</label>
                    <input type="text" className="input" placeholder="ENTER CODE" value={data.couponCode} onChange={e => update({ couponCode: e.target.value })} />
                </div>
            </div>

            <div className="mt-8 space-y-4">
                <label className={`checkbox-option ${data.confirmInfo ? 'selected' : ''}`}>
                    <input type="checkbox" required checked={data.confirmInfo} onChange={e => update({ confirmInfo: e.target.checked })} />
                    <span>I confirm that the information provided is correct. *</span>
                </label>
                <label className={`checkbox-option ${data.agreeTerms ? 'selected' : ''}`}>
                    <input type="checkbox" required checked={data.agreeTerms} onChange={e => update({ agreeTerms: e.target.checked })} />
                    <span>I agree to the terms and conditions of The Correct Steps. *</span>
                </label>
            </div>
        </div>
    );
}
