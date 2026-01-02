
import React from 'react';

const WidgetCard = ({ children, className = '', title }) => {
    return (
        <div className={`glass-panel ${className}`} style={{
            borderRadius: 'var(--card-radius)',
            padding: '24px',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        }}>
            {title && (
                <h3 style={{
                    marginBottom: '16px',
                    fontSize: '1.1rem',
                    color: 'var(--text-secondary)',
                    fontWeight: 500
                }}>
                    {title}
                </h3>
            )}
            {children}
        </div>
    );
};

export default WidgetCard;
