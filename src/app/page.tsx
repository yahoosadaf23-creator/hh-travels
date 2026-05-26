"use client";
import { useState, useEffect } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = ["Home", "Services", "Fleet", "About", "Testimonials", "Contact"];
  return (
    <nav style={{
      position:"fixed",top:0,left:0,right:0,zIndex:999,
      background:scrolled?"#0a1628":"transparent",
      boxShadow:scrolled?"0 2px 20px rgba(0,0,0,0.3)":"none",
      transition:"all 0.3s ease",padding:"0 5%",
      display:"flex",alignItems:"center",justifyContent:"space-between",height:"72px",
    }}>
      <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
        <div style={{width:42,height:42,background:"linear-gradient(135deg,#c9a84c,#f0c96e)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Playfair Display,serif",fontWeight:800,color:"#0a1628",fontSize:16}}>HH</div>
        <div>
          <div style={{fontFamily:"Playfair Display,serif",color:"#fff",fontWeight:700,fontSize:18,lineHeight:1.1}}>H H Travels</div>
          <div style={{color:"#c9a84c",fontSize:10,letterSpacing:2}}>AHMEDABAD</div>
        </div>
      </div>
      <div style={{display:"flex",gap:32}}>
        {links.map(l => (
          <a key={l} href={"#"+l.toLowerCase()} style={{color:"#fff",textDecoration:"none",fontSize:14,fontWeight:500}}>{l}</a>
        ))}
      </div>
      <a href="tel:+919898354560" style={{background:"linear-gradient(135deg,#c9a84c,#f0c96e)",color:"#0a1628",padding:"10px 22px",borderRadius:4,fontWeight:700,fontSize:14,textDecoration:"none"}}>
        Call Now
      </a>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" style={{
      minHeight:"100vh",position:"relative",
      background:"linear-gradient(135deg,#0a1628 0%,#112240 50%,#0a1628 100%)",
      display:"flex",alignItems:"center",justifyContent:"center",
      padding:"120px 5% 80px",overflow:"hidden",
    }}>
      <div style={{position:"absolute",inset:0,opacity:0.05,backgroundImage:"radial-gradient(circle,#c9a84c 1px,transparent 1px)",backgroundSize:"40px 40px"}} />
      <div style={{position:"absolute",top:0,left:0,width:4,height:"100%",background:"linear-gradient(180deg,transparent,#c9a84c,transparent)"}} />
      <div style={{maxWidth:900,textAlign:"center",position:"relative",zIndex:1}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(201,168,76,0.15)",border:"1px solid rgba(201,168,76,0.4)",borderRadius:100,padding:"8px 20px",marginBottom:32}}>
          <span style={{color:"#c9a84c",fontSize:13,fontWeight:600,letterSpacing:1}}>AHMEDABAD'S #1 TAXI SERVICE</span>
        </div>
        <h1 style={{fontFamily:"Playfair Display,serif",fontSize:"clamp(2.5rem,6vw,4.5rem)",color:"#fff",lineHeight:1.15,marginBottom:24,fontWeight:800}}>
          Ahmedabad's Most<br />
          <span style={{color:"#c9a84c"}}>Trusted Taxi Service</span>
        </h1>
        <p style={{color:"rgba(255,255,255,0.8)",fontSize:"clamp(1rem,2vw,1.25rem)",marginBottom:40,lineHeight:1.7,maxWidth:600,margin:"0 auto 40px"}}>
          24x7 Local, Airport & Outstation Taxi Services<br />
          <strong style={{color:"#c9a84c"}}>Starting at just Rs 9/km</strong>
        </p>
        <div style={{display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap",marginBottom:60}}>
          <a href="tel:+919898354560" style={{background:"linear-gradient(135deg,#c9a84c,#f0c96e)",color:"#0a1628",padding:"16px 36px",borderRadius:4,fontWeight:700,fontSize:16,textDecoration:"none",display:"flex",alignItems:"center",gap:8,boxShadow:"0 8px 25px rgba(201,168,76,0.4)"}}>
            Call Now - Free
          </a>
          <a href="https://wa.me/919898354560?text=Hi%20I%20need%20a%20taxi%20booking" target="_blank" rel="noreferrer" style={{background:"#25D366",color:"#fff",padding:"16px 36px",borderRadius:4,fontWeight:700,fontSize:16,textDecoration:"none",display:"flex",alignItems:"center",gap:8,boxShadow:"0 8px 25px rgba(37,211,102,0.4)"}}>
            Book on WhatsApp
          </a>
        </div>
        <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
          {[{icon:"🏆",text:"35+ Years Experience"},{icon:"🕐",text:"24x7 Service"},{icon:"👨‍✈️",text:"Professional Drivers"},{icon:"✨",text:"Clean Vehicles"}].map(b => (
            <div key={b.text} style={{background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:8,padding:"10px 18px",display:"flex",alignItems:"center",gap:8}}>
              <span>{b.icon}</span>
              <span style={{color:"#fff",fontSize:13,fontWeight:500}}>{b.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    {number:"35+",label:"Years Experience"},
    {number:"5000+",label:"Trips Completed"},
    {number:"3000+",label:"Happy Customers"},
    {number:"24/7",label:"Support Available"},
  ];
  return (
    <section style={{background:"linear-gradient(135deg,#c9a84c,#f0c96e)",padding:"50px 5%"}}>
      <div style={{maxWidth:1100,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:32,textAlign:"center"}}>
        {stats.map(s => (
          <div key={s.label}>
            <div style={{fontFamily:"Playfair Display,serif",fontSize:"clamp(2rem,4vw,3rem)",fontWeight:800,color:"#0a1628"}}>{s.number}</div>
            <div style={{color:"#0a1628",fontWeight:600,fontSize:15,opacity:0.8}}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {icon:"🏙️",title:"Local Taxi Service",desc:"Reliable city rides across Ahmedabad — malls, hospitals, railways & more at affordable rates."},
    {icon:"✈️",title:"Airport Taxi Service",desc:"On-time airport pickups & drops to Sardar Vallabhbhai Patel International Airport."},
    {icon:"🛣️",title:"Outstation Cab Service",desc:"Comfortable one-way & round trips to Surat, Vadodara, Mumbai, Rajkot & all Gujarat."},
    {icon:"💼",title:"Corporate Taxi Service",desc:"Professional cab service for corporates with GST invoices, monthly packages available."},
    {icon:"🔄",title:"Round Trip Taxi",desc:"Best rates on round trips — Ahmedabad to any destination with experienced drivers."},
    {icon:"🗺️",title:"Ahmedabad Sightseeing",desc:"Explore Sabarmati Ashram, Adalaj Stepwell, Science City & all famous spots."},
  ];
  return (
    <section id="services" style={{padding:"90px 5%",background:"#f8f9fc"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:60}}>
          <p style={{color:"#c9a84c",fontWeight:600,letterSpacing:2,fontSize:13,marginBottom:12}}>WHAT WE OFFER</p>
          <h2 style={{fontFamily:"Playfair Display,serif",fontSize:"clamp(2rem,4vw,3rem)",color:"#0a1628",lineHeight:1.2}}>Our Premium Taxi Services</h2>
          <p style={{color:"#6b7280",fontSize:"1.1rem",lineHeight:1.7,maxWidth:550,margin:"16px auto 0"}}>From local rides to outstation trips — we cover every journey with comfort & safety.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:28}}>
          {services.map(s => (
            <div key={s.title} style={{background:"#fff",borderRadius:12,padding:"36px 28px",boxShadow:"0 4px 30px rgba(0,0,0,0.06)",transition:"all 0.3s ease",borderBottom:"3px solid transparent",cursor:"pointer"}}
              onMouseEnter={e => {(e.currentTarget as HTMLDivElement).style.transform="translateY(-6px)";(e.currentTarget as HTMLDivElement).style.borderBottomColor="#c9a84c";}}
              onMouseLeave={e => {(e.currentTarget as HTMLDivElement).style.transform="translateY(0)";(e.currentTarget as HTMLDivElement).style.borderBottomColor="transparent";}}>
              <div style={{fontSize:40,marginBottom:16}}>{s.icon}</div>
              <h3 style={{fontFamily:"Playfair Display,serif",fontSize:20,color:"#0a1628",marginBottom:12,fontWeight:700}}>{s.title}</h3>
              <p style={{color:"#6b7280",lineHeight:1.7,fontSize:15,marginBottom:20}}>{s.desc}</p>
              <a href="tel:+919898354560" style={{color:"#c9a84c",fontWeight:700,fontSize:14,textDecoration:"none"}}>Book Now →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const features = [
    {icon:"👨‍✈️",title:"Professional Drivers",desc:"Verified, trained & courteous drivers with 5+ years experience"},
    {icon:"👩",title:"Women Safety",desc:"Live tracking, SOS button & verified drivers for women passengers"},
    {icon:"📍",title:"GPS Enabled",desc:"All vehicles equipped with real-time GPS tracking for safety"},
    {icon:"💰",title:"No Hidden Charges",desc:"Transparent pricing — what you see is exactly what you pay"},
    {icon:"📞",title:"24x7 Support",desc:"Round-the-clock customer support for any assistance"},
    {icon:"🧼",title:"Sanitized Cars",desc:"Vehicles sanitized before every trip for your health & safety"},
    {icon:"⚡",title:"Instant Booking",desc:"Book in under 2 minutes via call or WhatsApp — no app needed"},
    {icon:"💎",title:"Affordable Pricing",desc:"Best rates in Ahmedabad starting at just Rs 9/km"},
  ];
  return (
    <section style={{padding:"90px 5%",background:"#0a1628"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:60}}>
          <p style={{color:"#c9a84c",fontWeight:600,letterSpacing:2,fontSize:13,marginBottom:12}}>WHY CHOOSE US</p>
          <h2 style={{fontFamily:"Playfair Display,serif",fontSize:"clamp(2rem,4vw,3rem)",color:"#fff",lineHeight:1.2}}>The H H Travels Difference</h2>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:24}}>
          {features.map(f => (
            <div key={f.title} style={{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(201,168,76,0.2)",borderRadius:12,padding:"28px 24px",transition:"all 0.3s"}}
              onMouseEnter={e => {(e.currentTarget as HTMLDivElement).style.background="rgba(201,168,76,0.1)";(e.currentTarget as HTMLDivElement).style.borderColor="rgba(201,168,76,0.5)";}}
              onMouseLeave={e => {(e.currentTarget as HTMLDivElement).style.background="rgba(255,255,255,0.05)";(e.currentTarget as HTMLDivElement).style.borderColor="rgba(201,168,76,0.2)";}}>
              <div style={{fontSize:32,marginBottom:14}}>{f.icon}</div>
              <h3 style={{color:"#fff",fontSize:17,fontWeight:700,marginBottom:8}}>{f.title}</h3>
              <p style={{color:"rgba(255,255,255,0.6)",fontSize:14,lineHeight:1.6}}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Fleet() {
  const vehicles = [
    {name:"Hatchback",price:"Rs 9/km",examples:"Swift, Datsun GO",pax:4,luggage:2,emoji:"🚗"},
    {name:"Sedan",price:"Rs 10/km",examples:"Aura, Dzire, Amaze",pax:4,luggage:3,emoji:"🚙"},
    {name:"Premium Sedan",price:"Rs 11/km",examples:"Ciaz, Ertiga",pax:5,luggage:3,emoji:"🚘"},
    {name:"Ertiga",price:"Rs 12/km",examples:"Maruti Ertiga",pax:7,luggage:4,emoji:"🚐"},
    {name:"Innova",price:"Rs 15/km",examples:"Toyota Innova",pax:7,luggage:5,emoji:"🚌"},
    {name:"Innova Crysta",price:"Rs 17/km",examples:"Toyota Innova Crysta",pax:7,luggage:5,emoji:"👑"},
  ];
  return (
    <section id="fleet" style={{padding:"90px 5%",background:"#f8f9fc"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:60}}>
          <p style={{color:"#c9a84c",fontWeight:600,letterSpacing:2,fontSize:13,marginBottom:12}}>OUR VEHICLES</p>
          <h2 style={{fontFamily:"Playfair Display,serif",fontSize:"clamp(2rem,4vw,3rem)",color:"#0a1628",lineHeight:1.2}}>Choose Your Ride</h2>
          <p style={{color:"#6b7280",fontSize:"1.1rem",lineHeight:1.7,maxWidth:500,margin:"16px auto 0"}}>From budget hatchbacks to premium SUVs — perfect vehicle for every journey.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:28}}>
          {vehicles.map(v => (
            <div key={v.name} style={{background:"#fff",borderRadius:12,overflow:"hidden",boxShadow:"0 4px 30px rgba(0,0,0,0.06)",transition:"all 0.3s"}}
              onMouseEnter={e => {(e.currentTarget as HTMLDivElement).style.transform="translateY(-6px)";(e.currentTarget as HTMLDivElement).style.boxShadow="0 16px 40px rgba(0,0,0,0.12)";}}
              onMouseLeave={e => {(e.currentTarget as HTMLDivElement).style.transform="translateY(0)";(e.currentTarget as HTMLDivElement).style.boxShadow="0 4px 30px rgba(0,0,0,0.06)";}}>
              <div style={{background:"linear-gradient(135deg,#0a1628,#112240)",padding:"32px 24px",textAlign:"center"}}>
                <div style={{fontSize:56,marginBottom:8}}>{v.emoji}</div>
                <h3 style={{fontFamily:"Playfair Display,serif",color:"#fff",fontSize:22,fontWeight:700}}>{v.name}</h3>
                <div style={{color:"#c9a84c",fontSize:13,marginTop:4}}>{v.examples}</div>
              </div>
              <div style={{padding:"24px"}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:20}}>
                  <div style={{textAlign:"center"}}>
                    <div style={{color:"#0a1628",fontWeight:700,fontSize:15}}>👥 {v.pax}</div>
                    <div style={{color:"#6b7280",fontSize:12}}>Passengers</div>
                  </div>
                  <div style={{textAlign:"center"}}>
                    <div style={{color:"#0a1628",fontWeight:700,fontSize:15}}>🧳 {v.luggage}</div>
                    <div style={{color:"#6b7280",fontSize:12}}>Bags</div>
                  </div>
                  <div style={{textAlign:"center"}}>
                    <div style={{color:"#0a1628",fontWeight:700,fontSize:15}}>AC</div>
                    <div style={{color:"#6b7280",fontSize:12}}>Available</div>
                  </div>
                  <div style={{textAlign:"center"}}>
                    <div style={{color:"#0a1628",fontWeight:700,fontSize:15}}>GPS</div>
                    <div style={{color:"#6b7280",fontSize:12}}>Enabled</div>
                  </div>
                </div>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <div style={{fontFamily:"Playfair Display,serif",fontSize:26,fontWeight:800,color:"#c9a84c"}}>{v.price}</div>
                  <a href="tel:+919898354560" style={{background:"linear-gradient(135deg,#c9a84c,#f0c96e)",color:"#0a1628",padding:"10px 20px",borderRadius:4,fontWeight:700,fontSize:14,textDecoration:"none"}}>Book Now</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Booking() {
  const [form, setForm] = useState({pickup:"",drop:"",date:"",time:"",name:"",phone:"",vehicle:""});
  const handleWhatsApp = () => {
    const msg = `Hi HH Travels! I want to book a taxi.\nPickup: ${form.pickup}\nDrop: ${form.drop}\nDate: ${form.date}\nTime: ${form.time}\nName: ${form.name}\nPhone: ${form.phone}\nVehicle: ${form.vehicle}`;
    window.open(`https://wa.me/919898354560?text=${encodeURIComponent(msg)}`,"_blank");
  };
  const inputStyle = {width:"100%",padding:"14px 16px",borderRadius:6,border:"1px solid rgba(201,168,76,0.3)",background:"rgba(255,255,255,0.05)",color:"#fff",fontSize:15,outline:"none",boxSizing:"border-box" as const};
  const labelStyle = {color:"rgba(255,255,255,0.7)",fontSize:13,fontWeight:600,marginBottom:6,display:"block",letterSpacing:0.5};
  return (
    <section id="contact" style={{padding:"90px 5%",background:"linear-gradient(135deg,#0a1628,#112240)"}}>
      <div style={{maxWidth:800,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:50}}>
          <p style={{color:"#c9a84c",fontWeight:600,letterSpacing:2,fontSize:13,marginBottom:12}}>QUICK BOOKING</p>
          <h2 style={{fontFamily:"Playfair Display,serif",fontSize:"clamp(2rem,4vw,3rem)",color:"#fff"}}>Book Your Taxi Now</h2>
          <p style={{color:"rgba(255,255,255,0.6)",marginTop:12}}>Fill the form below and we will confirm your booking instantly</p>
        </div>
        <div style={{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(201,168,76,0.2)",borderRadius:16,padding:"40px"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
            {[
              {key:"pickup",label:"Pickup Location",placeholder:"Enter pickup address"},
              {key:"drop",label:"Drop Location",placeholder:"Enter destination"},
              {key:"date",label:"Pickup Date",placeholder:"",type:"date"},
              {key:"time",label:"Pickup Time",placeholder:"",type:"time"},
              {key:"name",label:"Your Name",placeholder:"Enter your name"},
              {key:"phone",label:"Phone Number",placeholder:"+91 98765 43210"},
            ].map(f => (
              <div key={f.key} style={{display:"flex",flexDirection:"column"}}>
                <label style={labelStyle}>{f.label}</label>
                <input
                  type={f.type||"text"}
                  placeholder={f.placeholder}
                  value={form[f.key as keyof typeof form]}
                  onChange={e => setForm({...form,[f.key]:e.target.value})}
                  style={inputStyle}
                />
              </div>
            ))}
          </div>
          <div style={{marginTop:20}}>
            <label style={labelStyle}>Vehicle Type</label>
            <select value={form.vehicle} onChange={e => setForm({...form,vehicle:e.target.value})} style={{...inputStyle,cursor:"pointer"}}>
              <option value="" style={{background:"#0a1628"}}>Select Vehicle</option>
              <option value="Hatchback Rs9/km" style={{background:"#0a1628"}}>Hatchback - Rs 9/km</option>
              <option value="Sedan Rs10/km" style={{background:"#0a1628"}}>Sedan - Rs 10/km</option>
              <option value="Premium Sedan Rs11/km" style={{background:"#0a1628"}}>Premium Sedan - Rs 11/km</option>
              <option value="Ertiga Rs12/km" style={{background:"#0a1628"}}>Ertiga - Rs 12/km</option>
              <option value="Innova Rs15/km" style={{background:"#0a1628"}}>Innova - Rs 15/km</option>
              <option value="Innova Crysta Rs17/km" style={{background:"#0a1628"}}>Innova Crysta - Rs 17/km</option>
            </select>
          </div>
          <div style={{display:"flex",gap:16,marginTop:32,flexWrap:"wrap"}}>
            <a href="tel:+919898354560" style={{flex:1,background:"linear-gradient(135deg,#c9a84c,#f0c96e)",color:"#0a1628",padding:"16px",borderRadius:6,fontWeight:700,fontSize:16,textDecoration:"none",textAlign:"center",minWidth:200}}>
              Call for Instant Quote
            </a>
            <button onClick={handleWhatsApp} style={{flex:1,background:"#25D366",color:"#fff",border:"none",padding:"16px",borderRadius:6,fontWeight:700,fontSize:16,cursor:"pointer",minWidth:200}}>
              Book on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" style={{padding:"90px 5%",background:"#fff"}}>
      <div style={{maxWidth:1100,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:80,alignItems:"center"}}>
        <div>
          <p style={{color:"#c9a84c",fontWeight:600,letterSpacing:2,fontSize:13,marginBottom:12}}>OUR STORY</p>
          <h2 style={{fontFamily:"Playfair Display,serif",fontSize:"clamp(2rem,4vw,3rem)",color:"#0a1628",lineHeight:1.2,marginBottom:24}}>
            Serving Ahmedabad Since <span style={{color:"#c9a84c"}}>1985</span>
          </h2>
          <p style={{color:"#6b7280",lineHeight:1.8,marginBottom:20,fontSize:16}}>
            H H Travels was founded in 1985 with a single taxi and a commitment to honest, reliable service. Over 35+ years, we have grown into Ahmedabad's most trusted taxi company — serving thousands of families, corporates, and visitors every year.
          </p>
          <p style={{color:"#6b7280",lineHeight:1.8,marginBottom:32,fontSize:16}}>
            Our fleet of well-maintained, GPS-equipped vehicles and team of professional drivers ensure every journey is safe, comfortable, and on time.
          </p>
          <div style={{display:"flex",gap:40}}>
            {[["35+","Years"],["5000+","Trips"],["3000+","Customers"]].map(([n,l]) => (
              <div key={l}>
                <div style={{fontFamily:"Playfair Display,serif",fontSize:32,fontWeight:800,color:"#c9a84c"}}>{n}</div>
                <div style={{color:"#0a1628",fontWeight:600,fontSize:14}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          {[
            {year:"1985",title:"Founded",desc:"Started with 1 taxi in Paldi, Ahmedabad"},
            {year:"1995",title:"Fleet Expansion",desc:"Grew to 10 vehicles, added airport service"},
            {year:"2005",title:"Corporate Services",desc:"Launched dedicated corporate taxi packages"},
            {year:"2015",title:"GPS Integration",desc:"All vehicles equipped with GPS tracking"},
            {year:"2024",title:"Digital Booking",desc:"WhatsApp and online booking launched"},
          ].map((t,i) => (
            <div key={t.year} style={{display:"flex",gap:20,marginBottom:28}}>
              <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
                <div style={{width:44,height:44,borderRadius:"50%",minWidth:44,background:"linear-gradient(135deg,#c9a84c,#f0c96e)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:11,color:"#0a1628"}}>{t.year}</div>
                {i < 4 && <div style={{width:2,flex:1,background:"rgba(201,168,76,0.3)",marginTop:4}} />}
              </div>
              <div style={{paddingBottom:8}}>
                <div style={{fontWeight:700,color:"#0a1628",fontSize:16,marginBottom:4}}>{t.title}</div>
                <div style={{color:"#6b7280",fontSize:14,lineHeight:1.6}}>{t.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    {name:"Rahul Mehta",role:"Business Owner",rating:5,text:"HH Travels has been my go-to for airport pickups for 5 years. Always on time, professional drivers, and clean cars. Highly recommended!"},
    {name:"Priya Shah",role:"Working Professional",rating:5,text:"Best taxi service in Ahmedabad! Booked via WhatsApp and the cab arrived in 15 minutes. Driver was polite and took the fastest route."},
    {name:"Suresh Patel",role:"Senior Citizen",rating:5,text:"Very trustworthy company. I use them for hospital visits and they are always punctual and helpful. God bless HH Travels!"},
    {name:"Neha Joshi",role:"IT Professional",rating:5,text:"I travel solo often and feel safe with HH Travels. Live tracking and verified drivers give me confidence. 10/10 service!"},
    {name:"Amit Desai",role:"Corporate Manager",rating:5,text:"We use HH Travels for all our corporate travel needs. GST invoices, professional service, and great pricing. Perfect for business."},
    {name:"Kavita Trivedi",role:"Homemaker",rating:5,text:"Went to Surat for a family function — smooth round trip, comfortable Innova, and very reasonable price. Will book again!"},
  ];
  return (
    <section id="testimonials" style={{padding:"90px 5%",background:"#f8f9fc"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:60}}>
          <p style={{color:"#c9a84c",fontWeight:600,letterSpacing:2,fontSize:13,marginBottom:12}}>CUSTOMER REVIEWS</p>
          <h2 style={{fontFamily:"Playfair Display,serif",fontSize:"clamp(2rem,4vw,3rem)",color:"#0a1628",lineHeight:1.2}}>What Our Customers Say</h2>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:28}}>
          {reviews.map(r => (
            <div key={r.name} style={{background:"#fff",borderRadius:12,padding:"28px",boxShadow:"0 4px 30px rgba(0,0,0,0.06)",borderTop:"3px solid #c9a84c"}}>
              <div style={{color:"#c9a84c",fontSize:20,marginBottom:12}}>{"★".repeat(r.rating)}</div>
              <p style={{color:"#374151",lineHeight:1.7,fontSize:15,marginBottom:20,fontStyle:"italic"}}>"{r.text}"</p>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:44,height:44,borderRadius:"50%",background:"linear-gradient(135deg,#0a1628,#112240)",display:"flex",alignItems:"center",justifyContent:"center",color:"#c9a84c",fontWeight:700,fontSize:16}}>{r.name[0]}</div>
                <div>
                  <div style={{fontWeight:700,color:"#0a1628",fontSize:15}}>{r.name}</div>
                  <div style={{color:"#6b7280",fontSize:13}}>{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number|null>(null);
  const faqs = [
    {q:"What is the starting fare for taxi service in Ahmedabad?",a:"Our taxi service starts at just Rs 9/km for hatchback vehicles. Sedans start at Rs 10/km, Premium Sedans at Rs 11/km, Innova at Rs 15/km and Innova Crysta at Rs 17/km."},
    {q:"How do I book a taxi with HH Travels?",a:"You can book instantly by calling +91 9898354560 or sending a WhatsApp message. No app download needed — just a quick call or message!"},
    {q:"Is HH Travels available 24x7?",a:"Yes! We operate 24 hours a day, 7 days a week, 365 days a year — including public holidays."},
    {q:"Do you provide airport taxi service in Ahmedabad?",a:"Yes, we provide airport pickup and drop services to Sardar Vallabhbhai Patel International Airport at very affordable rates."},
    {q:"What outstation destinations do you cover?",a:"We cover all major Gujarat cities including Surat, Vadodara, Rajkot, Gandhinagar, Anand, and also Mumbai, Udaipur, Mount Abu and more."},
    {q:"Are your drivers verified and trained?",a:"Yes, all our drivers are police-verified, professionally trained, and have 5+ years of experience. They are courteous and knowledgeable about Ahmedabad roads."},
    {q:"Do you charge extra for night travel?",a:"A nominal night surcharge applies for bookings between 11 PM and 6 AM. Our team will inform you of exact charges at the time of booking."},
    {q:"Are there any hidden charges?",a:"Absolutely not! We believe in complete price transparency. The fare quoted at booking is exactly what you pay — no surprises."},
    {q:"Do you offer corporate taxi packages?",a:"Yes! We offer special monthly and annual packages for corporates with GST invoices, dedicated account managers, and priority service."},
    {q:"Can I book a round trip?",a:"Yes! We offer round trip cab services at discounted rates. Round trips are available for local, outstation, and sightseeing tours."},
    {q:"What vehicles are available for outstation trips?",a:"For outstation trips, we recommend Sedan, Innova, or Innova Crysta for maximum comfort on long journeys."},
    {q:"Is there a waiting charge?",a:"Waiting charges apply after a free waiting period of 15 minutes for local trips. Our team will inform you of applicable charges."},
    {q:"Do you provide sanitized cars?",a:"Yes! All our vehicles are thoroughly sanitized before every trip for the health and safety of our passengers."},
    {q:"Can I track my cab in real time?",a:"Yes! All our vehicles are equipped with GPS. You can track your driver's location after booking confirmation."},
    {q:"What payment methods do you accept?",a:"We accept cash, UPI (GPay, PhonePe, Paytm), and bank transfers. Payment is collected after the trip is completed."},
  ];
  return (
    <section style={{padding:"90px 5%",background:"#fff"}}>
      <div style={{maxWidth:800,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:60}}>
          <p style={{color:"#c9a84c",fontWeight:600,letterSpacing:2,fontSize:13,marginBottom:12}}>FAQ</p>
          <h2 style={{fontFamily:"Playfair Display,serif",fontSize:"clamp(2rem,4vw,3rem)",color:"#0a1628",lineHeight:1.2}}>Frequently Asked Questions</h2>
        </div>
        {faqs.map((f,i) => (
          <div key={i} style={{border:"1px solid #e5e7eb",borderRadius:8,marginBottom:12,overflow:"hidden"}}>
            <button onClick={() => setOpen(open===i?null:i)} style={{width:"100%",padding:"20px 24px",background:open===i?"#0a1628":"#fff",border:"none",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",textAlign:"left"}}>
              <span style={{fontWeight:600,fontSize:15,color:open===i?"#fff":"#0a1628",paddingRight:16}}>{f.q}</span>
              <span style={{color:"#c9a84c",fontSize:20,minWidth:24}}>{open===i?"−":"+"}</span>
            </button>
            {open===i && (
              <div style={{padding:"16px 24px",background:"#f8f9fc",color:"#6b7280",lineHeight:1.7,fontSize:15}}>{f.a}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function ContactInfo() {
  return (
    <section style={{padding:"90px 5%",background:"#f8f9fc"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:60}}>
          <p style={{color:"#c9a84c",fontWeight:600,letterSpacing:2,fontSize:13,marginBottom:12}}>GET IN TOUCH</p>
          <h2 style={{fontFamily:"Playfair Display,serif",fontSize:"clamp(2rem,4vw,3rem)",color:"#0a1628",lineHeight:1.2}}>Contact Us</h2>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:28,marginBottom:50}}>
          {[
            {icon:"📍",title:"Our Address",info:"B-510, 5th Floor, Sivanta One, Opp. Bank of Baroda, Paldi, Ahmedabad 380007"},
            {icon:"📞",title:"Phone Number",info:"+91 9898354560",link:"tel:+919898354560"},
            {icon:"💬",title:"WhatsApp",info:"Chat with us instantly",link:"https://wa.me/919898354560"},
            {icon:"🕐",title:"Working Hours",info:"24x7 — Always Available"},
          ].map(c => (
            <div key={c.title} style={{background:"#fff",borderRadius:12,padding:"32px 24px",boxShadow:"0 4px 30px rgba(0,0,0,0.06)",textAlign:"center"}}>
              <div style={{fontSize:36,marginBottom:16}}>{c.icon}</div>
              <h3 style={{fontWeight:700,color:"#0a1628",marginBottom:8,fontSize:17}}>{c.title}</h3>
              {c.link ? (
                <a href={c.link} style={{color:"#c9a84c",fontWeight:600,textDecoration:"none",fontSize:15}}>{c.info}</a>
              ) : (
                <p style={{color:"#6b7280",fontSize:15,lineHeight:1.6}}>{c.info}</p>
              )}
            </div>
          ))}
        </div>
        <div style={{borderRadius:12,overflow:"hidden",boxShadow:"0 4px 30px rgba(0,0,0,0.1)"}}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.3738282351166!2d72.5675!3d23.0179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848abad8b0e1%3A0x4e1e5c6e5b5b5b5b!2sPaldi%2C%20Ahmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%" height="400" style={{border:0}} allowFullScreen loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{background:"#0a1628",padding:"60px 5% 30px"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:48,marginBottom:50}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
              <div style={{width:42,height:42,background:"linear-gradient(135deg,#c9a84c,#f0c96e)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Playfair Display,serif",fontWeight:800,color:"#0a1628",fontSize:16}}>HH</div>
              <div style={{fontFamily:"Playfair Display,serif",color:"#fff",fontWeight:700,fontSize:18}}>H H Travels</div>
            </div>
            <p style={{color:"rgba(255,255,255,0.6)",lineHeight:1.7,fontSize:14,marginBottom:20}}>
              Ahmedabad's most trusted taxi service since 1985. 24x7 service, professional drivers, affordable rates.
            </p>
          </div>
          <div>
            <h4 style={{color:"#c9a84c",fontWeight:700,marginBottom:20,fontSize:15,letterSpacing:1}}>QUICK LINKS</h4>
            {["Home","Services","Fleet","About Us","Testimonials","Contact"].map(l => (
              <a key={l} href={"#"+l.toLowerCase().replace(" ","")} style={{display:"block",color:"rgba(255,255,255,0.6)",textDecoration:"none",fontSize:14,marginBottom:10}}>
                {l}
              </a>
            ))}
          </div>
          <div>
            <h4 style={{color:"#c9a84c",fontWeight:700,marginBottom:20,fontSize:15,letterSpacing:1}}>SERVICES</h4>
            {["Local Taxi Service","Airport Taxi Service","Outstation Cab","Corporate Taxi","Round Trip","Sightseeing"].map(s => (
              <a key={s} href="#services" style={{display:"block",color:"rgba(255,255,255,0.6)",textDecoration:"none",fontSize:14,marginBottom:10}}>{s}</a>
            ))}
          </div>
          <div>
            <h4 style={{color:"#c9a84c",fontWeight:700,marginBottom:20,fontSize:15,letterSpacing:1}}>CONTACT</h4>
            <p style={{color:"rgba(255,255,255,0.6)",fontSize:14,lineHeight:1.7,marginBottom:12}}>
              B-510, 5th Floor, Sivanta One,<br />Paldi, Ahmedabad 380007
            </p>
            <a href="tel:+919898354560" style={{color:"#c9a84c",fontSize:16,fontWeight:700,textDecoration:"none",display:"block",marginBottom:8}}>
              +91 9898354560
            </a>
            <a href="https://wa.me/919898354560" target="_blank" rel="noreferrer" style={{color:"#25D366",fontSize:14,fontWeight:600,textDecoration:"none"}}>
              WhatsApp Us
            </a>
          </div>
        </div>
        <div style={{borderTop:"1px solid rgba(255,255,255,0.1)",paddingTop:24,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
          <p style={{color:"rgba(255,255,255,0.4)",fontSize:13}}>2024 H H Travels. All rights reserved.</p>
          <div style={{display:"flex",gap:24}}>
            {["Privacy Policy","Terms & Conditions"].map(l => (
              <a key={l} href="#" style={{color:"rgba(255,255,255,0.4)",fontSize:13,textDecoration:"none"}}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <a href="https://wa.me/919898354560" target="_blank" rel="noreferrer" className="whatsapp-float pulse">💬</a>
      <a href="tel:+919898354560" className="call-float">📞</a>
      <Hero />
      <Stats />
      <Services />
      <WhyUs />
      <Fleet />
      <Booking />
      <About />
      <Testimonials />
      <FAQ />
      <ContactInfo />
      <Footer />
    </>
  );
}
