
'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NavItem = ({ href, label, active }) => {
    return (
        <Link
            href={href}
            style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px 16px',
                margin: '4px 0',
                borderRadius: '12px',
                color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                background: active ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                transition: 'all 0.2s ease',
                fontWeight: active ? 600 : 400,
            }}
        >
            {label}
        </Link>
    );
};

const Sidebar = () => {
    const pathname = usePathname();

    return (
        <aside className="glass-panel" style={{
            width: 'var(--nav-width)',
            height: '96vh',
            position: 'fixed',
            left: '2vh',
            top: '2vh',
            zIndex: 100,
            borderRadius: '24px',
            display: 'flex',
            flexDirection: 'column',
            padding: '24px',
        }}>
            <div style={{ marginBottom: '40px', paddingLeft: '8px' }}>
                <h1 className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    Portfolio.
                </h1>
            </div>

            <nav style={{ flex: 1 }}>
                <NavItem href="/" label="Overview" active={pathname === '/'} />
                <NavItem href="/analytics" label="Analytics" active={pathname === '/analytics'} />
                <NavItem href="/projects" label="Projects" active={pathname === '/projects'} />
                <NavItem href="/settings" label="Settings" active={pathname === '/settings'} />
            </nav>

            <div style={{ padding: '16px', borderTop: '1px solid var(--glass-border)' }}>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    © 2026 Antigravity
                </p>
            </div>
        </aside>
    );
};

export default Sidebar;
