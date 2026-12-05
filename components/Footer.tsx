import Brand from './Brand';
import Link from './PageTransitions';
import BookingLink from './BookingLink';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { clinic } from '@/lib/config';
export default function Footer(){return <footer className="new-footer"><div className="site-wrap"><div className="new-footer-top"><Link className="brand" href="/"><Brand/></Link><p>Personal skin, hair & aesthetic care in Mirpur.</p><BookingLink className="button">Let’s talk <ArrowRight size={18}/></BookingLink></div><nav className="new-footer-links" aria-label="Footer navigation"><Link href="/treatments">Treatments</Link><Link href="/about">Our clinic</Link><Link href="/specialists">Our practitioners</Link><Link href="/journal">Journal</Link><Link href="/contact">Contact</Link><a href={clinic.instagram} target="_blank" rel="noreferrer">Instagram</a></nav><div className="new-footer-bottom"><span>© {new Date().getFullYear()} Revive Aesthetics Clinic.</span><span>New Mirpur City · AJK</span><a href="#main">Back to top <ArrowUp size={15}/></a></div></div></footer>}
