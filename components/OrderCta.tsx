"use client";
import { useRouter } from "next/navigation";
export function OrderCta({ productId="volt-fast", quantity=1, children="Order Now", className="" }: { productId?:string; quantity?:number; children?:React.ReactNode; className?:string }) { const router=useRouter(); return <button className={className} onClick={() => router.push(`/checkout?product=${productId}&quantity=${quantity}`)}>{children}</button>; }
