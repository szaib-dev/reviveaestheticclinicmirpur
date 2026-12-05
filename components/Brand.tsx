import Image from 'next/image';
import logo from '@/public/images/revive-logo.png';
export default function Brand(){return <span className="brand-lockup"><Image src={logo} alt="Revive Aesthetics" width={64} height={64}/><span className="brand-wording">Revive<span>AESTHETICS CLINIC</span></span></span>}
