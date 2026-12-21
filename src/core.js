// Pure business rules, intentionally independent of browser storage.
export const DEMO = {
  teachers: [
    {id:'T1',name:'Teacher A',weekly:15,busy:[1,3],daily:0},
    {id:'T2',name:'Teacher B',weekly:18,busy:[2,4],daily:0},
    {id:'T3',name:'Teacher C',weekly:20,busy:[1,5],daily:0},
    {id:'T4',name:'Teacher D',weekly:12,busy:[3],daily:1}
  ],
  students: [{id:'S1',name:'Student A'},{id:'S2',name:'Student B'},{id:'S3',name:'Student C'},{id:'S4',name:'Student D'}],
  attendance:{}, substitutions:[], circulars:[], reports:[]
};
export function freshDemo(){return structuredClone(DEMO)}
export function recommend(teachers, absentId, period, assignments=[],date=''){
  if (!Number.isInteger(period)||period<1||period>7) throw new Error('Invalid period');
  return teachers.filter(t=>t.id!==absentId&&!t.busy.includes(period))
    .map(t=>{const a=assignments.filter(x=>x.teacherId===t.id);
      return {...t,weeklyLoad:t.weekly+a.length,dailyLoad:t.daily+a.filter(x=>x.date===date).length,
        conflict:a.some(x=>x.date===date&&x.period===period)};})
    .filter(t=>t.weeklyLoad<20&&t.dailyLoad<2&&!t.conflict)
    .sort((a,b)=>a.dailyLoad-b.dailyLoad||a.weeklyLoad-b.weeklyLoad||a.id.localeCompare(b.id));
}
export function assign(state, {absentId,period,date,teacherId}){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!state.teachers.some(t=>t.id===absentId)) throw new Error('Invalid request');
  if(state.substitutions.some(x=>x.date===date&&x.period===period&&x.absentId===absentId)) throw new Error('Duplicate substitution');
  if(!recommend(state.teachers,absentId,period,state.substitutions,date).some(t=>t.id===teacherId)) throw new Error('Teacher unavailable');
  return {...state,substitutions:[...state.substitutions,{absentId,period,date,teacherId}]};
}
export function recordAttendance(state,date,studentId,status){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!state.students.some(s=>s.id===studentId)||!['present','absent','late','unmarked'].includes(status)) throw new Error('Invalid attendance');
  return {...state,attendance:{...state.attendance,[date]:{...state.attendance[date],[studentId]:status}}};
}
export function attendanceSummary(state,date){
  const counts={present:0,absent:0,late:0,unmarked:0};
  for(const s of state.students) counts[state.attendance[date]?.[s.id]??'unmarked']++;
  return counts;
}
export function addCircular(state,{id,title,body}){
  if(!id||!title.trim()||!body.trim()||state.circulars.some(c=>c.id===id)) throw new Error('Invalid circular');
  return {...state,circulars:[...state.circulars,{id,title:title.trim(),body:body.trim(),closed:false,acks:[]}]};
}
export function acknowledge(state,circularId,teacherId){
  const c=state.circulars.find(x=>x.id===circularId);
  if(!c||c.closed||!state.teachers.some(t=>t.id===teacherId)) throw new Error('Acknowledgment unavailable');
  return {...state,circulars:state.circulars.map(x=>x.id===circularId?{...x,acks:[...new Set([...x.acks,teacherId])]}:x)};
}
export function closeCircular(state,id){
  if(!state.circulars.some(c=>c.id===id)) throw new Error('Unknown circular');
  return {...state,circulars:state.circulars.map(c=>c.id===id?{...c,closed:true}:c)};
}
export function addReport(state,{id,title,category,details}){
  if(!id||!title.trim()||!details.trim()||!['activity','partnership','achievement'].includes(category)||state.reports.some(r=>r.id===id)) throw new Error('Invalid report');
  return {...state,reports:[...state.reports,{id,title:title.trim(),category,details:details.trim(),status:'draft'}]};
}
export function approveReport(state,id){
  if(!state.reports.some(r=>r.id===id)) throw new Error('Unknown report');
  return {...state,reports:state.reports.map(r=>r.id===id?{...r,status:'approved'}:r)};
}
export function csv(rows){
  return rows.map(row=>row.map(v=>{
    let s=String(v??'');
    if(/^[\s]*[=+@-]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;
    return '"'+s.replaceAll('"','""')+'"';
  }).join(',')).join('\r\n');
}
