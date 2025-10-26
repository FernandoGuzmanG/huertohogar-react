import React from 'react';

interface NotificationProps {
    message: string;
    visible: boolean;
}

const notificationStyle: React.CSSProperties = {
    position: 'fixed',
    top: '70px',
    right: '20px',
    zIndex: 1050,
    backgroundColor: '#fff',
    color: '#333',
    padding: '15px 25px',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    transition: 'opacity 0.3s ease-in-out, transform 0.3s ease-in-out',
    opacity: 0,
    transform: 'translateY(-20px)',
};

const visibleStyle: React.CSSProperties = {
    opacity: 1,
    transform: 'translateY(0)',
};

const Notification: React.FC<NotificationProps> = ({ message, visible }) => {
    if (!message) return null;

    const currentStyle: React.CSSProperties = visible
        ? { ...notificationStyle, ...visibleStyle }
        : notificationStyle;

    return (
        <div
            style={currentStyle}
            className="cart-notification"
        >
            {message}
        </div>
    );
}

export default Notification;
