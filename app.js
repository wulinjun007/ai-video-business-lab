const branches={normal:'需求确认 → 生成候选 → 人工核对事实和权属 → 制作分镜 → 客户或本人验收 → 保存版本、耗时和反馈。',timeout:'保存已完成的输入、阶段产物与任务编号 → 标记超时 → 人工确认是否重试或切换模型 → 从未完成步骤继续。真实系统需通过断网与重复执行测试。',reject:'记录退回原因和负责人 → 保留已通过素材与原版本 → 只重做受影响步骤 → 再次审核。真实系统需验证版本和恢复机制。'};
const box=document.querySelector('#branch-content');function choose(name){box.textContent=branches[name];document.querySelectorAll('[data-branch]').forEach(b=>{const on=b.dataset.branch===name;b.classList.toggle('active',on);b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;if(on)box.setAttribute('aria-labelledby',b.id)})}document.querySelectorAll('[data-branch]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.branch)));choose('normal');
const calc=document.querySelector('#calc');function calculate(){let f=new FormData(calc),a=Number(f.get('income')),c=Number(f.get('cost')),h=Number(f.get('hours'));document.querySelector('#result').textContent=h>0?`扣除已填外部费用后：¥${(a-c).toFixed(2)}；每小时 ¥${((a-c)/h).toFixed(2)}（未扣未输入的税费等）`:'请输入实收、费用和大于零的总工时'}calc.addEventListener('input',calculate);calculate();
const list=document.querySelector('#repo-list');(window.TOP20||[]).forEach((r,i)=>{let div=document.createElement('div');div.className='repo';let n=document.createElement('span');n.className='repo-index';n.textContent=String(i+1).padStart(2,'0');let main=document.createElement('div');let h=document.createElement('h3');let a=document.createElement('a');a.href=r.url;a.textContent=r.name;h.append(a);let p=document.createElement('p');p.textContent=r.desc||'未提供描述，适用性待核验。';main.append(h,p);let star=document.createElement('span');star.className='stars';star.textContent='★ '+Number(r.stars).toLocaleString();div.append(n,main,star);list.append(div)});
// Support arrow-key navigation for the workflow tabs as well as ordinary Tab and Enter.
const workflowTabs=[...document.querySelectorAll('[data-branch]')];
workflowTabs.forEach((tab,index)=>tab.addEventListener('keydown',event=>{
  let next=null;
  if(event.key==='ArrowRight') next=(index+1)%workflowTabs.length;
  if(event.key==='ArrowLeft') next=(index-1+workflowTabs.length)%workflowTabs.length;
  if(event.key==='Home') next=0;
  if(event.key==='End') next=workflowTabs.length-1;
  if(next!==null){event.preventDefault();workflowTabs[next].focus();choose(workflowTabs[next].dataset.branch)}
}));
