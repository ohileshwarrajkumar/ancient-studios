'use client';
// Three.js / React Three Fiber: golden embers + rotating emblem ring, mouse parallax.
import {Canvas,useFrame} from '@react-three/fiber';
import {useMemo,useRef} from 'react';
import * as THREE from 'three';

function Embers({count=700}:{count?:number}){
  const ref=useRef<THREE.Points>(null!);
  const pos=useMemo(()=>{const a=new Float32Array(count*3);
    for(let i=0;i<count;i++){a[i*3]=(Math.random()-.5)*22;a[i*3+1]=(Math.random()-.5)*13;a[i*3+2]=(Math.random()-.5)*8;}
    return a;},[count]);
  useFrame((state,dt)=>{ref.current.rotation.y+=dt*0.03;
    ref.current.position.y=Math.sin(state.clock.elapsedTime*0.25)*0.35;
    ref.current.position.x=THREE.MathUtils.lerp(ref.current.position.x,state.pointer.x*0.7,0.04);});
  return (<points ref={ref}><bufferGeometry>
    <bufferAttribute attach="attributes-position" args={[pos,3]}/></bufferGeometry>
    <pointsMaterial size={0.055} color="#FFD700" transparent opacity={0.85} sizeAttenuation/></points>);
}
function EmblemRing(){
  const ref=useRef<THREE.Group>(null!);
  useFrame((state,dt)=>{ref.current.rotation.y+=dt*0.35;ref.current.rotation.x=Math.sin(state.clock.elapsedTime*0.4)*0.18;});
  const gold={color:'#D4AF37',metalness:1,roughness:0.22} as const;
  return (<group ref={ref} position={[0,0.4,-2]}>
    <mesh><torusGeometry args={[2.3,0.09,24,120]}/><meshStandardMaterial {...gold}/></mesh>
    <mesh rotation={[Math.PI/2.4,0,0]}><torusGeometry args={[2.7,0.035,16,120]}/><meshStandardMaterial {...gold} color="#FFD700"/></mesh>
    <mesh position={[0,0.1,0]}><coneGeometry args={[1.15,2.6,4]}/><meshStandardMaterial {...gold} flatShading/></mesh>
  </group>);
}
export default function GoldenScene({ring=true,className='absolute inset-0'}:{ring?:boolean;className?:string}){
  return (<div className={className} aria-hidden>
    <Canvas camera={{position:[0,0,8],fov:55}} dpr={[1,1.6]} gl={{antialias:true,alpha:true}}>
      <ambientLight intensity={0.5}/><pointLight position={[5,5,5]} intensity={60} color="#FFD700"/>
      <pointLight position={[-6,-3,3]} intensity={25} color="#760D16"/>
      <Embers/>{ring&&<EmblemRing/>}
    </Canvas></div>);
}
