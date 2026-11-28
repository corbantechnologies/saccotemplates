import "./globals.css";
import { getConfig } from "./config";

export function generateMetadata() {
    const c = getConfig();
    return { title: c.name, description: `${c.name}. ${c.tagline}` };
}

export default function RootLayout({ children }) {
    const c = getConfig();
    return (
        <html lang="en">
            <body style={{ "--brand": c.color }}>{children}</body>
        </html>
    );
}
