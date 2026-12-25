import React, { useState } from 'react';
import { User, Lock, Award, X } from 'lucide-react';
import './VoicesOfCommunity.css';
import videoThumbImg from '../../assets/images/voices_video_thumb.jpg';

const ExpandIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="15 3 21 3 21 9" />
        <polyline points="9 21 3 21 3 15" />
        <line x1="21" y1="3" x2="14" y2="10" />
        <line x1="3" y1="21" x2="10" y2="14" />
    </svg>
);

const QuoteIcon = () => (
    <svg width="34" height="26" viewBox="0 0 36 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M0 16.5C0 7.9 5.4 2.1 13.4 0L15.1 3.7C10.5 5.4 8.2 8.7 8 13.1H14.2V28H0V16.5ZM21.2 16.5C21.2 7.9 26.6 2.1 34.6 0L36.3 3.7C31.7 5.4 29.4 8.7 29.2 13.1H35.4V28H21.2V16.5Z"
            fill="#56C2A7"
        />
    </svg>
);

const VideoBadgeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <polygon points="10 9.2 15.2 12 10 14.8 10 9.2" fill="white" stroke="none" />
    </svg>
);

const WhatsAppBadgeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        <path d="M9.5 9.2c.2-.4.5-.5.8-.3l.8.6c.2.2.3.5.2.8l-.3.6c.5.9 1.3 1.7 2.2 2.2l.6-.3c.3-.1.6 0 .8.2l.6.8c.2.3.1.6-.3.8-.6.4-1.5.4-2.3.1-1.5-.6-2.9-2-3.5-3.5-.3-.8-.3-1.7.1-2.4z" fill="white" stroke="none" />
    </svg>
);

const LaurelLeft = () => (
    <svg className="voices__cert-laurel voices__cert-laurel--left" viewBox="0 0 42 86" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M29 78C14 66 10 46 16 14" stroke="#57BCA7" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M16 18C10 15 8 10 10 6C14 8 17 13 16 18Z" fill="#57BCA7" opacity="0.85" />
        <path d="M13 30C6 28 3 23 4 19C9 21 13 25 13 30Z" fill="#57BCA7" opacity="0.85" />
        <path d="M12 43C5 42 2 38 3 34C8 35 12 38 12 43Z" fill="#57BCA7" opacity="0.85" />
        <path d="M14 56C7 56 4 53 5 49C10 49 14 52 14 56Z" fill="#57BCA7" opacity="0.85" />
        <path d="M19 67C13 69 9 67 9 63C14 62 18 64 19 67Z" fill="#57BCA7" opacity="0.85" />
        <path d="M17 24C23 21 26 16 25 12C20 14 17 19 17 24Z" fill="#57BCA7" opacity="0.65" />
        <path d="M15 37C21 35 24 31 23 27C18 28 15 32 15 37Z" fill="#57BCA7" opacity="0.65" />
        <path d="M16 50C22 49 25 46 24 42C19 43 16 46 16 50Z" fill="#57BCA7" opacity="0.65" />
        <path d="M20 62C26 62 29 60 28 56C23 56 20 59 20 62Z" fill="#57BCA7" opacity="0.65" />
    </svg>
);

const LaurelRight = () => (
    <svg className="voices__cert-laurel voices__cert-laurel--right" viewBox="0 0 42 86" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M13 78C28 66 32 46 26 14" stroke="#57BCA7" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M26 18C32 15 34 10 32 6C28 8 25 13 26 18Z" fill="#57BCA7" opacity="0.85" />
        <path d="M29 30C36 28 39 23 38 19C33 21 29 25 29 30Z" fill="#57BCA7" opacity="0.85" />
        <path d="M30 43C37 42 40 38 39 34C34 35 30 38 30 43Z" fill="#57BCA7" opacity="0.85" />
        <path d="M28 56C35 56 38 53 37 49C32 49 28 52 28 56Z" fill="#57BCA7" opacity="0.85" />
        <path d="M23 67C29 69 33 67 33 63C28 62 24 64 23 67Z" fill="#57BCA7" opacity="0.85" />
        <path d="M25 24C19 21 16 16 17 12C22 14 25 19 25 24Z" fill="#57BCA7" opacity="0.65" />
        <path d="M27 37C21 35 18 31 19 27C24 28 27 32 27 37Z" fill="#57BCA7" opacity="0.65" />
        <path d="M26 50C20 49 17 46 18 42C23 43 26 46 26 50Z" fill="#57BCA7" opacity="0.65" />
        <path d="M22 62C16 62 13 60 14 56C19 56 22 59 22 62Z" fill="#57BCA7" opacity="0.65" />
    </svg>
);

const TABS = [
    { id: 'all', label: 'All Stories' },
    { id: 'cleared', label: 'Exam Cleared' },
    { id: 'learning', label: 'Currently Learning' },
];

const VoicesOfCommunity = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [modalType, setModalType] = useState(null);

    const showCard = (categories) => activeTab === 'all' || categories.includes(activeTab);

    return (
        <section className="voices" id="voices-of-community">
            {/* Header */}
            <div className="voices__header">
                <div className="container">
                    <div className="voices__eyebrow">
                        <span className="voices__eyebrow-line" aria-hidden="true" />
                        <span className="voices__eyebrow-text">VOICES OF OUR COMMUNITY</span>
                        <span className="voices__eyebrow-line" aria-hidden="true" />
                    </div>

                    <h2 className="voices__heading">
                        Real Stories. <span className="voices__heading-accent">Real Success.</span>
                    </h2>

                    <p className="voices__subheading">
                        Every journey is different. Every experience matters.
                    </p>

                    <div className="voices__tabs" role="tablist" aria-label="Filter community stories">
                        {TABS.map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={activeTab === tab.id}
                                className={`voices__tab${activeTab === tab.id ? ' voices__tab--active' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* 2x2 Cards Stage with Architectural Cross-Band Backdrop */}
            <div className="voices__stage">
                <div className="voices__stage-band voices__stage-band--vertical" aria-hidden="true" />
                <div className="voices__stage-band voices__stage-band--horizontal" aria-hidden="true" />

                <div className="container voices__stage-inner">
                    <div className="voices__grid">
                        {/* Card 1: Written student feedback */}
                        {showCard(['cleared', 'learning']) && (
                            <article className="voices__card voices__card--written">
                                <div className="voices__written-accent" aria-hidden="true" />
                                <div className="voices__written-content">
                                    <div className="voices__quote-mark">
                                        <QuoteIcon />
                                    </div>

                                    <h3 className="voices__card-title">Written student feedback</h3>

                                    <p className="voices__written-text">
                                        A detailed account of their preparation, mentorship and overall learning experience with Elite MRCOG.
                                    </p>

                                    <div className="voices__author">
                                        <div className="voices__avatar" aria-hidden="true">
                                            <User size={18} strokeWidth={1.7} />
                                        </div>
                                        <div>
                                            <div className="voices__author-name">Dr. Student Name</div>
                                            <div className="voices__author-meta">MRCOG Part 3</div>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        )}

                        {/* Card 2: Video testimonial */}
                        {showCard(['cleared']) && (
                            <article className="voices__card voices__card--video">
                                <button
                                    type="button"
                                    className="voices__video-thumb-btn"
                                    onClick={() => setModalType('video')}
                                    aria-label="Preview My MRCOG journey video testimonial"
                                >
                                    <img
                                        src={videoThumbImg}
                                        alt="My MRCOG journey video testimonial"
                                        className="voices__video-img"
                                    />
                                </button>

                                <div className="voices__video-footer">
                                    <span className="voices__icon-badge voices__icon-badge--coral" aria-hidden="true">
                                        <VideoBadgeIcon />
                                    </span>
                                    <div>
                                        <h3 className="voices__video-title">My MRCOG journey</h3>
                                        <p className="voices__video-meta">Video testimonial</p>
                                    </div>
                                </div>
                            </article>
                        )}

                        {/* Card 3: WhatsApp feedback */}
                        {showCard(['learning', 'cleared']) && (
                            <article className="voices__card voices__card--whatsapp">
                                <div className="voices__card-header">
                                    <span className="voices__icon-badge voices__icon-badge--teal" aria-hidden="true">
                                        <WhatsAppBadgeIcon />
                                    </span>
                                    <h3 className="voices__card-title voices__card-title--inline">WhatsApp feedback</h3>
                                </div>

                                <div className="voices__wa-frame">
                                    <div className="voices__wa-bubble">
                                        <p className="voices__wa-message">
                                            Thank you for the structured preparation and constant mentorship. It really made a difference in my MRCOG journey!
                                        </p>
                                        <span className="voices__wa-time">10:24 AM</span>
                                    </div>

                                    <div className="voices__wa-privacy">
                                        <Lock size={13} strokeWidth={2} />
                                        <span>Personal information hidden before publishing.</span>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    className="voices__enlarge-btn"
                                    onClick={() => setModalType('whatsapp')}
                                >
                                    <ExpandIcon />
                                    <span>Click to enlarge original feedback</span>
                                </button>
                            </article>
                        )}

                        {/* Card 4: Student achievement */}
                        {showCard(['cleared']) && (
                            <article className="voices__card voices__card--certificate">
                                <div className="voices__card-header">
                                    <span className="voices__icon-badge voices__icon-badge--indigo" aria-hidden="true">
                                        <Award size={20} strokeWidth={1.9} color="#FFFFFF" />
                                    </span>
                                    <h3 className="voices__card-title voices__card-title--inline">Student achievement</h3>
                                </div>

                                <div className="voices__cert-mat" onClick={() => setModalType('certificate')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setModalType('certificate')}>
                                    <div className="voices__cert-outer">
                                        <div className="voices__cert-inner">
                                            <LaurelLeft />
                                            <LaurelRight />
                                            <div className="voices__cert-eyebrow">STUDENT ACHIEVEMENT</div>
                                            <div className="voices__cert-title">Certificate</div>
                                            <div className="voices__cert-line voices__cert-line--wide" />
                                            <div className="voices__cert-line voices__cert-line--short" />
                                            <div className="voices__cert-seal" aria-hidden="true">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                    <polyline points="20 6 9 17 4 12" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    className="voices__enlarge-btn"
                                    onClick={() => setModalType('certificate')}
                                >
                                    <ExpandIcon />
                                    <span>Certificate preview &middot; Click to enlarge</span>
                                </button>
                            </article>
                        )}
                    </div>
                </div>
            </div>

            {/* Lightbox Preview Modal */}
            {modalType && (
                <div
                    className="voices__modal-overlay"
                    onClick={() => setModalType(null)}
                    role="dialog"
                    aria-modal="true"
                >
                    <div className="voices__modal" onClick={(e) => e.stopPropagation()}>
                        <button
                            type="button"
                            className="voices__modal-close"
                            onClick={() => setModalType(null)}
                            aria-label="Close preview"
                        >
                            <X size={20} />
                        </button>

                        {modalType === 'whatsapp' && (
                            <div className="voices__modal-body">
                                <div className="voices__card-header">
                                    <span className="voices__icon-badge voices__icon-badge--teal">
                                        <WhatsAppBadgeIcon />
                                    </span>
                                    <h3 className="voices__card-title voices__card-title--inline">WhatsApp feedback</h3>
                                </div>
                                <div className="voices__wa-frame voices__wa-frame--large">
                                    <div className="voices__wa-bubble">
                                        <p className="voices__wa-message">
                                            Thank you for the structured preparation and constant mentorship. It really made a difference in my MRCOG journey!
                                        </p>
                                        <span className="voices__wa-time">10:24 AM</span>
                                    </div>
                                    <div className="voices__wa-privacy">
                                        <Lock size={14} strokeWidth={2} />
                                        <span>Personal information hidden before publishing.</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {modalType === 'certificate' && (
                            <div className="voices__modal-body">
                                <div className="voices__card-header">
                                    <span className="voices__icon-badge voices__icon-badge--indigo">
                                        <Award size={20} strokeWidth={1.9} color="#FFFFFF" />
                                    </span>
                                    <h3 className="voices__card-title voices__card-title--inline">Student achievement</h3>
                                </div>
                                <div className="voices__cert-mat voices__cert-mat--large">
                                    <div className="voices__cert-outer">
                                        <div className="voices__cert-inner voices__cert-inner--large">
                                            <LaurelLeft />
                                            <LaurelRight />
                                            <div className="voices__cert-eyebrow">STUDENT ACHIEVEMENT</div>
                                            <div className="voices__cert-title voices__cert-title--large">Certificate</div>
                                            <div className="voices__cert-line voices__cert-line--wide" />
                                            <div className="voices__cert-line voices__cert-line--short" />
                                            <div className="voices__cert-seal voices__cert-seal--large">
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                    <polyline points="20 6 9 17 4 12" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {modalType === 'video' && (
                            <div className="voices__modal-body">
                                <div className="voices__video-footer" style={{ marginTop: 0, marginBottom: '16px' }}>
                                    <span className="voices__icon-badge voices__icon-badge--coral">
                                        <VideoBadgeIcon />
                                    </span>
                                    <div>
                                        <h3 className="voices__video-title">My MRCOG journey</h3>
                                        <p className="voices__video-meta">Video testimonial</p>
                                    </div>
                                </div>
                                <img
                                    src={videoThumbImg}
                                    alt="My MRCOG journey video testimonial"
                                    className="voices__modal-video-img"
                                />
                            </div>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
};

export default VoicesOfCommunity;
