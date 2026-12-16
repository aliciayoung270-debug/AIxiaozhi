// The home composer and workbench use the same local projects, including older drafts.
window.xiaozhiProjects = (() => {
  const key='xz-workbench-projects-v2';
  const kinds = {
    overview:{name:'运营工作台',heading:'投放概览',intro:'按店铺查看投放指标、花费趋势和重点 ASIN。',prompt:'按店铺汇总广告表现，帮我找到值得关注的 ASIN。'},
    weekly:{name:'周报',heading:'本周投放回顾',intro:'查看本周投放表现，按店铺对比上周花费。',prompt:'帮我生成微诚周报，按店铺对比本周和上周的广告花费。'},
    products:{name:'商品诊断',heading:'商品表现',intro:'查看 ASIN 诊断，核对预算建议并跟踪执行回执。',prompt:'按关注级别查看 ASIN，诊断哪些广告活动值得追加预算。'}
  };
  const operationsCase = {
    projectId: 'weicheng',
    sessionId: 'operations-build',
    title: '搭建运营工作台',
    icon: 'chart',
    desc: '从广告趋势定位异常商品，查看父 ASIN 诊断建议',
    prompt: '帮运营团队搭建一个亚马逊广告运营工作台。默认看近 30 天，支持按站点、店铺、负责人和 ASIN 筛选。展示广告花费、广告销售额、ACOS、CVR、点击量和广告订单量，并对比每天的花费、销售额和 ACOS。按关注级别展示诊断分布，点击级别筛选父 ASIN 明细，点进商品查看诊断和调整建议。',
    reply: '已搭好运营工作台。顶部可以按店铺和负责人筛选，点击指标卡可以切换趋势线。想找需要优先处理的商品，先在「诊断分布」选择 P0，再点开下方的父 ASIN 查看诊断和建议。'
  };

  function buildCaseSession(){
    return {
      id: operationsCase.sessionId,
      title: operationsCase.title,
      turns: [
        ['user','帮运营团队搭建一个亚马逊广告运营工作台。每天打开先看近 30 天的投放表现，可以按站点、店铺和负责人筛选，也能直接搜 ASIN。'],
        ['ai','已加好筛选区和数据总览。默认展示近 30 天，切换店铺或负责人后，指标和商品明细会一起更新。'],
        ['user','总览放广告花费、广告销售额、ACOS、CVR、点击量和广告订单量。我想对着每天的花费、销售额和 ACOS 看变化。'],
        ['ai','已放入这六个指标，并默认显示花费、销售额和 ACOS 三条趋势线。点击指标卡就能换成你想比较的指标。'],
        ['user','再加一个诊断分布，按关注级别筛选父 ASIN 明细。点开商品后，我要能看到原因、建议动作和调整前后的值。'],
        ['ai','已把诊断分布放在趋势图和父 ASIN 明细之间。选中 P0 后，明细只显示标记为紧急的商品。点开一行就能查看诊断和调整建议。']
      ]
    };
  }

  function load(k,base){try{return JSON.parse(localStorage.getItem(k))??base}catch{return base}}
  function demoTurns(kind){return [['user',kinds[kind].prompt],['ai','已生成「'+kinds[kind].name+'」项目草稿。'+kinds[kind].intro]]}
  function standaloneProjects(){
    const old=load('xz-workbench-projects-v1',[]);
    const result=[];
    for (const project of old){
      const {pages=[],live:release,...draft}=project;
      const main=pages[0]||{type:'overview'};
      const {pages:publishedPages=[],...snapshot}=release||{};
      const normalize=name=>project.id==='weicheng'&&['广告优化工作台','广告项目工作台','工作台'].includes(name)?kinds.overview.name:name;
      const standalone={...draft,name:normalize(draft.name),kind:main.type,live:release?{...snapshot,name:normalize(snapshot.name),kind:publishedPages[0]?.type||main.type}:null};
      if(project.id==='weicheng') standalone.turns=standalone.turns.map(([role,msg])=>[role,msg.startsWith('已生成工作台、周报和商品诊断三个页面')?demoTurns('overview')[1][1]:msg]);
      result.push(standalone);
      const extraIds=new Set([...pages.slice(1),...publishedPages.slice(1)].map(sheet=>sheet.id));
      for(const id of extraIds){
        const saved=publishedPages.find(sheet=>sheet.id===id);
        const sheet=pages.find(sheet=>sheet.id===id)||saved;
        result.push({...draft,id:project.id+'-'+id,name:sheet.name,kind:sheet.type,turns:demoTurns(sheet.type),action:sheet.type!=='weekly'&&draft.action,live:saved?{...snapshot,name:saved.name,kind:saved.type,action:saved.type!=='weekly'&&snapshot.action}:null});
      }
    }
    for(const [kind,spec] of Object.entries(kinds)){
      const id=kind==='overview'?'weicheng':'weicheng-'+kind;
      if(result.some(item=>item.id===id))continue;
      const config={name:spec.name,kind,level:true,action:kind!=='weekly'};
      const history=id===operationsCase.projectId ? {sessions:[buildCaseSession()]} : {turns:demoTurns(kind)};
      result.push({
        ...config,id,...history,ready:true,write:true,
        createdAt:'2026-12-01T01:30:00Z',updatedAt:'2026-12-07T02:00:00Z',
        live:{...config,v:1,members:['微诚运营组']}
      });
    }
    return result;
  }

  function readProjects(){
    const projects=load(key,null)??standaloneProjects();
    // Upgrade the original built-in project in place. Keep custom names, order, releases and drafts.
    const operationsProject=projects.find(item=>item.id===operationsCase.projectId);
    let changed=false;
    if(operationsProject && !operationsProject.operationsLayout){
      const originalNames=['工作台','广告优化工作台','广告项目工作台','亚马逊广告工作台'];
      for(const config of [operationsProject,operationsProject.live]){
        if(config && originalNames.includes(config.name)) config.name=kinds.overview.name;
      }
      const oldReply=demoTurns('overview')[1][1].replace('「运营工作台」','「工作台」');
      for(const turn of operationsProject.turns||[]){
        if(turn[0]==='ai' && turn[1]===oldReply) turn[1]=demoTurns('overview')[1][1];
      }
      operationsProject.operationsLayout=true;
      changed=true;
    }
    if(operationsProject?.kind==='overview' && !operationsProject.sessions?.some(session=>session.id===operationsCase.sessionId)){
      const sessions=operationsProject.sessions || [];
      if(operationsProject.turns?.length){
        sessions.push({id:'first',turns:operationsProject.turns});
        delete operationsProject.turns;
      }
      sessions.unshift(buildCaseSession());
      operationsProject.sessions=sessions;
      changed=true;
    }
    if(changed){
      try{if(localStorage.getItem(key)!==null)localStorage.setItem(key,JSON.stringify(projects))}catch{}
    }
    return projects;
  }

  function sessionsFor(project){
    if(!project.sessions?.length){
      project.sessions=[{id:'first',turns:project.turns||[]}];
      delete project.turns;
    }
    return project.sessions;
  }
  function sessionName(session){
    if(session.title)return session.title;
    const firstMessage=session.turns.find(([role])=>role==='user')?.[1];
    return firstMessage?.split('\n')[0]||'新会话';
  }

  function saveProjects(projects){
    localStorage.setItem(key, JSON.stringify(projects));
    window.dispatchEvent(new Event('workbench-projects-changed'));
  }

  return {key,kinds,load,readProjects,saveProjects,sessionsFor,sessionName,operationsCase};
})();
