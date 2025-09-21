import React from 'react'
import Profil from '../assets/profil.jpg'

function Hero() {
  return (
    <section className="bg-light text-center py-5">
      <div className="container">
        {/* Gambar bulat */}
        <img
          src={Profil}
          alt="Profile"
          className="rounded-circle img-fluid mb-4"
          style={{ width: "200px", height: "200px", objectFit: "cover" }}
        />

        {/* Teks */}
        <h1 className="fw-bold">Rishfan Mailizar</h1>
        <h1 className="text-primary">3337230067</h1>
      </div>
    </section>
  )
}

export default Hero