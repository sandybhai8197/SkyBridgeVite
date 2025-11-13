import React from 'react'
import Hero from './Hero'
import Agriculture from '../../assets/agriculture.jpg.jpg'
import Dryfruit from '../../assets/Dryfruit.jpg'
import Spices from '../../assets/Spices.jpeg'
import Ayurved from '../../assets/Ayurved.jpg'


export default function Home() {
    return (
        <>
            <Hero></Hero>
            <section className="py-5 bg-light">
                <div className="container text-center">
                    <h2 className="mb-4 fw-bold">Our Export Products</h2>
                    <p className="mb-5 text-muted">We deliver globally trusted, high-quality export goods.</p>

                    <div className="row g-4">
                        <div className="col-md-3">
                            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="text-decoration-none" >
                                <div className="card border-0 shadow-sm h-100">
                                    <img src={Agriculture} alt='Agriulture' />
                                    <div className="card-body">
                                        <h5 className="card-title">Agriculture Products</h5>
                                        <p className="card-text text-muted">Premium grains, spices, and fresh produce exported worldwide.</p>
                                    </div>
                                </div>
                            </a>
                        </div>

                        <div className="col-md-3">
                            <div className="card border-0 shadow-sm h-100">
                                <img src={Dryfruit} alt="Dryfruit" />
                                <div className="card-body">
                                    <h5 className="card-title">Dry Fruits</h5>
                                    <p className="card-text text-muted">High-quality fabrics and apparel crafted with excellence.</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="card border-0 shadow-sm h-100">
                                <img src={Spices} className="card-img-top" alt="Spices" />
                                <div className="card-body">
                                    <h5 className="card-title">Spices</h5>
                                    <p className="card-text text-muted">Beautiful handmade crafts showcasing traditional artistry.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="card border-0 shadow-sm h-100">
                                <img src={Ayurved} className="card-img-top" alt="Ayurved" />
                                <div className="card-body">
                                    <h5 className="card-title">Ayurvedic products</h5>
                                    <p className="card-text text-muted">Beautiful handmade crafts showcasing traditional artistry.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}
