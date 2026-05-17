import React, { useState } from "react";

const reviews = [
    {
        id: 1,
        name: "Ankit Sharma",
        rating: 5,
        text: "Very quick service! Electrician arrived in 20 mins and fixed the issue. Highly recommended!",
        avatar: null,
        emoji: "👨",
    },
    {
        id: 2,
        name: "Pooja Mehta",
        rating: 5,
        text: "Booked a plumber and he was very professional. Great experience!",
        avatar: null,
        emoji: "👩",
    },
    {
        id: 3,
        name: "Vikram Singh",
        rating: 5,
        text: "Amazing platform to find trusted professionals. Will use again!",
        avatar: null,
        emoji: "👨‍🔧",
    },
    {
        id: 4,
        name: "Neha Gupta",
        rating: 5,
        text: "Cleaners did a fantastic job. My house is sparkling clean. Thanks Worko!",
        avatar: null,
        emoji: "👩‍💼",
    },
    {
        id: 5,
        name: "Rahul Verma",
        rating: 5,
        text: "Booked an AC technician and the service was on time and affordable. Really impressed!",
        avatar: null,
        emoji: "👨‍💻",
    },
    {
        id: 6,
        name: "Priya Joshi",
        rating: 5,
        text: "Pest control service was top notch. Very thorough and professional team.",
        avatar: null,
        emoji: "👩",
    },
    {
        id: 7,
        name: "Sandeep Nair",
        rating: 4,
        text: "Great experience with the carpenter. Work was done neatly and on time.",
        avatar: null,
        emoji: "👨",
    },
    {
        id: 8,
        name: "Meena Pillai",
        rating: 5,
        text: "Found a trusted maid through Worko. She is reliable and hardworking. Thank you!",
        avatar: null,
        emoji: "👩‍🍳",
    },
];

const CARDS_PER_PAGE = 4;
const TOTAL_PAGES = Math.ceil(reviews.length / CARDS_PER_PAGE);

const Stars = ({ count }) => (
    <div className="stars" aria-label={`${count} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className="star" aria-hidden="true">
                {i < count ? "★" : "☆"}
            </span>
        ))}
    </div>
);

export default function TestimonialsSection() {
    const [page, setPage] = useState(0);

    const start = page * CARDS_PER_PAGE;
    const visible = reviews.slice(start, start + CARDS_PER_PAGE);

    const prev = () => setPage((p) => (p - 1 + TOTAL_PAGES) % TOTAL_PAGES);
    const next = () => setPage((p) => (p + 1) % TOTAL_PAGES);

    return (
        <section className="testimonials-section" >
            <div className="container">
           <div className="testimonials-container" aria-labelledby="testimonials-heading" >
                <h2 className="how-work-heading">
                    Trusted by <span>thousands of</span> happy customers
                </h2>

                <div className="slider-wrapper">
                    {/* Prev button */}
                    <button className="slider-btn" onClick={prev} aria-label="Previous reviews">
                        &#8249;
                    </button>

                    {/* Cards */}
                    <div className="cards-track">
                        {visible.map((review) => (
                            <div className="review-card" key={review.id}>
                                <div className="card-header">
                                    <div className="avatar-wrap">
                                        {review.avatar ? (
                                            <img
                                                src={review.avatar}
                                                alt={review.name}
                                                className="avatar-img"
                                            />
                                        ) : (
                                            <div className="avatar-placeholder" aria-hidden="true">
                                                {review.emoji}
                                            </div>
                                        )}
                                    </div>
                                    <div className="reviewer-info">
                                        <p className="reviewer-name">{review.name}</p>
                                        <Stars count={review.rating} />
                                    </div>
                                </div>
                                <p className="review-text">{review.text}</p>
                            </div>
                        ))}
                    </div>

                    {/* Next button */}
                    <button className="slider-btn" onClick={next} aria-label="Next reviews">
                        &#8250;
                    </button>
                </div>

                {/* Dots */}
                <div className="slider-dots" role="tablist" aria-label="Review pages">
                    {Array.from({ length: TOTAL_PAGES }).map((_, i) => (
                        <button
                            key={i}
                            className={`dot ${i === page ? "active" : ""}`}
                            onClick={() => setPage(i)}
                            aria-label={`Page ${i + 1}`}
                            aria-selected={i === page}
                            role="tab"
                        />
                    ))}
                </div>
            </div>
                </div>

        </section>
    );
}