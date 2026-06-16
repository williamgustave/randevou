import { PrismaClient } from '@prisma/client';
export const prisma = new PrismaClient();
export const parseList=(v?:string|null):string[]=>{try{return v?JSON.parse(v):[]}catch{return []}};
export const stringifyList=(v:unknown)=>Array.isArray(v)?JSON.stringify(v):String(v??'[]');
