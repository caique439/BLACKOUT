import React,{useMemo,useRef,useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {Canvas,useThree} from '@react-three/fiber';
import {OrbitControls,Environment,ContactShadows,Html} from '@react-three/drei';
import * as THREE from 'three';
import './tela2.css';

const API=import.meta.env.VITE_API_URL||'http://localhost:3000';

function PreviewTexture({color,text,textColor,image}){
  const texture=useMemo(()=>{
    const c=document.createElement('canvas'); c.width=1024;c.height=1200; const ctx=c.getContext('2d');
    ctx.fillStyle=color;ctx.fillRect(0,0,c.width,c.height);
    const g=ctx.createLinearGradient(0,0,1024,1200);g.addColorStop(0,'rgba(255,255,255,.16)');g.addColorStop(1,'rgba(0,0,0,.10)');ctx.fillStyle=g;ctx.fillRect(0,0,c.width,c.height);
    if(image){const img=new Image();img.onload=()=>{ctx.drawImage(img,210,300,604,604);texture.needsUpdate=true};img.src=image}
    if(text){ctx.fillStyle=textColor;ctx.font='bold 82px Arial';ctx.textAlign='center';ctx.fillText(text,512,980);}
    return new THREE.CanvasTexture(c);
  },[color,text,textColor,image]);
  return texture;
}
function Shirt({cfg}){
 const tex=PreviewTexture(cfg); const mat=new THREE.MeshStandardMaterial({map:tex,roughness:.78,metalness:0});
 return <group rotation={[0,0.05,0]}>
   <mesh material={mat} position={[0,0.05,0]} castShadow><boxGeometry args={[2.65,3.3,.55,12,12,2]}/></mesh>
   <mesh material={mat} position={[-1.62,1.15,0]} rotation={[0,0,.42]} castShadow><boxGeometry args={[1.35,1.35,.58,8,8,2]}/></mesh>
   <mesh material={mat} position={[1.62,1.15,0]} rotation={[0,0,-.42]} castShadow><boxGeometry args={[1.35,1.35,.58,8,8,2]}/></mesh>
   <mesh position={[0,1.55,.30]} rotation={[-Math.PI/2,0,0]}><torusGeometry args={[.48,.15,16,48]}/><meshStandardMaterial color="#171717" roughness="1"/></mesh>
 </group>
}
function Studio({cfg}){return <Canvas shadows camera={{position:[0,1.2,8],fov:38}}><color attach="background" args={['#101116']}/><ambientLight intensity={1.4}/><directionalLight position={[4,6,5]} intensity={3} castShadow/><Shirt cfg={cfg}/><ContactShadows position={[0,-1.75,0]} opacity={.55} scale={10}/><Environment preset="city"/><OrbitControls enablePan={false} minDistance={5} maxDistance={11}/></Canvas>}

function App(){
 const [cfg,setCfg]=useState({color:'#111111',text:'BLACKOUT',textColor:'#ffffff',image:''});
 const [title,setTitle]=useState('Minha camisa BLACKOUT'); const [description,setDescription]=useState('Criação personalizada');
 const [status,setStatus]=useState('DRAFT'); const [price,setPrice]=useState('79.90'); const [models,setModels]=useState([]); const [modelId,setModelId]=useState(''); const [msg,setMsg]=useState('');
 useEffect(()=>{fetch(API+'/api/models').then(r=>r.ok?r.json():[]).then(x=>{setModels(x);if(x[0])setModelId(String(x[0].id))}).catch(()=>{})},[]);
 const change=(k,v)=>setCfg(c=>({...c,[k]:v}));
 const upload=e=>{const f=e.target.files?.[0];if(!f)return;const r=new FileReader();r.onload=()=>change('image',r.result);r.readAsDataURL(f)};
 async function save(){setMsg('Salvando...'); const token=localStorage.getItem('blackout_token'); if(!token){setMsg('Faça login no site principal antes de salvar. O token JWT deve estar em blackout_token.');return}
   if(!modelId){setMsg('Cadastre ou selecione um modelo 3D no backend primeiro.');return}
   try{const res=await fetch(API+'/api/designs',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify({title,description,configuration:cfg,modelId:Number(modelId),price:status==='FOR_SALE'?Number(price):null,status})});const data=await res.json();setMsg(res.ok?'Camisa salva com sucesso! ID: '+data.id:(data.error||'Erro ao salvar'));}catch(e){setMsg('Não foi possível conectar ao backend. Verifique VITE_API_URL.')}}
 return <div className="app"><header><div className="brand">BLACK<span>OUT</span> <small>STUDIO 3D</small></div><div className="badge">EDITOR DE CAMISAS</div></header>
 <main><section className="panel controls"><h1>Crie sua camisa</h1><p>Personalize em 3D e publique sua criação.</p>
 <label>Nome da criação<input value={title} onChange={e=>setTitle(e.target.value)}/></label>
 <label>Descrição<textarea value={description} onChange={e=>setDescription(e.target.value)}/></label>
 <div className="grid"><label>Cor<input type="color" value={cfg.color} onChange={e=>change('color',e.target.value)}/></label><label>Cor do texto<input type="color" value={cfg.textColor} onChange={e=>change('textColor',e.target.value)}/></label></div>
 <label>Texto na camisa<input value={cfg.text} maxLength="25" onChange={e=>change('text',e.target.value)}/></label>
 <label>Adicionar estampa<input type="file" accept="image/*" onChange={upload}/></label>
 {models.length>0?<label>Modelo 3D<select value={modelId} onChange={e=>setModelId(e.target.value)}>{models.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select></label>:<div className="hint">Modo demonstração: o modelo visual abaixo é um protótipo. Cadastre modelos em <code>/api/models</code> para salvar.</div>}
 <label>Publicação<select value={status} onChange={e=>setStatus(e.target.value)}><option value="DRAFT">Salvar como rascunho</option><option value="COMMUNITY">Publicar na comunidade</option><option value="FOR_SALE">Publicar para venda</option></select></label>
 {status==='FOR_SALE'&&<label>Preço (R$)<input type="number" min="0" step="0.01" value={price} onChange={e=>setPrice(e.target.value)}/></label>}
 <button onClick={save}>SALVAR CRIAÇÃO</button>{msg&&<div className="message">{msg}</div>}</section>
 <section className="stage"><div className="stageTop"><span>VISUALIZAÇÃO 3D</span><span>Arraste para girar • Scroll para zoom</span></div><div className="canvas"><Studio cfg={cfg}/></div><div className="summary"><div><b>{title}</b><small>{status==='COMMUNITY'?'Comunidade':status==='FOR_SALE'?'À venda':'Rascunho'}</small></div><div className="swatch" style={{background:cfg.color}}></div></div></section></main><footer>BLACKOUT • CRIE • PERSONALIZE • PUBLIQUE</footer></div>}
createRoot(document.getElementById('root')).render(<App/>);
