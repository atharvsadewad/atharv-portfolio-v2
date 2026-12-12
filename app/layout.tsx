import type {Metadata} from 'next';
import './style.css';
import {Chrome} from '../components/Chrome';
export const metadata:Metadata={title:{default:'Atharv Sadewad — Engineering the Digital Frontier',template:'%s | Atharv Sadewad'},description:'Cybersecurity, digital forensics and full-stack engineering portfolio.',openGraph:{type:'website',title:'Atharv Sadewad',description:'Engineering the digital frontier.'}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><Chrome/>{children}<footer><span>ATHARV. / BUILT WITH INTENT</span><a href="mailto:atharvsadewad@gmail.com">Establish contact ↗</a></footer></body></html>}
