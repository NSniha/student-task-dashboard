export const dateKey = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
export const parseDate = value => new Date(`${value}T00:00:00`);
export const offsetDate = n => { const d = new Date(); d.setDate(d.getDate()+n); return dateKey(d); };
export const formatDate = value => value ? parseDate(value).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}) : 'No deadline';
export const uid = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
export const colors = ['#52775b','#8767a4','#397e99','#bb793e','#b75f6e','#6577a9'];
export const seedSubjects = [{id:'os',name:'Operating Systems',color:colors[0]},{id:'ds',name:'Data Structures',color:colors[1]},{id:'db',name:'Database Systems',color:colors[2]},{id:'math',name:'Discrete Mathematics',color:colors[3]}];
export const seedTasks = [
 {id:'1',title:'Review CPU scheduling algorithms',subject:'os',due:offsetDate(0),priority:'High',status:'In progress',description:'Practice FCFS, SJF, priority and round-robin examples.'},
 {id:'2',title:'Submit binary tree assignment',subject:'ds',due:offsetDate(1),priority:'High',status:'To do',description:'Complete tree traversal and AVL exercises.'},
 {id:'3',title:'Prepare database normalization notes',subject:'db',due:offsetDate(3),priority:'Medium',status:'To do',description:'Review 1NF, 2NF and 3NF with examples.'},
 {id:'4',title:'Solve graph theory problems',subject:'math',due:offsetDate(5),priority:'Medium',status:'In progress',description:'Practice graph representations.'},
 {id:'5',title:'Read process management chapter',subject:'os',due:offsetDate(-1),priority:'Low',status:'Done',description:'Read lecture notes.'},
 {id:'6',title:'Complete SQL practice worksheet',subject:'db',due:offsetDate(-2),priority:'Low',status:'Done',description:'Practice joins and group by.'},
 {id:'7',title:'Revise stack and queue operations',subject:'ds',due:offsetDate(7),priority:'Medium',status:'To do',description:''}
];
export const statuses = ['To do','In progress','Done'];
export const priorities = ['High','Medium','Low'];
export const isOverdue = t => t.status !== 'Done' && t.due && t.due < dateKey();
