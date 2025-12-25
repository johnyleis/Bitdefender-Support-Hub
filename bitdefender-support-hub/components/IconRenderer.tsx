
import React from 'react';
import { Shield, Download, Lock, Wifi, Monitor, UserCheck, PlayCircle } from 'lucide-react';

interface Props {
  name: string;
  className?: string;
}

const IconRenderer: React.FC<Props> = ({ name, className }) => {
  switch (name) {
    case 'Shield': return <Shield className={className} />;
    case 'Download': return <Download className={className} />;
    case 'Lock': return <Lock className={className} />;
    case 'Wifi': return <Wifi className={className} />;
    case 'Monitor': return <Monitor className={className} />;
    case 'UserCheck': return <UserCheck className={className} />;
    case 'PlayCircle': return <PlayCircle className={className} />;
    default: return <Shield className={className} />;
  }
};

export default IconRenderer;
