import { getConfig } from "./config";

const FEATURES = [
    { title: "Save", text: "Grow your savings and contributions, and see every deposit as it happens." },
    { title: "Borrow", text: "Apply for loans online, track approvals and follow your repayment schedule." },
    { title: "Stay informed", text: "Check balances, statements and fees any time, from any device." },
];

export default function Home() {
    const c = getConfig();
    const initials = c.name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

    return (
        <>
            <header className="bar">
                <div className="wrap bar-inner">
                    <a href="/" className="brand">
                        {c.logoUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={c.logoUrl} alt="" className="logo" />
                        ) : (
                            <span className="mark">{initials}</span>
                        )}
                        <span>{c.name}</span>
                    </a>
                    <a href={c.portalUrl} className="btn btn-sm">Member login</a>
                </div>
            </header>

            <main>
                <section className="hero">
                    <div className="wrap">
                        <h1>{c.name}</h1>
                        <p className="lead">{c.tagline}</p>
                        <a href={c.portalUrl} className="btn">Go to the member portal</a>
                        <p className="hint">Members sign in with their member number and password.</p>
                    </div>
                </section>

                <section className="wrap features">
                    {FEATURES.map((f) => (
                        <div key={f.title} className="card">
                            <h2>{f.title}</h2>
                            <p>{f.text}</p>
                        </div>
                    ))}
                </section>

                {(c.email || c.phone) && (
                    <section className="wrap contact">
                        <h2>Contact us</h2>
                        <p>
                            {c.phone && <a href={`tel:${c.phone.replace(/\s+/g, "")}`}>{c.phone}</a>}
                            {c.phone && c.email && <span className="dot">·</span>}
                            {c.email && <a href={`mailto:${c.email}`}>{c.email}</a>}
                        </p>
                    </section>
                )}
            </main>

            <footer className="wrap foot">
                <span>© {new Date().getFullYear()} {c.name}</span>
                <span>Powered by Wananchi Mali</span>
            </footer>
        </>
    );
}
