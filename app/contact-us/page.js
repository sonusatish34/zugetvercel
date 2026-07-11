"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { FiPhoneCall } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import Footer from '@/components/Footer';
import HeadNavbar from '@/components/HeadNavbar';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        setTimeout(() => {
            alert('Thanks for getting in touch! We will get back to you shortly.');
            setIsSubmitting(false);
            setFormData({ name: '', phone: '', email: '', message: '' });
        }, 1500);
    };

    return (
        <div className="w-full min-h-screen flex flex-col bg-[#FAF9F6] antialiased  text-zinc-900">
            {/* Navigation Header */}
            <HeadNavbar />

            {/* Main Content Area */}
            <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                
                {/* Left Side: Modern Color Card Block */}
                <div className="lg:col-span-5 bg-gradient-to-br from-amber-50 via-rose-50 to-orange-100/60 rounded-3xl p-8 md:p-10 flex flex-col justify-between space-y-12 border border-orange-100/40 shadow-xs">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-orange-600/90 bg-orange-100/50 px-3 py-1 rounded-full inline-block mb-4">
                            Get In Touch
                        </span>
                        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 leading-tight">
                            Let's talk fashion, orders, or style advice.
                        </h2>
                        <p className="text-zinc-600 text-sm mt-4 font-normal leading-relaxed">
                            Have questions about our fast 30-minute shirt delivery service or need help sorting out a fresh size change? Reach out below!
                        </p>
                    </div>

                    {/* Instant Contact Channels */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-800">
                            Instant Contact Channels
                        </h3>
                        
                        <div className="grid grid-cols-1 gap-3.5">
                            {/* Phone Channel */}
                            <a 
                                href="tel:9010444555" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-center justify-between p-4 bg-white/80 backdrop-blur-md border border-zinc-200/50 rounded-2xl group hover:border-zinc-950 hover:bg-white transition-all duration-300 shadow-xs"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-zinc-900 text-white rounded-xl transition-transform group-hover:scale-105 duration-300">
                                        <FiPhoneCall size={16} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-wider font-bold text-zinc-400">Call Us Directly</p>
                                        <p className="text-sm font-semibold text-zinc-900 mt-0.5">9010-444-555</p>
                                    </div>
                                </div>
                                <span className="text-zinc-400 text-sm group-hover:translate-x-1 transition-transform duration-200">→</span>
                            </a>

                            {/* WhatsApp Channel */}
                            <a 
                                href="https://api.whatsapp.com/send?phone=+919010444555&text=Hi%20Zuget%20Studio" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-center justify-between p-4 bg-white/80 backdrop-blur-md border border-zinc-200/50 rounded-2xl group hover:border-[#25D366] hover:bg-white transition-all duration-300 shadow-xs"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-[#25D366] text-white rounded-xl transition-transform group-hover:scale-105 duration-300">
                                        <FaWhatsapp size={16} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-wider font-bold text-zinc-400">Chat On WhatsApp</p>
                                        <p className="text-sm font-semibold text-zinc-900 mt-0.5">9010-444-555</p>
                                    </div>
                                </div>
                                <span className="text-zinc-400 text-sm group-hover:translate-x-1 transition-transform duration-200">→</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Right Side: Interactive Clean Form Card */}
                <div className="lg:col-span-7 w-full bg-white border border-zinc-100 rounded-3xl p-8 md:p-10 shadow-xs flex flex-col justify-center">
                    <h3 className="text-base font-bold tracking-tight text-zinc-900 mb-6">
                        Drop Us a Line
                    </h3>
                    
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Name Field */}
                        <div>
                            <label htmlFor="name" className="block text-xs font-semibold text-zinc-700">Your Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                                className="mt-1.5 block w-full px-4 py-3 bg-zinc-50 border border-zinc-200 focus:border-zinc-900 focus:bg-white text-sm text-zinc-900 rounded-xl outline-none transition-all duration-200"
                                placeholder="Enter your full name"
                            />
                        </div>

                        {/* Contact Details Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label htmlFor="phone" className="block text-xs font-semibold text-zinc-700">Phone Number</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    required
                                    className="mt-1.5 block w-full px-4 py-3 bg-zinc-50 border border-zinc-200 focus:border-zinc-900 focus:bg-white text-sm text-zinc-900 rounded-xl outline-none transition-all duration-200"
                                    placeholder="Enter mobile number"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-xs font-semibold text-zinc-700">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    className="mt-1.5 block w-full px-4 py-3 bg-zinc-50 border border-zinc-200 focus:border-zinc-900 focus:bg-white text-sm text-zinc-900 rounded-xl outline-none transition-all duration-200"
                                    placeholder="yourname@domain.com"
                                />
                            </div>
                        </div>

                        {/* Message Field */}
                        <div>
                            <label htmlFor="message" className="block text-xs font-semibold text-zinc-700">How can we help?</label>
                            <textarea
                                id="message"
                                name="message"
                                rows={4}
                                value={formData.message}
                                onChange={handleInputChange}
                                className="mt-1.5 block w-full px-4 py-3 bg-zinc-50 border border-zinc-200 focus:border-zinc-900 focus:bg-white text-sm text-zinc-900 rounded-xl outline-none transition-all duration-200 resize-none"
                                placeholder="Tell us what you need assistance with..."
                            />
                        </div>

                        {/* Submit Button Trigger */}
                        <div className="pt-2 flex justify-end">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full sm:w-auto bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-widest py-4 px-10 rounded-xl transition duration-300 disabled:bg-zinc-200 disabled:text-zinc-400 disabled:cursor-not-allowed shadow-sm active:scale-98"
                            >
                                {isSubmitting ? 'Sending Message...' : 'Send Message'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>

            {/* Light Layout Footer component */}
            <Footer />
        </div>
    );
};

export default Contact;