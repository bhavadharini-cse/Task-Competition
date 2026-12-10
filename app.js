const list=document.getElementById('list');
const message=document.getElementById('message');
const input=document.getElementById('text');
let tasks=[];
let done=[];

// ---- Supplied save/load helper (unchanged) ----
try{const saved=JSON.parse(localStorage.getItem('practice-tasks')||'[]');if(Array.isArray(saved))tasks=saved.filter(x=>typeof x==='string');}catch{}
function save(){localStorage.setItem('practice-tasks',JSON.stringify(tasks));}

// ---- Extra: remember which tasks are completed (stretch) ----
try{const d=JSON.parse(localStorage.getItem('practice-done')||'[]');if(Array.isArray(d))done=d.filter(x=>typeof x==='string'&&tasks.includes(x));}catch{}
function saveDone(){localStorage.setItem('practice-done',JSON.stringify(done));}

// Save everything; show a friendly message if the browser blocks storage
function saveAll(){
  try{save();saveDone();return true;}
  catch{message.textContent='Could not save. Your browser may be blocking storage.';return false;}
}

// ---- Extra UI: counter + Clear all (created here so index.html stays untouched) ----
const counter=document.createElement('p');
counter.id='counter';
const clearBtn=document.createElement('button');
clearBtn.id='clearAll';
clearBtn.type='button';
clearBtn.textContent='Clear all';
list.after(counter);
counter.after(clearBtn);

function render(){
  list.replaceChildren();
  tasks.forEach((text,index)=>{
    const row=document.createElement('li');
    const isDone=done.includes(text);
    if(isDone)row.className='done';

    const box=document.createElement('input');
    box.type='checkbox';
    box.checked=isDone;
    box.setAttribute('aria-label','Mark done: '+text);
    box.onchange=()=>{
      done=box.checked?[...done,text]:done.filter(t=>t!==text);
      if(saveAll())message.textContent=box.checked?'Marked as done.':'Marked as not done.';
      render();
    };

    const label=document.createElement('span');
    label.textContent=text;

    const button=document.createElement('button');
    button.textContent='Delete';
    button.setAttribute('aria-label','Delete task: '+text);
    button.onclick=()=>{
      tasks.splice(index,1);
      done=done.filter(t=>t!==text);
      if(saveAll())message.textContent='Task deleted.';
      render();
    };

    row.append(box,label,button);
    list.append(row);
  });

  const left=tasks.length-done.length;
  counter.textContent=tasks.length?left+' of '+tasks.length+' tasks left':'No tasks yet. Add your first one above.';
  clearBtn.hidden=tasks.length===0;
}

clearBtn.onclick=()=>{
  if(!confirm('Delete all tasks?'))return;
  tasks=[];done=[];
  if(saveAll())message.textContent='All tasks cleared.';
  render();
};

document.getElementById('form').onsubmit=e=>{
  e.preventDefault();
  const text=input.value.trim();
  if(!text){
    message.textContent='Please type a task before adding.';
    input.focus();
    return;
  }
  if(tasks.some(t=>t.toLowerCase()===text.toLowerCase())){
    message.textContent='That task is already in your list.';
    input.focus();
    return;
  }
  tasks.push(text);
  if(saveAll())message.textContent='Task added.';
  render();
  input.value='';
  input.focus();
};

render();