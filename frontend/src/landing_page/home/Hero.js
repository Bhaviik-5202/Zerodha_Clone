import React from 'react'
import { Link } from 'react-router-dom'

function Hero() {
    return (
        <div className='container p-5 mb-5'>
            <div className='row text-center'>
                <img src='/media/main.svg' alt='Zerodha platform showcase' className='mb-5 img-fluid' style={{ maxWidth: "800px", margin: "0 auto" }} />
                <h1 className='mt-5'>Invest in everything</h1>
                <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <Link to="/signup" className='p-2 btn btn-primary fs-5 px-4' style={{ maxWidth: "220px", margin: "0 auto" }}>Sign up for free</Link >
            </div>

        </div>
    );
}

export default Hero;
