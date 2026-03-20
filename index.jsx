import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Website() {
  return (
    <div className="font-sans">
      {/* HERO */}
      <section className="h-screen bg-black text-white flex flex-col justify-center items-center text-center p-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Wiki Pix Photo Media
        </h1>
        <p className="text-lg md:text-2xl mb-6">
          Professional Photography & Video for Real Estate, Events & Brands
        </p>
        <a href="https://wa.me/27XXXXXXXXX">
          <Button className="text-lg px-6 py-4">Book on WhatsApp</Button>
        </a>
      </section>

      {/* SERVICES */}
      <section className="p-10 grid md:grid-cols-3 gap-6">
        {[
          "Real Estate Media",
          "Event Photography",
          "Action Photography",
          "Drone Footage",
          "Social Media Content",
          "Guesthouse Marketing",
        ].map((service, index) => (
          <Card key={index} className="rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <h3 className="text-xl font-semibold">{service}</h3>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* PORTFOLIO */}
      <section className="p-10 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-6">Portfolio</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[1,2,3,4,5,6].map((item) => (
            <div key={item} className="h-48 bg-gray-300 rounded-xl flex items-center justify-center">
              <span>Image {item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="p-10 text-center">
        <h2 className="text-3xl font-bold mb-6">Pricing</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Basic", price: "R1500", desc: "Small shoots & quick sessions" },
            { title: "Standard", price: "R3000", desc: "Most popular for events & real estate" },
            { title: "Premium", price: "R6000+", desc: "Full service with video & drone" },
          ].map((plan, index) => (
            <Card key={index} className="rounded-2xl shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{plan.title}</h3>
                <p className="text-2xl font-bold mb-2">{plan.price}</p>
                <p className="mb-4">{plan.desc}</p>
                <a href="https://wa.me/27XXXXXXXXX">
                  <Button>Enquire</Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="p-10 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-4">About Us</h2>
        <p className="max-w-2xl mx-auto">
          We help businesses stand out with high-quality photography and video.
          From real estate listings to events and action shots, we create visuals
          that attract attention and drive results.
        </p>
      </section>

      {/* BOOKING */}
      <section className="p-10 text-center">
        <h2 className="text-3xl font-bold mb-6">Book a Shoot</h2>
        <form className="max-w-xl mx-auto grid gap-4">
          <input className="p-3 border rounded" placeholder="Name" />
          <input className="p-3 border rounded" placeholder="Email" />
          <input className="p-3 border rounded" placeholder="Phone" />
          <textarea className="p-3 border rounded" placeholder="What do you need?" />
          <Button className="p-4">Submit Booking</Button>
        </form>
      </section>

      {/* CONTACT */}
      <section className="p-10 bg-black text-white text-center">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-2"><Phone size={18}/> WhatsApp: 27XXXXXXXXX</div>
          <div className="flex items-center gap-2"><Mail size={18}/> Email: your@email.com</div>
          <div className="flex items-center gap-2"><MapPin size={18}/> Bloemfontein</div>
        </div>
      </section>
    </div>
  );
}
