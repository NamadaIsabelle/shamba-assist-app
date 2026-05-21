import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ShambaAssist — Smart Farming for Kenya",
  description: "AI-powered crop disease detection and soil health monitoring for smallholder farmers in Kenya.",
};

export default function Home() {
  return (
    <main style={{ fontFamily: "'DM Sans', sans-serif", background: "#0a1a08", color: "#f5ede0", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Playfair+Display:ital,wght@1,700&display=swap');
        :root {
          --green: #4a9b2f;
          --green-light: #6abe45;
          --terra: #c4622d;
          --terra-light: #e07d4a;
          --gold: #d4930a;
          --cream: #f5ede0;
          --muted: rgba(245,237,224,0.5);
          --dark: #0a1a08;
          --dark2: #111f0e;
          --dark3: #1a2e16;
          --border: rgba(245,237,224,0.08);
        }
        * { margin: 0; padding: 0; box-sizing: border-box; scroll-behavior: smooth; }
        .nav-link { color: var(--muted); text-decoration: none; font-size: 0.875rem; transition: color 0.2s; }
        .nav-link:hover { color: var(--cream); }
        .btn-p { background: var(--terra); color: var(--cream); padding: 0.65rem 1.4rem; border-radius: 10px; text-decoration: none; font-size: 0.875rem; font-weight: 600; transition: all 0.2s; display: inline-block; }
        .btn-p:hover { background: var(--terra-light); transform: translateY(-1px); }
        .btn-g { background: transparent; color: var(--cream); border: 0.5px solid rgba(245,237,224,0.2); padding: 0.65rem 1.4rem; border-radius: 10px; text-decoration: none; font-size: 0.875rem; transition: all 0.2s; display: inline-block; }
        .btn-g:hover { border-color: rgba(245,237,224,0.4); }
        .badge { display: inline-flex; align-items: center; gap: 6px; background: rgba(196,98,45,0.15); border: 0.5px solid rgba(196,98,45,0.3); color: var(--terra-light); padding: 0.35rem 0.85rem; border-radius: 100px; font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 1.5rem; }
        .dot { width: 6px; height: 6px; background: var(--terra); border-radius: 50%; animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        .section-label { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.12em; color: var(--terra); margin-bottom: 0.75rem; font-weight: 600; }
        .section-title { font-size: clamp(1.75rem, 3vw, 2.5rem); font-weight: 700; letter-spacing: -0.03em; margin-bottom: 2.5rem; line-height: 1.15; }
        .feature-card { background: var(--dark3); border: 0.5px solid var(--border); border-radius: 16px; padding: 1.5rem; transition: all 0.2s; }
        .feature-card:hover { border-color: rgba(196,98,45,0.3); transform: translateY(-2px); }
        .county-card { background: var(--dark2); border: 0.5px solid var(--border); border-radius: 14px; padding: 1.1rem; transition: border-color 0.2s; }
        .county-card:hover { border-color: rgba(212,147,10,0.3); }
        .step-card { text-align: center; }
        .slider-row { margin-bottom: 1.25rem; }
        .slider-label { display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 8px; color: var(--muted); }
        input[type=range] { width: 100%; -webkit-appearance: none; height: 6px; border-radius: 3px; background: rgba(245,237,224,0.1); outline: none; cursor: pointer; }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; border-radius: 50%; cursor: pointer; }
        .footer-link { color: var(--muted); text-decoration: none; font-size: 0.78rem; transition: color 0.2s; }
        .footer-link:hover { color: var(--cream); }
      `}</style>

      {/* NAV */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.25rem 6%", background: "rgba(10,26,8,0.95)", backdropFilter: "blur(10px)", borderBottom: "0.5px solid var(--border)", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ fontSize: "1.3rem", fontWeight: 700, letterSpacing: "-0.03em" }}>
          Shamba<span style={{ color: "var(--terra)" }}>Ass</span><span style={{ color: "var(--green-light)" }}>AI</span>st
        </div>
        <div style={{ display: "flex", gap: "2rem" }}>
          <a href="#features" className="nav-link">Features</a>
          <a href="#counties" className="nav-link">Coverage</a>
          <a href="#how" className="nav-link">How it works</a>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <a href="/auth" className="btn-g">Sign in</a>
          <a href="/auth" className="btn-p">Start free →</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ padding: "5rem 6% 4rem", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "4rem", alignItems: "center" }}>
        <div>
          <div className="badge"><span className="dot"></span>Built for Kenyan farmers</div>
          <h1 style={{ fontSize: "clamp(2.5rem,4.5vw,4rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.04em", marginBottom: "1.5rem" }}>
            Your shamba,<br />
            <em style={{ fontFamily: "'Playfair Display',serif", fontStyle: "italic", color: "var(--green-light)" }}>smarter</em> every<br />
            season.
          </h1>
          <p style={{ fontSize: "1rem", color: "var(--muted)", lineHeight: 1.75, marginBottom: "2rem", maxWidth: "480px" }}>
            AI-powered crop disease detection and soil monitoring — combining IoT sensors with image analysis to protect your harvest across Kenya.
          </p>
          <div style={{ display: "flex", gap: "1rem" }}>
            <a href="/auth" className="btn-p">Get started free →</a>
            <a href="#how" className="btn-g">See how it works</a>
          </div>
          <div style={{ display: "flex", gap: "2rem", marginTop: "2.5rem", paddingTop: "2rem", borderTop: "0.5px solid var(--border)" }}>
            {[
              { n: "99%", l: "Diagnosis accuracy" },
              { n: "11", l: "Disease classes" },
              { n: "SMS", l: "Works offline" },
              { n: "Free", l: "For farmers" },
            ].map(s => (
              <div key={s.l}>
                <div style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--green-light)" }}>{s.n}</div>
                <div style={{ fontSize: "0.72rem", color: "var(--muted)", marginTop: "2px" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero card */}
        <div style={{ background: "var(--dark2)", border: "0.5px solid var(--border)", borderRadius: "20px", padding: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
            <div>
              <div style={{ fontSize: "0.72rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Live farm status</div>
              <div style={{ fontSize: "0.95rem", fontWeight: 700, marginTop: "2px" }}>Jane&apos;s Shamba, Kisii</div>
            </div>
            <div style={{ background: "rgba(196,98,45,0.15)", color: "var(--terra-light)", fontSize: "0.7rem", padding: "3px 10px", borderRadius: "100px", border: "0.5px solid rgba(196,98,45,0.2)" }}>⚠ 1 Alert</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", marginBottom: "6px", color: "var(--muted)" }}>
            <span>Overall health score</span><span style={{ color: "var(--green-light)", fontWeight: 700 }}>74/100</span>
          </div>
          <div style={{ height: "8px", background: "rgba(245,237,224,0.07)", borderRadius: "4px", overflow: "hidden", marginBottom: "1.25rem" }}>
            <div style={{ height: "100%", width: "74%", background: "var(--green)", borderRadius: "4px" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginBottom: "1.25rem" }}>
            {[
              { v: "68%", c: "var(--green-light)", n: "Moisture" },
              { v: "Low", c: "var(--terra-light)", n: "Nitrogen" },
              { v: "24°C", c: "var(--green-light)", n: "Temp" },
            ].map(s => (
              <div key={s.n} style={{ background: "rgba(245,237,224,0.04)", borderRadius: "10px", padding: "0.65rem", textAlign: "center" }}>
                <div style={{ fontSize: "1.1rem", fontWeight: 700, color: s.c }}>{s.v}</div>
                <div style={{ fontSize: "0.65rem", color: "var(--muted)", marginTop: "2px" }}>{s.n}</div>
              </div>
            ))}
          </div>
          <div style={{ background: "rgba(74,155,47,0.08)", border: "0.5px solid rgba(74,155,47,0.2)", borderRadius: "10px", padding: "0.85rem" }}>
            <div style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--green-light)", marginBottom: "4px" }}>🔬 AI Diagnosis — Maize, Field A</div>
            <div style={{ fontSize: "0.75rem", color: "var(--muted)", lineHeight: 1.6 }}>Early grey leaf spot detected. Apply fungicide within 48 hours. Nitrogen top-dressing recommended.</div>
            <div style={{ display: "inline-block", background: "rgba(212,147,10,0.12)", color: "var(--gold)", border: "0.5px solid rgba(212,147,10,0.2)", fontSize: "0.65rem", padding: "2px 8px", borderRadius: "100px", marginTop: "8px" }}>📍 Kisii County · 2.4 acres</div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ padding: "4rem 6%", background: "var(--dark2)" }}>
        <div className="section-label">What ShambaAssist does</div>
        <div className="section-title">One tool. Full picture<br />of your farm&apos;s health.</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.25rem" }}>
          {[
            { icon: "🌱", bg: "rgba(74,155,47,0.12)", title: "Soil sensor fusion", desc: "Combines moisture, NPK, temperature and humidity into a single crop health score. Works with real or simulated sensors.", tag: "IoT + AI", tc: "var(--green-light)", tb: "rgba(74,155,47,0.1)" },
            { icon: "📷", bg: "rgba(196,98,45,0.12)", title: "Crop image diagnosis", desc: "Upload a photo of your maize, tomato, or potato leaves. Trained on East African crop varieties at 99% accuracy.", tag: "Computer vision", tc: "var(--terra-light)", tb: "rgba(196,98,45,0.1)" },
            { icon: "📱", bg: "rgba(212,147,10,0.12)", title: "SMS alerts — any phone", desc: "No smartphone needed. Critical alerts via SMS using Africa's Talking API — built for Kenya's network.", tag: "Low bandwidth", tc: "var(--gold)", tb: "rgba(212,147,10,0.1)" },
            { icon: "👨‍🌾", bg: "rgba(74,155,47,0.12)", title: "Local agronomist network", desc: "Every mkulima is paired with a local agronomist who sets up sensors, reviews diagnoses, and can visit your shamba.", tag: "Human + tech", tc: "var(--green-light)", tb: "rgba(74,155,47,0.1)" },
            { icon: "🗺️", bg: "rgba(196,98,45,0.12)", title: "County-level insights", desc: "Recommendations based on your county's rainfall, soil type and local mazao — not generic global advice.", tag: "Hyper-local", tc: "var(--terra-light)", tb: "rgba(196,98,45,0.1)" },
            { icon: "📈", bg: "rgba(212,147,10,0.12)", title: "Yield forecasting", desc: "Track soil trends season by season. Get harvest estimates and optimal planting windows for your plot.", tag: "Predictive AI", tc: "var(--gold)", tb: "rgba(212,147,10,0.1)" },
          ].map(f => (
            <div key={f.title} className="feature-card">
              <div style={{ width: "42px", height: "42px", borderRadius: "12px", background: f.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", marginBottom: "1rem" }}>{f.icon}</div>
              <div style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: "0.5rem" }}>{f.title}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.65 }}>{f.desc}</div>
              <span style={{ display: "inline-block", marginTop: "0.75rem", fontSize: "0.65rem", padding: "2px 8px", borderRadius: "100px", fontWeight: 600, background: f.tb, color: f.tc }}>{f.tag}</span>
            </div>
          ))}
        </div>
      </section>

      {/* COUNTIES */}
      <section id="counties" style={{ padding: "4rem 6%" }}>
        <div className="section-label">Where we work</div>
        <div className="section-title">Serving farmers across<br />Kenya&apos;s farming counties.</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1rem" }}>
          {[
            { n: "Kisii", c: "Maize · Tea · Beans", a: true },
            { n: "Nakuru", c: "Maize · Wheat · Pyrethrum", a: true },
            { n: "Meru", c: "Tea · Coffee · Miraa", a: true },
            { n: "Kiambu", c: "Tea · Vegetables · Coffee", a: true },
            { n: "Homabay", c: "Maize · Sorghum · Beans", a: true },
            { n: "Bomet", c: "Tea · Maize · Pyrethrum", a: true },
            { n: "Nyamira", c: "Tea · Maize · Avocado", a: true },
            { n: "Eldoret", c: "Maize · Wheat · Sunflower", a: false },
          ].map(c => (
            <div key={c.n} className="county-card">
              <div style={{ fontSize: "0.9rem", fontWeight: 700, marginBottom: "4px" }}>{c.n}</div>
              <div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>{c.c}</div>
              <div style={{ fontSize: "0.7rem", marginTop: "6px", fontWeight: 600, color: c.a ? "var(--gold)" : "rgba(245,237,224,0.25)" }}>{c.a ? "● Active" : "○ Coming soon"}</div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE SOIL CHECKER */}
      <section style={{ padding: "4rem 6%", background: "var(--dark2)" }}>
        <div style={{ textAlign: "center", marginBottom: "0" }}>
          <div className="section-label" style={{ textAlign: "center" }}>Try it now</div>
          <div className="section-title" style={{ fontSize: "1.75rem", textAlign: "center" }}>Check your soil health score</div>
        </div>
        <div style={{ background: "var(--dark3)", border: "0.5px solid var(--border)", borderRadius: "20px", padding: "2rem", maxWidth: "560px", margin: "0 auto" }}>
          {[
            { id: "moisture", label: "Soil moisture", defaultVal: 65, min: 0, max: 100, unit: "%", color: "#4a9b2f" },
            { id: "nitrogen", label: "Nitrogen level", defaultVal: 50, min: 0, max: 100, unit: "", color: "#c4622d" },
            { id: "temp", label: "Temperature", defaultVal: 24, min: 10, max: 45, unit: "°C", color: "#d4930a" },
          ].map(s => (
            <div key={s.id} className="slider-row">
              <div className="slider-label">
                <span>{s.label}</span>
                <span style={{ fontWeight: 700, color: "var(--cream)" }} id={`${s.id}Val`}>{s.defaultVal}{s.unit}</span>
              </div>
              <input type="range" id={s.id} min={s.min} max={s.max} defaultValue={s.defaultVal} style={{ accentColor: s.color }} />
            </div>
          ))}
          <div style={{ background: "rgba(245,237,224,0.04)", borderRadius: "12px", padding: "1.25rem", marginTop: "1.5rem", textAlign: "center" }}>
            <div id="soilScore" style={{ fontSize: "2.5rem", fontWeight: 800, color: "var(--green-light)", marginBottom: "0.25rem" }}>72</div>
            <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>Soil health score out of 100</div>
            <div id="soilRec" style={{ fontSize: "0.8rem", marginTop: "0.75rem", lineHeight: 1.6, color: "var(--muted)" }}>Your soil conditions are good. Monitor nitrogen and maintain current irrigation schedule.</div>
          </div>
        </div>
        <script dangerouslySetInnerHTML={{ __html: `
          function nl(v){if(v<30)return'Very low';if(v<50)return'Low';if(v<70)return'Medium';if(v<90)return'Good';return'High';}
          function calc(m,n,t){let s=0;s+=m>=60&&m<=80?35:m>=40?20:5;s+=n>=50&&n<=80?35:n>=30?20:5;s+=t>=18&&t<=30?30:t>=10?15:5;return s;}
          function col(s){return s>=80?'#6abe45':s>=60?'#d4930a':s>=40?'#e07d4a':'#c4622d';}
          function rec(s){if(s>=80)return'Excellent! Your shamba is well positioned for a strong harvest this season.';if(s>=60)return'Good conditions. Consider nitrogen top-dressing if levels are low.';if(s>=40)return'Some improvements needed — consult your agronomist.';return'Soil conditions are poor — contact your agronomist for an urgent farm visit.';}
          function update(){
            var m=+document.getElementById('moisture').value,n=+document.getElementById('nitrogen').value,t=+document.getElementById('temp').value;
            document.getElementById('moistureVal').textContent=m+'%';
            document.getElementById('nitrogenVal').textContent=nl(n);
            document.getElementById('tempVal').textContent=t+'°C';
            var s=calc(m,n,t);
            document.getElementById('soilScore').textContent=s;
            document.getElementById('soilScore').style.color=col(s);
            document.getElementById('soilRec').textContent=rec(s);
          }
          document.getElementById('moisture').addEventListener('input',update);
          document.getElementById('nitrogen').addEventListener('input',update);
          document.getElementById('temp').addEventListener('input',update);
        ` }} />
      </section>

      {/* HOW IT WORKS */}
      <section id="how" style={{ padding: "4rem 6%" }}>
        <div className="section-label">How it works</div>
        <div className="section-title">Simple setup.<br />Real results.</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1.5rem" }}>
          {[
            { n: "1", title: "Register your shamba", desc: "Create a free account and enter your farm location, size in acres, and crop types.", c: "var(--terra)", bg: "rgba(196,98,45,0.1)", bc: "rgba(196,98,45,0.2)" },
            { n: "2", title: "Get paired with an agronomist", desc: "A local agronomist sets up your sensors and gets your dashboard running.", c: "var(--gold)", bg: "rgba(212,147,10,0.1)", bc: "rgba(212,147,10,0.2)" },
            { n: "3", title: "Upload crop photos", desc: "Take a photo of any leaf, root, or fruit. The AI diagnoses it in seconds.", c: "var(--green-light)", bg: "rgba(74,155,47,0.1)", bc: "rgba(74,155,47,0.2)" },
            { n: "4", title: "Get recommendations", desc: "Receive actionable advice via the app or SMS — in Swahili or English.", c: "var(--terra)", bg: "rgba(196,98,45,0.1)", bc: "rgba(196,98,45,0.2)" },
          ].map(s => (
            <div key={s.n} style={{ textAlign: "center" }}>
              <div style={{ width: "44px", height: "44px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.875rem", fontWeight: 800, margin: "0 auto 1rem", background: s.bg, color: s.c, border: `0.5px solid ${s.bc}` }}>{s.n}</div>
              <div style={{ fontSize: "0.875rem", fontWeight: 700, marginBottom: "0.5rem" }}>{s.title}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--muted)", lineHeight: 1.6 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "2.5rem 6%", borderTop: "0.5px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: "1.1rem", fontWeight: 800 }}>
          Shamba<span style={{ color: "var(--terra)" }}>Ass</span><span style={{ color: "var(--green-light)" }}>AI</span>st
        </div>
        <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>© 2026 ShambaAssist · Kisii University</span>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <a href="/auth" className="footer-link">Sign in</a>
          <a href="#" className="footer-link">Privacy</a>
          <a href="#" className="footer-link">Terms</a>
        </div>
      </footer>
    </main>
  );
}