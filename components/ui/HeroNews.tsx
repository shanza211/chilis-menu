import React from 'react';

interface HeroNewsProps {
    title: string;
    subtitle?: string;
}

export default function HeroNews({ title, subtitle }: HeroNewsProps) {
    return (
        <section className="bg-gradient-to-br from-[#EE2722] to-[#C41E2E] text-white py-16 md:py-20">
            <div className="container-custom">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Main Title */}
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        {title}
                    </h1>

                    {/* Subtitle */}
                    {subtitle && (
                        <p className="text-lg md:text-xl text-white/95 leading-relaxed max-w-3xl mx-auto">
                            {subtitle}
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
}
