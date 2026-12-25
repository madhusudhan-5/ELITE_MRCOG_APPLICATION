import React from 'react';
import { Calendar, ArrowUpRight, ArrowRight, CheckCircle2 } from 'lucide-react';
import './HallOfFame.css';
import featuredStudentImg from '../../assets/images/hall_of_fame_featured.jpg';
import studentTwoImg from '../../assets/images/hall_of_fame_student_2.jpg';
import studentThreeImg from '../../assets/images/hall_of_fame_student_3.jpg';

const GraduationCapIcon = () => (
    <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hof__eyebrow-icon"
        aria-hidden="true"
    >
        <path
            d="M12 3L1 9L12 15L21 10.09V17H23V9L12 3Z"
            fill="#56C2A7"
        />
        <path
            d="M5 13.18V17.18C5 19.45 8.13 21 12 21C15.87 21 19 19.45 19 17.18V13.18L12 17L5 13.18Z"
            fill="#48B29A"
        />
    </svg>
);

const HallOfFame = () => {
    const scrollToStories = (e) => {
        e.preventDefault();
        const target = document.getElementById('voices-of-community');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="hof" id="hall-of-fame">
            {/* Header */}
            <div className="hof__header">
                <div className="container">
                    <div className="hof__eyebrow">
                        <span className="hof__eyebrow-line" aria-hidden="true" />
                        <span className="hof__eyebrow-content">
                            <GraduationCapIcon />
                            <span>HALL OF FAME</span>
                        </span>
                        <span className="hof__eyebrow-line" aria-hidden="true" />
                    </div>

                    <h2 className="hof__heading">
                        Their Success. <span className="hof__heading-accent">Our Pride.</span>
                    </h2>

                    <p className="hof__subheading">
                        Celebrating the achievements of our <strong>Elite MRCOG</strong> community.
                    </p>
                </div>
            </div>

            {/* Cards Stage with Architectural Cross-Band Backdrop */}
            <div className="hof__stage">
                <div className="hof__stage-band hof__stage-band--vertical" aria-hidden="true" />
                <div className="hof__stage-band hof__stage-band--horizontal" aria-hidden="true" />

                <div className="container hof__stage-inner">
                    <div className="hof__grid">
                        {/* Left Featured Card */}
                        <article className="hof__featured-card">
                            <div className="hof__featured-media">
                                <img
                                    src={featuredStudentImg}
                                    alt="Dr. Student Name - MRCOG Part 3"
                                    className="hof__featured-img"
                                />
                            </div>
                            <div className="hof__featured-body">
                                <span className="hof__badge">
                                    <CheckCircle2 size={14} strokeWidth={2.2} />
                                    <span>Exam cleared</span>
                                </span>

                                <h3 className="hof__student-name hof__student-name--featured">
                                    Dr. Student Name
                                </h3>

                                <p className="hof__student-meta">MRCOG Part 3 &middot; India</p>

                                <p className="hof__student-date">
                                    <Calendar size={15} strokeWidth={1.8} />
                                    <span>November 2026 examination</span>
                                </p>

                                <a
                                    href="#voices-of-community"
                                    onClick={scrollToStories}
                                    className="hof__story-link"
                                >
                                    <span>View Success Story</span>
                                    <ArrowUpRight size={16} strokeWidth={2} />
                                </a>
                            </div>
                        </article>

                        {/* Right Column Stacked Cards */}
                        <div className="hof__side-stack">
                            <article className="hof__side-card">
                                <div className="hof__side-media">
                                    <img
                                        src={studentTwoImg}
                                        alt="Dr. Student Name - MRCOG Part 3"
                                        className="hof__side-img"
                                    />
                                </div>
                                <div className="hof__side-body">
                                    <span className="hof__badge">
                                        <CheckCircle2 size={14} strokeWidth={2.2} />
                                        <span>Exam cleared</span>
                                    </span>

                                    <h3 className="hof__student-name">Dr. Student Name</h3>

                                    <p className="hof__student-meta">MRCOG Part 3</p>

                                    <a
                                        href="#voices-of-community"
                                        onClick={scrollToStories}
                                        className="hof__story-link"
                                    >
                                        <span>View story</span>
                                        <ArrowUpRight size={15} strokeWidth={2} />
                                    </a>
                                </div>
                            </article>

                            <article className="hof__side-card">
                                <div className="hof__side-media">
                                    <img
                                        src={studentThreeImg}
                                        alt="Dr. Student Name - MRCOG Part 2"
                                        className="hof__side-img"
                                    />
                                </div>
                                <div className="hof__side-body">
                                    <span className="hof__badge">
                                        <CheckCircle2 size={14} strokeWidth={2.2} />
                                        <span>Exam cleared</span>
                                    </span>

                                    <h3 className="hof__student-name">Dr. Student Name</h3>

                                    <p className="hof__student-meta">MRCOG Part 2</p>

                                    <a
                                        href="#voices-of-community"
                                        onClick={scrollToStories}
                                        className="hof__story-link"
                                    >
                                        <span>View story</span>
                                        <ArrowUpRight size={15} strokeWidth={2} />
                                    </a>
                                </div>
                            </article>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom CTA & Disclaimer */}
            <div className="hof__footer">
                <div className="container hof__footer-inner">
                    <a
                        href="#voices-of-community"
                        onClick={scrollToStories}
                        className="hof__cta-btn"
                    >
                        <span>View All Success Stories</span>
                        <ArrowRight size={18} strokeWidth={2} />
                    </a>

                    <p className="hof__disclaimer">
                        Illustrative layout &mdash; placeholder student profiles
                    </p>
                </div>
            </div>
        </section>
    );
};

export default HallOfFame;
