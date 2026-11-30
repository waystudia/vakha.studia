import type {PublicCatalogPayload} from './types';
export type PublicSchool = PublicCatalogPayload & {school:{id:string;name:string;city:string};classes:Array<{id:string;name:string;token:string}>};
export async function loadPublicSchool(id:string):Promise<PublicSchool>{
 const response=await fetch('/api/v1/public/schools/'+encodeURIComponent(id),{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(20000)});
 const data=await response.json();if(!response.ok)throw new Error(data.error||'Не удалось открыть школу. Повторите загрузку.');return data;
}
export async function addPublicSchoolClass(id:string,name:string,requestKey:string):Promise<{class:PublicSchool['classes'][number];existing:boolean}>{
 const response=await fetch('/api/v1/public/schools/'+encodeURIComponent(id)+'/classes',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,requestKey}),signal:AbortSignal.timeout(20000)});
 const data=await response.json();if(!response.ok)throw new Error(data.error||'Не удалось добавить класс. Повторите действие.');return data;
}
export function classSearchKey(name:string){return name.normalize('NFKC').toLocaleLowerCase('ru').replace(/[abcehkmoptxy]/g,c=>({'a':'а','b':'в','c':'с','e':'е','h':'н','k':'к','m':'м','o':'о','p':'р','t':'т','x':'х','y':'у'}[c]||c)).replace(/[\s._–—-]+/g,'');}
