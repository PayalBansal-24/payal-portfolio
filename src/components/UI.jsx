import React from 'react';import {Link} from 'react-router-dom';import {ArrowUpRight} from 'lucide-react';export const Chip=({children})=><span className="chip"><span>✦</span> {children}</span>;export const Words=({children})=><span data-words>{children.split(' ').map((w,i)=><React.Fragment key={i}><span className="word">{w}</span>{' '}</React.Fragment>)}</span>;export function Intro({label,title,description,hero=false}){const H=hero?'h1':'h2';return <div className="intro"><div><Chip>{label}</Chip><H><Words>{title}</Words></H></div>{description&&<p data-reveal>{description}</p>}</div>};export const Arrow=()=> <ArrowUpRight size={19} strokeWidth={1.5}/>;
export function Button({to,href,children,light=false,onClick,type='button'}){
  const cls='button'+(light?' light':'');

  if(to){
    return (
      <Link className={cls} to={to} onClick={onClick}>
        {children}<Arrow/>
      </Link>
    );
  }

  if(href){
    return (
      <a className={cls} href={href}>
        {children}<Arrow/>
      </a>
    );
  }

  return (
    <button className={cls} type={type} onClick={onClick}>
      {children}<Arrow/>
    </button>
  );
}export const Available=()=> <span className="available"><i/>2+ years Experience</span>;export function Picture({src,alt,className='',eager=false}){return <img className={className} src={src} alt={alt} width="1000" height="750" loading={eager?'eager':'lazy'} decoding="async"/>};
