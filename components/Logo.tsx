import React from 'react';

const newLogoUrl = 'https://i.postimg.cc/XYwgHdN5/AMIC-O.png';

interface LogoProps {
    className?: string;
}

const Logo: React.FC<LogoProps> = ({ className }) => (
    <img 
        src={newLogoUrl} 
        alt="Amicão Logo" 
        className={className} 
    />
);

export default Logo;