'use strict';
const VERSION='26';
const versionLabel='<small class="version">v'+VERSION+'</small>';
const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
const icon=k=>'<svg aria-hidden="true"><use href="#'+k+'"/></svg>';
const pic=(type,i,alt='',cls='')=>'<img draggable="false" class="'+cls+'" src="art/'+type+i+'.webp" alt="'+alt+'">';
const names=['橙汁','草莓蛋糕','咖啡','可颂','煎蛋','煎蛋可颂','薯条','草莓芭菲','小笼包','抹茶拿铁','松饼','拉面'];
const catNames=['糯米','大橘','芝麻','芋圆','花卷','雪球','橘宝','紫苏','可可','墨墨','斑斑','银铃','金宝','玳玳','汤圆','麦芽','探探','栗子'];
const PLATE=-1;
const plate='<span class="plateIcon" aria-label="空盘子"></span>';
const food=(i,cls)=>i===PLATE?plate:pic('f',i,names[i],cls);
const levels=[
 {name:'云端初体验',dest:'上海 → 东京',duration:110,patience:58,goal:5,stations:[0,1,3],waves:[[[0],[1],[3]],[[1,0],[3,0],[1,3]]]},
 {name:'午后咖啡香',dest:'东京 → 大阪',duration:120,patience:43,goal:7,stations:[0,1,2,3],waves:[[[2,3],[1,0],[2]],[[1,2],[3,0],[1,3]],[[0,1],[3,2],[2,0]]]},
 {name:'忙碌的早班机',dest:'大阪 → 札幌',duration:150,patience:40,goal:10,stations:[0,1,2,3,4,5],waves:[[[5,0],[2],[1,3],[0,1]],[[2,5],[3,0],[1,2],[5]],[[5,2],[1,3],[0,5],[2,1]]]}
,
 {name:'金黄薯条',dest:'札幌 → 首尔',duration:141,patience:39,goal:10,stations:[0,1,6,3,4,5],waves:[
 [[6,0],[1,5],[3,0],[6,1]],[[1,6],[0,5],[3,6],[5,1]],[[5,6],[0,1],[5,0],[3,6]]]},
 {name:'草莓下午茶',dest:'首尔 → 台北',duration:138,patience:37,goal:11,stations:[0,1,2,3,6,7],waves:[
 [[1,7],[6,2],[0,3],[7,6]],[[6,3],[7,0],[1,2,6],[3,7]],[[2,7],[0,6,1],[3,2],[6,7]]]},
 {name:'满座返航',dest:'台北 → 上海',duration:166,patience:36,goal:14,stations:[7,6,2,3,4,5],waves:[
 [[2,5],[7,3],[6,2],[7,5]],[[6,7],[5,2],[3,7],[6,5]],[[2,3],[7,5,6],[6,2],[5,7]],[[5,7],[3,6,2],[2,5],[7,6]]]},
 {name:'江南早点',dest:'上海 → 杭州',duration:139,patience:38,goal:10,stations:[0,8,2,3,4,5],
  tip:'先开蒸笼和烤箱。小笼包蒸好后，点蒸笼装车。',
  waves:[
   [[8,0],[3,2],[8,2],[5,0]],
   [[2,5],[8,3],[0,8],[2,3]],
   [[8,2],[5,0],[8,0,3],[5,2]]]},
 {name:'抹茶时光',dest:'杭州 → 福冈',duration:136,patience:37,goal:10,stations:[9,8,1,3,6,7],
  tip:'抹茶拿铁可以提前做，第一批有三杯，取完两杯再做一批。',
  waves:[
   [[9,8],[1,9],[3,6],[7,9]],
   [[6,9],[3,8],[7,1,9],[8,6]],
   [[9,3,1],[7,8],[6,9],[7,3]]]},
 {name:'一碗热汤',dest:'福冈 → 名古屋',duration:166,patience:38,goal:14,stations:[9,8,0,11,6,7],
  tip:'拉面和小笼包可以同时做。先拿倒计时快结束的热食。',
  waves:[
   [[11,9],[8,0],[7,9],[11,6]],
   [[6,0],[11,7],[8,9],[11,0,6]],
   [[8,11],[9,6],[7,8],[0,11]],
   [[11,9,7],[6,0],[8,9],[11,8]]]},
 {name:'蜂蜜松饼',dest:'名古屋 → 香港',duration:136,patience:37,goal:11,stations:[9,1,2,10,3,7],
  tip:'先做松饼，等烤好的时候可以顺手拿蛋糕。',
  waves:[
   [[10,9],[3,2],[10,7],[1,9]],
   [[7,10],[9,1,3],[10,2],[7,3]],
   [[2,10],[7,1],[3,2,10],[9,10]]]},
 {name:'海港早班',dest:'香港 → 新加坡',duration:169,patience:37,goal:14,stations:[9,8,2,3,4,5],
  tip:'有的乘客只要可颂。合成前看一眼订单，记得留一份。',
  waves:[
   [[8,9],[2,5],[8,2],[3,9]],
   [[5,9],[3,2],[8,9],[5,2]],
   [[2,8,3],[9,5],[8,2],[9,3]],
   [[5,2],[8,9],[5,9],[8,3,2]]]},
 {name:'热带午茶',dest:'新加坡 → 曼谷',duration:134,patience:36,goal:10,stations:[0,9,7,10,6,1],
  tip:'先备冷饮和芭菲，临出发前再收松饼和薯条。',
  waves:[
   [[0,10],[9,7],[6,1,0],[7,10]],
   [[9,6],[10,7],[1,9,0],[6,7]],
   [[7,0,1],[9,10],[7,6],[10,0,6]]]},
 {name:'深夜面馆',dest:'曼谷 → 成都',duration:140,patience:38,goal:11,stations:[0,9,2,11,8,6],
  tip:'第一批有三碗拉面。先送第一趟，面锅可以接着煮。',
  waves:[
   [[11,0],[8,2],[11,9],[11,6]],
   [[8,6],[11,2],[8,9,0],[11,6]],
   [[11,9],[8,11],[2,6,8],[11,0]]]},
 {name:'云端小馆',dest:'成都 → 西安',duration:166,patience:37,goal:14,stations:[0,8,2,11,10,7],
  tip:'蒸笼、面锅和松饼机都要及时取餐，分两趟送也来得及。',
  waves:[
   [[8,0],[11,2],[10,7],[8,11]],
   [[2,10],[8,7],[11,0,8],[10,2]],
   [[11,7],[8,0],[10,2],[7,8,10]],
   [[11,8],[0,10,2],[7,11],[8,2]]]},
 {name:'日出早餐',dest:'西安 → 北京',duration:170,patience:37,goal:14,stations:[10,9,2,3,4,5],
  tip:'可颂和煎蛋同时开工，合成后餐车又能腾出一格。',
  waves:[
   [[5,9],[10,2],[3,9],[5,2]],
   [[2,3],[5,10],[9,3],[10,2,9]],
   [[10,9],[5,2],[10,3],[5,9]],
   [[5,9],[2,3,10],[5,2],[9,10]]]},
 {name:'团圆返航',dest:'北京 → 上海',duration:170,patience:37,goal:14,stations:[9,8,7,11,10,6],
  tip:'这趟返航有四批乘客。先送热食，第二趟再带上甜品。',
  waves:[
   [[8,9],[7,10],[11,6],[9,8]],
   [[11,9],[8,6,7],[10,9],[11,10]],
   [[6,8],[9,10],[11,7,8],[6,11]],
   [[8,11,9],[10,7],[6,9],[11,8,7]]]},
 {name:'海风早午餐',dest:'上海 → 冲绳',duration:172,patience:37,goal:14,stations:[0,9,10,3,6,7],
  tip:'第一批要两份松饼。先开松饼机，再做饮料。',
  waves:[
   [[10,0],[3,9],[6,7],[10,9,7]],
   [[9,6],[10,3,7],[0,9],[6,10]],
   [[0,10,3],[7,9],[6,0],[3,10]],
   [[6,7],[10,0,9],[7,3],[6,10,0]]]},
 {name:'双份冰点',dest:'冲绳 → 马尼拉',duration:172,patience:37,goal:14,stations:[0,1,7,10,6,8],
  tip:'两只猫都点了芭菲，同一批可以连取两杯。',
  waves:[
   [[7,0],[8,7],[10,6,1],[0,8]],
   [[6,10],[1,7,0],[8,10],[6,7]],
   [[0,8],[7,6,10],[0,1],[8,7]],
   [[8,10,7],[0,6],[10,1],[7,8,0]]]},
 {name:'椰林早餐',dest:'马尼拉 → 亚庇',duration:176,patience:38,goal:14,stations:[0,7,2,3,4,5],
  tip:'有猫咪单点煎蛋。合成可颂时，给它留一个。',
  waves:[
   [[5,0],[4,2],[3,7],[7,2,0]],
   [[3,7],[0,5],[2,4],[3,0,2]],
   [[7,2],[3,5],[0,7],[5,2,4]],
   [[2,7,0],[5,3],[4,0],[5,2,7]]]},
 {name:'海岛夜市',dest:'亚庇 → 巴厘岛',duration:172,patience:37,goal:14,stations:[0,9,7,11,6,8],
  tip:'面锅、蒸笼、炸锅一起开，第一趟先送热食。',
  waves:[
   [[11,6],[8,9],[0,7],[11,9,0]],
   [[8,7],[11,0,9],[6,8],[7,6]],
   [[0,11,7],[9,6],[11,8],[9,0]],
   [[6,8,11],[7,9],[8,0],[11,6,7]]]},
 {name:'跨海长航',dest:'巴厘岛 → 悉尼',duration:215,patience:37,goal:18,stations:[2,1,7,10,11,6],
  tip:'这趟有五批订单。先送薯条和拉面，再拿蛋糕。',
  waves:[
   [[6,11],[2,1],[10,7],[6,2,1]],
   [[2,10],[7,11],[1,6],[10,7,2]],
   [[1,7,11],[10,6],[2,11],[7,1]],
   [[11,2],[6,10,7],[1,2],[11,6]],
   [[10,1,7],[11,6],[2,7],[6,10,2]]]},
 {name:'咖啡街角',dest:'悉尼 → 墨尔本',duration:176,patience:38,goal:14,stations:[2,1,7,3,4,5],
  tip:'三杯咖啡，先连取两杯，不够再开机。',
  waves:[
   [[2,3],[2,5],[1,7],[2,4,1]],
   [[7,2],[3,5],[2,1],[5,7,4]],
   [[1,2],[5,7,3],[4,2],[3,7]],
   [[5,2],[4,7],[3,2,1],[5,7]]]},
 {name:'落日野餐',dest:'墨尔本 → 珀斯',duration:172,patience:37,goal:14,stations:[0,1,7,10,6,3],
  tip:'可颂和松饼各要两份，先开两台机器再拿蛋糕。',
  waves:[
   [[3,0],[10,7],[6,1],[3,10,0]],
   [[1,6],[3,0,10],[7,1],[6,0]],
   [[10,7,6],[3,1],[0,7],[3,6]],
   [[7,10,0],[1,3],[6,7],[10,6,1]]]},
 {name:'雨林茶室',dest:'珀斯 → 新加坡',duration:215,patience:37,goal:18,stations:[0,9,8,10,1,7],
  tip:'三杯抹茶配三种点心。先做抹茶，再蒸小笼包。',
  waves:[
   [[9,8],[9,10],[0,1],[9,7,1]],
   [[7,10,0],[8,9],[1,7],[8,10]],
   [[0,8],[7,10,1],[9,0],[8,10,9]],
   [[1,9],[8,0,7],[10,9],[7,1]],
   [[10,8,9],[0,7],[8,1],[10,7,0]]]},
 {name:'港口夜宵',dest:'新加坡 → 科伦坡',duration:168,patience:36,goal:14,stations:[0,9,2,11,6,8],
  tip:'第一批有三笼小笼包，连取两笼后再看余量。',
  waves:[
   [[8,0],[11,6],[8,9],[8,2,6]],
   [[2,6],[11,0,8],[6,9],[11,2]],
   [[8,11,9],[2,0],[8,6],[0,11,6]],
   [[6,2],[8,9,11],[6,0],[11,9,8]]]},
 {name:'金色天际',dest:'科伦坡 → 迪拜',duration:210,patience:36,goal:18,stations:[9,2,7,10,6,8],
  tip:'这趟有五批乘客。趁松饼还在烤，先备好两杯饮料。',
  waves:[
   [[10,9],[2,7],[8,6],[10,7,2]],
   [[6,10,8],[7,2],[9,6],[8,7]],
   [[2,8],[6,7,9],[10,2],[8,10,9]],
   [[10,7],[6,2],[8,9,7],[6,10]],
   [[9,8,10],[7,6],[8,2],[7,10,6]]]},
 {name:'爱琴海晨光',dest:'迪拜 → 雅典',duration:172,patience:37,goal:14,stations:[0,2,1,3,4,5],
  tip:'第一批要三份煎蛋，其中两份要夹进可颂。',
  waves:[
   [[4,2],[5,0],[2,1],[5,1,0]],
   [[2,3],[0,4],[5,2,1],[3,0]],
   [[1,5],[4,2,0],[2,3],[5,1]],
   [[2,0],[5,3,1],[4,1],[5,2,0]]]},
 {name:'广场午后',dest:'雅典 → 罗马',duration:168,patience:36,goal:14,stations:[2,1,7,10,3,6],
  tip:'先做芭菲，装车后再补一杯，两份甜点可以分开送。',
  waves:[
   [[7,2],[6,3],[10,7],[1,10,2]],
   [[3,7],[1,10,6],[7,2],[3,10]],
   [[10,2],[6,1,3],[2,7],[1,7,10]],
   [[3,10,7],[1,6],[3,2],[10,7,6]]]},
 {name:'音乐厅茶歇',dest:'罗马 → 维也纳',duration:210,patience:36,goal:18,stations:[9,2,1,10,7,3],
  tip:'第一批有三份蛋糕，留到出发前再装车。',
  waves:[
   [[2,1],[9,10],[7,1,3],[1,10,2]],
   [[10,3,7],[9,2],[1,7],[3,2]],
   [[1,9],[7,3],[10,2,1],[7,9,10]],
   [[10,7],[3,1,2],[9,10],[2,1]],
   [[2,3,1],[10,9],[3,7],[10,7,1]]]},
 {name:'清晨面包房',dest:'维也纳 → 巴黎',duration:172,patience:37,goal:14,stations:[9,2,7,3,4,5],
  tip:'第一批需要三只可颂，其中两只要在砧板上合成。',
  waves:[
   [[5,2],[3,9],[4,7],[5,7,9]],
   [[2,3],[5,9],[7,2],[4,3,9]],
   [[7,4],[2,3,5],[9,2],[5,3]],
   [[9,5],[4,2,7],[3,9],[2,7]]]},
 {name:'泰晤士晚宴',dest:'巴黎 → 伦敦',duration:210,patience:36,goal:18,stations:[2,0,9,11,10,6],
  tip:'面锅和松饼机先开，第一趟可以先送前两位。',
  waves:[
   [[11,2],[10,9],[0,6],[11,10,0]],
   [[6,9],[0,2,10],[11,6],[2,9]],
   [[0,11,6],[10,2],[9,0],[11,6,9]],
   [[10,6],[11,9,0],[6,2],[0,10]],
   [[9,11,10],[6,0],[2,11],[10,9,6]]]},
 {name:'极光夜航',dest:'伦敦 → 赫尔辛基',duration:168,patience:36,goal:14,stations:[9,2,7,11,10,8],
  tip:'三碗拉面，先取两碗，余量不够再开锅。',
  waves:[
   [[11,9],[8,10],[11,2],[11,7,8]],
   [[2,7],[11,8,9],[10,2],[7,10]],
   [[8,10,9],[7,11],[2,8],[10,7,2]],
   [[11,2,7],[9,8],[10,7],[11,8,9]]]},
 {name:'雪城热汤',dest:'赫尔辛基 → 哈尔滨',duration:168,patience:36,goal:14,stations:[0,2,8,11,6,10],
  tip:'四台热食设备一起开，先拿第一锅拉面和小笼包。',
  waves:[
   [[11,8],[6,0],[10,2],[8,11,0]],
   [[2,6,10],[11,0],[8,2],[6,11]],
   [[8,0],[11,10,2],[0,6],[8,10,6]],
   [[11,6,2],[10,0],[8,11],[2,0,6]]]},
 {name:'海港日出',dest:'哈尔滨 → 大连',duration:214,patience:37,goal:18,stations:[0,9,8,3,4,5],
  tip:'煎蛋和可颂都有人单点，装车后看清订单再合成。',
  waves:[
   [[5,8],[3,9],[4,0],[9,0,8]],
   [[0,8],[5,9,4],[3,0],[8,9]],
   [[4,9],[8,0,5],[3,9],[5,0]],
   [[9,3],[5,8],[4,0,9],[3,8]],
   [[5,0],[3,8,9],[4,8],[5,0]]]},
 {name:'海岸下午茶',dest:'大连 → 青岛',duration:168,patience:36,goal:14,stations:[0,9,7,10,6,1],
  tip:'先炸薯条、烤松饼。蛋糕即取，最后再装车。',
  waves:[
   [[6,0],[7,10,9],[1,6],[10,7,0]],
   [[1,10],[0,6,7],[9,1],[6,10,9]],
   [[9,7,10],[6,1],[7,0],[10,0,6]],
   [[6,1,10],[0,9],[6,7],[9,7,0]]]},
 {name:'糯米的庆功宴',dest:'青岛 → 上海',duration:210,patience:36,goal:18,stations:[9,8,7,11,10,6],
  tip:'最后五批乘客，先开蒸笼和面锅。每批分两趟送就够了。',
  waves:[
   [[8,9,11],[7,6],[10,8],[9,7]],
   [[6,11],[10,9,7],[8,6],[11,7,9]],
   [[10,8],[6,11,7],[9,10],[8,11]],
   [[7,10,6],[11,9],[8,7],[6,10,9]],
   [[8,11,9],[10,7],[11,6],[8,10,7]]]},
 {name:'雾都早班',dest:'上海 → 重庆',duration:168,patience:36,goal:14,stations:[0,8,2,11,6,1],
  tip:'第一批两碗面、两笼包，面锅和蒸笼一起开。',
  waves:[
   [[11,0],[8,2],[8,6],[11,1,2]],
   [[1,8],[6,0,11],[2,8],[0,6,2]],
   [[11,2,6],[1,0],[11,8],[6,1]],
   [[0,6],[8,11,2],[1,2],[8,11,0]]]},
 {name:'雪山咖啡屋',dest:'重庆 → 丽江',duration:168,patience:36,goal:14,stations:[2,1,7,10,0,3],
  tip:'1A 要两杯咖啡。相同图标有几个，就要送几份。',
  waves:[
   [[2,2],[10,0],[3,7],[1,10,2]],
   [[1,3],[2,7,10],[0,0],[7,3]],
   [[7,10,0],[2,3],[10,1],[3,7,2]],
   [[2,1],[10,2,7],[3,1],[0,0,7]]]},
 {name:'花市下午茶',dest:'丽江 → 昆明',duration:210,patience:36,goal:18,stations:[0,9,7,10,1,8],
  tip:'两位乘客点了芭菲，做好一次可以连取两杯。',
  waves:[
   [[7,9],[10,0],[7,8,1],[8,9]],
   [[8,1],[0,9,7],[9,10],[7,0,10]],
   [[10,1,8],[7,0],[9,1],[0,8,7]],
   [[9,10],[7,1,8],[0,8],[1,9,10]],
   [[10,9,0],[8,1],[7,10,8],[9,7]]]},
 {name:'清晨赶集',dest:'昆明 → 贵阳',duration:172,patience:37,goal:14,stations:[0,8,2,3,4,5],
  tip:'1B 单点煎蛋，另一份要夹进可颂。先开锅再开烤箱。',
  waves:[
   [[5,8],[4,0],[2,3],[8,0,2]],
   [[3,8],[5,0,2],[8,4],[2,0]],
   [[2,0],[5,8],[0,3,2],[5,2]],
   [[8,5],[0,3],[2,4],[5,0,8]]]},
 {name:'灯火夜宵',dest:'贵阳 → 成都',duration:210,patience:36,goal:18,stations:[9,7,8,11,6,10],
  tip:'1A 要两笼小笼包。蒸好后连点两次装车。',
  waves:[
   [[8,8],[11,9],[10,7],[9,6,11]],
   [[9,10],[7,11,6],[8,10],[7,9]],
   [[6,7,11],[8,9],[6,10],[7,11,8]],
   [[11,9],[10,6,8],[7,7],[9,8]],
   [[10,9,6],[7,11],[8,9],[6,11,7]]]},
 {name:'清汤面馆',dest:'成都 → 兰州',duration:168,patience:36,goal:14,stations:[0,2,8,11,9,6],
  tip:'首排有三碗拉面，先捞两碗，不够再煮。',
  waves:[
   [[11,0],[11,2],[6,9],[11,8,9]],
   [[9,8],[0,11,6],[2,9],[8,11,2]],
   [[11,2,8],[6,9],[8,0],[11,0,6]],
   [[0,6],[9,11,8],[8,2],[0,11,9]]]},
 {name:'月牙泉茶歇',dest:'兰州 → 敦煌',duration:168,patience:36,goal:14,stations:[0,9,1,7,10,6],
  tip:'1C 的两杯橙汁可以分开送，先别把餐车装满。',
  waves:[
   [[7,10],[9,6],[0,0],[1,10,7]],
   [[6,1],[7,9,10],[0,1],[10,0,6]],
   [[9,1,10],[6,7],[9,0],[7,6,1]],
   [[0,0],[6,10,9],[7,1],[9,10,7]]]},
 {name:'天山晨光',dest:'敦煌 → 乌鲁木齐',duration:215,patience:37,goal:18,stations:[2,9,10,3,4,5],
  tip:'1A 要两个原味可颂，1C 的可颂才需要夹煎蛋。',
  waves:[
   [[3,3],[2,9],[5,2],[10,9]],
   [[5,10],[3,9],[2,4],[9,2,10]],
   [[10,2,4],[5,3],[2,9],[3,10]],
   [[2,9],[5,10,2],[4,3],[5,9]],
   [[10,5],[2,3,9],[4,9],[5,2]]]},
 {name:'古城甜摊',dest:'乌鲁木齐 → 喀什',duration:168,patience:36,goal:14,stations:[1,9,7,10,6,3],
  tip:'第一位要双份蛋糕，出发前留两格就行。',
  waves:[
   [[1,1],[7,10],[3,9],[10,7,6]],
   [[6,10,9],[3,1],[7,6],[7,9,3]],
   [[10,3],[1,9,7],[6,9],[7,1,10]],
   [[7,9],[6,1,10],[3,3],[6,9,7]]]},
 {name:'长安不夜城',dest:'喀什 → 西安',duration:210,patience:36,goal:18,stations:[0,2,7,8,11,10],
  tip:'五批夜宵订单，第一批要烤两份松饼、煮两碗面。',
  waves:[
   [[10,0],[8,11],[7,2],[11,10,7]],
   [[8,2],[0,7,10],[11,11],[2,8]],
   [[10,7,11],[8,0],[2,10],[0,8,7]],
   [[2,2],[10,8,11],[7,0],[8,11,10]],
   [[0,11,8],[10,2],[8,7],[10,0,11]]]},
 {name:'草原日出',dest:'西安 → 呼和浩特',duration:172,patience:37,goal:14,stations:[0,2,9,3,4,5],
  tip:'1A 点了双份煎蛋，另一个煎蛋要留给 1C 的可颂。',
  waves:[
   [[4,4],[3,0],[5,9],[0,2,9]],
   [[9,2],[5,3],[2,4,0],[3,9]],
   [[5,2],[0,4],[9,9,3],[5,0]],
   [[2,3],[9,0,5],[4,2],[3,9,0]]]},
 {name:'白桦林早餐',dest:'呼和浩特 → 长春',duration:210,patience:36,goal:18,stations:[0,2,1,10,8,3],
  tip:'先蒸两笼小笼包，松饼和可颂可以同时烤。',
  waves:[
   [[8,8],[2,0],[10,3],[1,2,0]],
   [[10,0,3],[8,2],[3,1],[8,10,2]],
   [[2,8],[3,3,1],[0,10],[8,2,1]],
   [[1,8,10],[0,2],[3,8],[3,10,0]],
   [[0,2],[8,10,3],[1,1],[10,2,8]]]},
 {name:'雪夜拉面铺',dest:'长春 → 札幌',duration:168,patience:36,goal:14,stations:[2,9,11,6,8,7],
  tip:'1A 独点两碗面。面煮好后，连点两次就能装好。',
  waves:[
   [[11,11],[2,9],[8,7],[6,2,9]],
   [[6,8],[11,9,7],[2,8],[7,6,11]],
   [[7,11,2],[8,6],[9,9],[11,7]],
   [[2,11,8],[7,6],[8,9],[6,11,2]]]},
 {name:'港湾早餐铺',dest:'札幌 → 函馆',duration:215,patience:37,goal:18,stations:[0,1,7,3,4,5],
  tip:'1A 要两份煎蛋可颂。合成第一份后再备第二份。',
  waves:[
   [[5,5],[1,0],[3,7],[0,1]],
   [[3,0],[4,7,1],[5,7],[3,1]],
   [[7,1],[3,5,0],[1,4],[5,0,7]],
   [[5,3],[0,1],[4,7,0],[5,1]],
   [[0,5],[1,3,7],[4,4],[5,7]]]},
 {name:'雪后放晴',dest:'函馆 → 仙台',duration:210,patience:36,goal:18,stations:[0,9,7,8,11,10],
  tip:'1B 想要双份抹茶拿铁，两杯都交给它才算完成。',
  waves:[
   [[11,8],[9,9],[10,7],[0,8,7]],
   [[7,8],[10,9,0],[11,7],[8,10,11]],
   [[9,10,8],[0,0],[7,11],[8,9,10]],
   [[11,0,9],[8,7],[10,8],[7,11,9]],
   [[8,10],[11,7,0],[9,9],[10,8,11]]]},
 {name:'上野午后',dest:'仙台 → 东京',duration:168,patience:36,goal:14,stations:[2,1,9,7,10,3],
  tip:'1A 要两杯芭菲，先开芭菲机，再烤松饼和可颂。',
  waves:[
   [[7,7],[3,10],[2,1],[10,9,2]],
   [[2,9,10],[1,3],[7,9],[3,2,10]],
   [[9,10],[2,3,7],[1,1],[7,9,10]],
   [[10,7,1],[2,2],[3,9],[10,7,3]]]},
 {name:'榕城热食铺',dest:'东京 → 福州',duration:210,patience:36,goal:18,stations:[0,8,9,11,6,3],
  tip:'先炸两份薯条，再把做好的面和小笼包装车。',
  waves:[
   [[6,6],[8,9],[11,0],[3,9,0]],
   [[0,3],[11,8,6],[9,9],[8,3]],
   [[11,8,0],[3,6],[0,9],[8,11,6]],
   [[9,0],[6,8,3],[11,0],[3,9,11]],
   [[8,3],[6,0,11],[8,9],[6,0,3]]]},
 {name:'鼓浪屿茶会',dest:'福州 → 厦门',duration:210,patience:36,goal:18,stations:[0,9,1,7,10,2],
  tip:'1C 要两份松饼，烤好一次就能取两盘。',
  waves:[
   [[7,9],[1,0,2],[10,10],[2,7]],
   [[9,10,0],[7,1],[2,2],[0,9,7]],
   [[2,1],[7,10,9],[1,0],[10,10,7]],
   [[0,0],[9,2,10],[7,1],[7,0,2]],
   [[10,1,7],[0,9],[2,10],[7,9,10]]]},
 {name:'甬江早市',dest:'厦门 → 宁波',duration:215,patience:37,goal:18,stations:[0,8,9,3,4,5],
  tip:'先蒸小笼包，1A 要两笼，1C 的煎蛋可颂单独合成。',
  waves:[
   [[8,8],[3,0],[5,9],[4,0,9]],
   [[9,4],[5,0,8],[3,9],[8,0]],
   [[5,0],[9,8],[0,3,4],[5,9]],
   [[3,9],[4,8],[5,8,0],[9,0]],
   [[5,8],[0,3,9],[4,8],[5,0]]]},
 {name:'糯米的回家宴',dest:'宁波 → 上海',duration:252,patience:37,goal:22,stations:[9,8,7,11,10,6],
  tip:'六批乘客，最后一批有双份拉面。每批可以分两趟送。',
  waves:[
   [[9,8],[7,10,6],[11,9],[10,8]],
   [[6,11,7],[8,9],[10,10],[9,7,6]],
   [[11,8],[9,9],[6,7,10],[8,11,7]],
   [[7,10,8],[11,6],[9,7],[10,8,11]],
   [[8,8],[9,6,10],[7,11],[6,9,10]],
   [[11,11],[8,7,9],[10,6],[7,9,10]]]},
 {name:'大阪早班机',dest:'上海 → 大阪',duration:215,patience:37,goal:18,stations:[0,2,9,3,4,5],
  tip:'1A 要两份煎蛋可颂。先开烤箱和煎锅，等第一份做好再合成。',
  waves:[
   [[5,5],[0,2],[3,9],[4,0]],
   [[2,3],[9,4,0],[5,2],[9,3]],
   [[4,9],[5,0],[2,2,3],[5,9]],
   [[0,5],[3,3],[9,4],[2,5,0]],
   [[5,2,9],[0,4],[3,9],[0,5]]]},
 {name:'灯笼下的面摊',dest:'大阪 → 福冈',duration:210,patience:36,goal:18,stations:[9,8,0,11,6,7],
  tip:'第一批要三碗拉面。取完一批，不够再开锅。',
  waves:[
   [[11,9],[8,6,0],[11,7],[11,0]],
   [[6,8],[9,11,7],[8,0],[6,9,0]],
   [[7,0,6],[8,8],[11,9],[7,6,0]],
   [[9,7],[6,11],[0,8,9],[11,7,8]],
   [[11,11],[6,7,9],[0,8],[6,8,0]]]},
 {name:'那霸冰果室',dest:'福冈 → 那霸',duration:210,patience:36,goal:18,stations:[0,1,9,10,7,2],
  tip:'第一排有双份芭菲和双份松饼。两台机器一起开，蛋糕最后拿。',
  waves:[
   [[7,7],[10,10],[1,9,2],[0,9,1]],
   [[2,1,10],[9,7],[0,0],[10,7,2]],
   [[9,10],[1,2,7],[10,0,9],[2,2]],
   [[0,7,1],[9,9],[10,2,0],[7,10]],
   [[10,7,9],[0,2],[1,1,10],[9,7]]]},
 {name:'糯米的花火大会',dest:'那霸 → 上海',duration:252,patience:37,goal:22,stations:[9,2,7,8,10,11],
  tip:'六批订单，每批都有一位要双份。先做成对的餐点，分两趟送。',
  waves:[
   [[8,8],[9,10,2],[7,11],[9,7,10]],
   [[2,11,8],[7,7],[10,9,8],[2,10]],
   [[9,7],[8,10,11],[2,2],[9,11,7]],
   [[7,8,9],[11,2],[8,9,10],[10,10]],
   [[9,9],[2,10],[11,7,8],[7,2,10]],
   [[10,7,8],[11,11],[9,2,8],[7,9]]]}
];
// Each group of five flights uses the same time budget per unit of kitchen work.
// Combined dishes include time for the extra ingredient and assembly.
const chapters=['初次起航','风味之旅','云端归途','海岛假日','南风长线','欧陆时光','星夜归航','山城烟火','丝路星空','北国初雪','海风归航','花火专线']
 .map((title,k)=>({first:k*5,last:k*5+5,title}));
levels[0].waves[0][2].push(0);
levels.forEach((l,index)=>{
 const tier=Math.floor(index/5);
 // Keep the original time budget. Fill missing seats using this flight's recipes.
 l.originalCount=l.waves.flat().length;
 const work=l.waves.flat(2).reduce((t,i)=>t+(i===5?2.2:i===1?.7:1),0);
 // Spread the larger groups through the flight, adding them gradually.
 const rows=l.waves.length;
 const full=index<30?0:index>=40?rows:Math.ceil((index-29)*(rows-1)/10);
 l.waves.forEach((wave,row)=>{
  const seats=Math.floor((row+1)*full/rows)>Math.floor(row*full/rows)?6:4;
  const originals=wave.slice();
  while(wave.length<seats){
   const template=originals[(row+wave.length)%originals.length];
   const pool=l.stations.filter(i=>i!==5);
   wave.push(template.map((item,k)=>pool[(row+wave.length+k+item)%pool.length]))
  }
 });
 const count=l.waves.flat().length;
 l.tier=tier;
 l.interval=[26,24,22,21,20,19,18,17,16,15,14,13][tier];
 l.patience=[45,40,36,33,30,28,26,24,22,20,19,18][tier];
 l.duration=Math.max(index===0?90:0,Math.ceil(l.waves.length*4+work*[5.6,4.8,4.4,4.1,3.9,3.7,3.5,3.3,3.1,2.95,2.8,2.65][tier]));
 l.goal=Math.ceil(count*(.78+.013*tier));
});
const featured=[1,2,5,6,7,5,8,9,11,10,5,7,11,8,10,9,10,7,5,11,6,2,3,9,8,10,4,7,1,5,11,11,8,5,6,8,11,2,7,5,8,11,0,3,1,10,4,8,11,5,9,7,6,10,8,11,5,11,7,10];
const cook=[2,0,3,4,4,0,4,3,4,3,4,4],key='mochi-starlight-2';
const hot=i=>[3,4,6,8,10,11].includes(i);
const groupDiscount=[0,8,15,21,27,32,36,39,42,44,46,48];
const stationNames=['橙汁机','草莓蛋糕柜','咖啡机','可颂烤箱','煎蛋锅','煎蛋可颂砧板','薯条炸锅','芭菲机','小笼包蒸笼','抹茶机','松饼机','拉面锅'];
const categories=[
 {title:'通用设备',ids:[0,1,2,3]},
 {title:'热食厨房',ids:[7,8,12,15]},
 {title:'饮品冰点',ids:[4,6,13,11]},
 {title:'特色餐点',ids:[10,14,5,9]},
 {title:'客舱服务',ids:[16,17,18,19]}
];
let shopPage=0;
const batch=(i,n=saved.up[4+i])=>cook[i]?Math.min(5,2+Math.floor(n/3)):1;
const capacity=(n=saved.up[2])=>Math.min(17,6+n);
const speed=(n=saved.up[16])=>Math.min(3.21,1.45+.16*n);
const upgrades=[
 {name:'全部热食设备',art:'m3',cost:[80,130,170,220,270,330,400,480],benefit:n=>'用时减少 '+groupDiscount[n]+'%'},
 {name:'饮料和芭菲机',art:'m2',cost:[70,110,150,190,230,290,340,400],benefit:n=>'用时减少 '+groupDiscount[n]+'%'},
 {name:'送餐车',art:'trolley',cost:[100,160,230,310,400,520,650,800],benefit:n=>'能装 '+capacity(n)+' 份餐点'},
 {name:'热食保温',art:'m4',cost:[55,85,120,160,200,250,310,380],benefit:n=>'保温 '+(14+3*n)+' 秒'},
 ...stationNames.map((name,i)=>({
  name,art:'m'+i,cost:[35,55,85,115,145,180,220,265],
  benefit:n=>cook[i]?seconds(i,n)+' 秒出 '+batch(i,n)+' 份':'每份小费 +'+(n*2)
 })),
 {name:'餐车电动轮',art:'trolley',cost:[45,65,90,125,155,190,235,280],benefit:n=>'推车速度 +'+Math.round((speed(n)/speed(0)-1)*100)+'%'},
 {name:'安抚广播',symbol:'sound',cost:[85,125,180,230,310,390,475,570],benefit:n=>'耐心 +'+n+' 秒'},
 {name:'航程计时器',symbol:'clock',cost:[55,85,120,160,210,265,330,400],benefit:n=>'每批增加 '+n+' 秒航时'},
 {name:'猫爪收银机',symbol:'gold',cost:[100,165,245,335,450,570,720,900],benefit:n=>'每单收入 '+(10+n)+' 金币'}
];

// Continue each price curve from its last increment, rounded to five coins.
// The cost length also bounds saved ranks, shop purchases and debug upgrades.
for(const u of upgrades){
 let step=u.cost.at(-1)-u.cost.at(-2);
 while(u.cost.length<11){
  step=Math.ceil(step*1.12/5)*5;
  u.cost.push(u.cost.at(-1)+step)
 }
}
const factors=[.8,1,1.2,1.5];
function readSave(data){
 const prior=data||{};
 const stars=levels.map((_,i)=>Math.max(0,Math.min(3,Math.floor(Number(prior.stars?.[i])||0))));
 const up=upgrades.map((u,i)=>Math.max(0,Math.min(u.cost.length,Math.floor(Number(prior.up?.[i])||0))));
 const bonus=typeof prior.coins==='number'?0:stars.reduce((total,n,i)=>{
  if(!n)return total;
  const passengers=levels[i].originalCount;
  return total+15*n+10*(n===3?passengers:n===2?passengers-1:levels[i].goal)
 },0);
 return {factor:factors.includes(prior.factor)?prior.factor:1,unlocked:prior.unlocked===true,calm:prior.calm===true,safe:prior.safe===true,
  current:Number.isInteger(prior.current)&&levels[prior.current]?prior.current:null,sound:prior.sound!==false,music:prior.music??(prior.sound!==false),stars,up,coins:Math.max(0,Math.floor(Number(prior.coins)||0))+bonus,bonus:bonus||prior.bonus||0}
}
let saved=readSave(),game=null,toastTimer;
try{saved=readSave(JSON.parse(localStorage.getItem(key)))}catch{}
const seconds=(i,n=saved.up[4+i])=>cook[i]?Math.max(1,Number((cook[i]*(1-groupDiscount[saved.up[hot(i)?0:1]]/100)*(1-n/26)).toFixed(2))):0;
const gratuity=i=>cook[i]?0:saved.up[4+i]*2;
const heatLimit=()=>14+3*saved.up[3];
const fare=()=>10+saved.up[19];
function wallet(){all('.balance').forEach(el=>el.textContent=saved.coins)}
function save(){wallet();try{localStorage.setItem(key,JSON.stringify(saved))}catch{notify('当前浏览器无法保存进度')}}
function sound(){
 for(const [selector,enabled,label,on,off] of [['.music',saved.music,'背景音乐','melody','quiet'],['.audio',saved.sound,'音效','sound','muted']]){
  all(selector).forEach(el=>{
   el.innerHTML=icon(enabled?on:off);
   el.setAttribute('aria-label',(enabled?'关闭':'开启')+label);
   el.setAttribute('aria-pressed',String(enabled))
  })
 }
 flightAudio.configure(saved.music,saved.sound)
}
function cue(id){flightAudio.cue(id)}
function notify(msg){$('#toast').textContent=msg;$('#toast').className='visible';clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('#toast').className='';$('#toast').textContent=''},1750)}
const btn=(cmd,t,c='secondary')=>'<button class="'+c+'" data-do="'+cmd+'">'+t+'</button>';
const stars=n=>'<div class="stars" role="img" aria-label="'+n+' 星">'+'★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i></div>';
function modal(title,body,close='',variant=''){
 $('#dialog').className=variant;
 $('#toast').className='';$('#layer').hidden=false;
 $('#dialog').innerHTML=(close?'<button class="circle close" data-do="'+close+'" aria-label="关闭">'+icon('back')+'</button>':'')+'<h2>'+title+'</h2>'+body;
}
function nextIndex(){let i=saved.stars.indexOf(0);return i<0?0:i}
let taps=0,lastTap=0;
$('#home h1').addEventListener('pointerdown',e=>{
 if(!e.isPrimary||!$('#layer').hidden)return;
 const now=performance.now();
 taps=now-lastTap<480?taps+1:1;lastTap=now;
 if(taps===7){taps=0;secretPanel()}
});
function secretPanel(){
 const index=saved.current??nextIndex();
 modal('飞行调试 · '+saved.coins+' 金币',
  '<div class="secretGrid">'+btn('secretCash','金币 +1000')+btn('secretBig','金币 +10000')+
  btn('secretAll',saved.unlocked?'已解锁全部 60 关':'解锁全部 60 关')+
  btn('secretMax','全部升级拉满')+
  btn('secretMin','全部升级降级')+btn('secretFactor','难度倍率 ×'+saved.factor.toFixed(1))+
  btn('secretWin','第 '+(index+1)+' 关 · 三星通关')+
  btn('secretCalm','耐心不减 · '+(saved.calm?'开':'关'))+
  btn('secretSafe','食物不焦 · '+(saved.safe?'开':'关'))+
  btn('home','关闭','primary')+'</div>','home')
}
function secretAction(cmd){
 switch(cmd){
  case 'secretCash':saved.coins+=1000;break;
  case 'secretBig':saved.coins+=10000;break;
  case 'secretMin':saved.up.fill(0);break;
  case 'secretFactor':saved.factor=factors[(factors.indexOf(saved.factor)+1)%factors.length];break;
  case 'secretMax':saved.up=upgrades.map(u=>u.cost.length);break;
  case 'secretAll':saved.unlocked=true;break;
  case 'secretCalm':saved.calm=!saved.calm;break;
  case 'secretSafe':saved.safe=!saved.safe;break;
  case 'secretWin':{
   const i=saved.current??nextIndex();
   saved.coins+=(3-saved.stars[i])*15;saved.stars[i]=3;
   saved.current=nextIndex();break
  }
 }
 save();secretPanel();cue('reward')
}
function home(){
 taps=0;
 document.documentElement.dataset.scene='cover';flightAudio.show('window');
 wallet();cancelDrag();game=null;$('#play').hidden=true;$('#home').hidden=false;$('#layer').hidden=true;$('#toast').className='';
 $('#startLabel').textContent=nextIndex()?'继续游戏':'开始游戏';
}
function routes(page){
 const n=game?.over?Math.min(game.index+(game.rank>0?1:0),levels.length-1):nextIndex();
 if(page===undefined)page=saved.unlocked&&!game?11:chapters.findIndex(c=>n>=c.first&&n<c.last);
 const {first,last}=chapters[page];
 const nav=chapters.map((c,k)=>'<button data-do="page'+k+'" aria-pressed="'+(k===page)+'">'+c.title+'<span>第 '+(c.first+1)+'–'+c.last+' 关</span></button>').join('');
 const picks=levels.slice(first,last).map((l,j)=>{
  const i=first+j;
  return btn('level'+i,food(featured[i])+'<span>第 '+(i+1)+' 关 · '+l.name+'<small>'+l.dest+'　'+l.goal+' 位过关</small></span>'+stars(saved.stars[i]),'flight')
 }).join('');
 modal('选择航班 <small>难度 '+(page+1)+' / 12　·　乘客基础耐心 '+levels[first].patience+' 秒</small>','<nav class="chapters">'+nav+'</nav><div class="flights">'+picks+'</div>','home','wide routes')
}
function transfer(){
 modal('迁移存档','<p>复制下方文字即可备份。要恢复进度，请用备份替换框内文字。</p>'+
  '<textarea aria-label="存档文字" id="backup" spellcheck="false"></textarea>'+
  '<div class="actions">'+btn('selectSave','全选')+btn('restore','导入存档','primary')+'</div>','help');
 $('#backup').value=JSON.stringify(saved)
}
function restore(){
 let data;
 try{data=JSON.parse($('#backup').value)}catch{}
 const nums=a=>Array.isArray(a)&&a.every(n=>Number.isSafeInteger(n)&&n>=0);
 if(!nums(data?.stars)||!nums(data.up)||!Number.isSafeInteger(data.coins)||data.coins<0)return notify('存档格式不正确');
 const next=readSave(data);
 next.bonus=0;
 if(!confirm('导入 '+next.stars.filter(Boolean).length+' 关、'+next.coins+' 金币的存档？这会替换本机当前进度。'))return;
 saved=next;save();sound();home()
}
function help(){
 modal('糯米的飞行手册','<ol><li>点机器开工，做好后每点一次装一份。每次能做 2 到 5 份，单机升到 4、7、10 级各多一份。</li><li>热食做好后 '+heatLimit()+' 秒内取第一份，剩下的自动保温。焦了就点机器清理。蛋糕直接拿，煎蛋和可颂装车后点砧板合成。</li><li>订单打勾表示已备好。餐车能装 '+capacity()+' 份，厨房里点餐格可以移出食物。</li><li>乘客按时入座。厨房里点排号优先配餐，客舱里点排号移动餐车。上下拖车，横划选猫，松手送给高亮的乘客。也可以直接点猫咪连送。</li><li>吃完需 8 秒，点空盘收取，每盘占一格、奖励 3 金币，回厨房自动卸盘。全送齐并收齐盘子才有三星。最后一排点餐结束后可在暂停里提前结算。</li><li>绿条是耐心。每 5 关提高一档难度，每单赚 '+fare()+' 金币，每颗新星再奖 15。</li></ol>'+(game?'':btn('transfer','迁移存档')+' ')+btn(game?'pause':'home','知道啦','primary')+versionLabel,game?'pause':'home')
}
function shop(page=shopPage){
 shopPage=page;
 const tabs=categories.map((c,k)=>'<button data-do="tab'+k+'" aria-pressed="'+(k===page)+'">'+c.title+'</button>').join('');
 const items=categories[page].ids.map(i=>{
  const u=upgrades[i],n=saved.up[i],price=u.cost[n],full=n===u.cost.length;
  const picture=u.symbol?'<div class="cartPic">'+icon(u.symbol)+'</div>':'<img alt="" src="art/'+u.art+(u.art==='trolley'?'.svg':'.webp')+'">';
  const progress='<span class="ticks" aria-hidden="true">'+Array.from({length:u.cost.length+1},(_,j)=>'<i class="'+(j<=n?'on':'')+'"></i>').join('')+'</span>';
  return '<div class="product">'+picture+'<div><strong>'+u.name+'</strong><div class="grade">Lv.'+(n+1)+' '+progress+'</div><small>'+(n===0&&(i<2||i>=4&&i<16&&!cook[i-4])?(i<2?'标准速度':'暂无小费'):u.benefit(n))+'</small></div>'+
   (full?'<div class="max">已满级</div>':'<button aria-label="升级'+u.name+'，'+price+' 金币" class="buy" data-do="buy'+i+'" '+(price>saved.coins?'disabled':'')+'><span>升级后'+u.benefit(n+1)+'</span><b>'+icon('gold')+price+'</b></button>')+'</div>'
 }).join('');
 const hint=['每位乘客 +'+fare()+'　·　每颗新星 +15','单机升到 4、7 和 10 级，每次各多出一份。','单机升到 4、7 和 10 级，每次各多出一份。','蛋糕柜和砧板升级后，每份多赚小费。','电动轮在点猫咪自动送餐时生效。'][page];
 modal('升级商店 <span class="purse">'+icon('gold')+saved.coins+'</span>','<nav class="chapters equipment">'+tabs+'</nav><div class="products">'+items+'</div><div class="shopNote"><span>'+hint+'</span>'+'</div>',game?.over?'results':'home','wide shop');
}
function buy(i){
 const u=upgrades[i],n=saved.up[i],cost=u.cost[n];
 if(!cost||saved.coins<cost||game&&!game.over)return;
 modal('升级确认','<p>'+u.name+'　Lv.'+(n+1)+' 升至 Lv.'+(n+2)+'<br><b>'+u.benefit(n+1)+'</b><br>花费 '+cost+' 金币，剩余 '+(saved.coins-cost)+' 金币</p><div class="actions">'+btn('shop','取消')+btn('pay'+i,'确认升级','primary')+'</div>','shop')
}
function pay(i){
 const price=upgrades[i].cost[saved.up[i]];
 if(!price||price>saved.coins||game&&!game.over)return;
 saved.coins-=price;saved.up[i]++;shop();save();cue('reward')
}
function canLand(){
 return game.people.length===game.total&&!game.people.some(p=>p.status==='wait')
}
function pause(){
 if(!game||game.over)return;
 cancelDrag();game.machines.forEach(m=>m.queued=false);game.paused=true;flightAudio.show('tray',true);
 modal('飞行暂停','<p>第 '+(game.index+1)+' 关 · '+game.level.name+'<br>'+game.level.dest+'　完成 '+game.level.goal+' 位乘客的订单过关</p><div class="actions">'+btn('resume','继续游戏','primary')+btn('help','玩法说明')+btn('screen',inFull()?'退出全屏':'全屏','action screenAction')+'</div><br><div class="actions">'+btn('retry','重新开始','action')+(canLand()?btn('land','结束航班','action'):'')+btn('home','返回首页','action')+'</div>','resume');viewport()
}
function begin(index){
 saved.current=index;save();
 const base=levels[index];
 const level={...base,patience:(base.patience+saved.up[17])/saved.factor,interval:base.interval/saved.factor,duration:base.duration+base.waves.length*saved.up[18]};
 // Large rows get four more seconds before the next boarding.
 level.arrivals=[0];
 for(const wave of level.waves.slice(0,-1)){
  level.arrivals.push(level.arrivals.at(-1)+level.interval+(wave.length===6?4/saved.factor:0))
 }
 game={index,level,total:level.waves.flat().length,elapsed:0,started:false,paused:false,over:false,out:false,wave:0,people:[],collected:0,orderRow:1,served:0,tips:0,selected:-1,cart:Array(capacity()).fill(null),machines:cook.map(()=>({state:'idle',end:0,left:0})),jobs:[],depth:0,manual:false,holdUntil:0,col:null,last:performance.now()};
 $('#home').hidden=$('#layer').hidden=true;$('#play').hidden=false;$('#toast').className='';
 $('#kitchen').className=level.stations.length>4?'full':'';
 $('#kitchen').innerHTML=level.stations.map(i=>btn('make'+i,pic('m',i,names[i])+'<div class="label"></div><div class="meter" hidden><i></i></div>','machine')).join('');
 $('#cart').innerHTML=game.cart.map((_,i)=>btn('slot'+i,'','slot')).join('');
 layoutCabin();loadWave();render();flightAudio.show('tray');cue('takeoff')
}
function loadWave(){
 const g=game,row=g.wave+1,letters=g.level.waves[g.wave].length===4?'ACDF':'ABCDEF';
 const arrived=g.level.arrivals[g.wave];
 g.level.waves[g.wave].forEach((order,i)=>{
  const id=g.people.length,col='ABCDEF'.indexOf(letters[i]);
  const patience=g.level.patience+((letters.length===6?6:0)+i*.6)/saved.factor;
  const p={id,row,col,seat:row+letters[i],cat:1+(g.index*5+id)%(catNames.length-1),
   want:order.slice(),tip:order.reduce((v,i)=>v+gratuity(i),0),
   end:arrived+patience,patience,status:'wait'};
  g.people.push(p);
  const cell=g.rows[row].children[col];
  cell.innerHTML=btn('give'+id,pic('cat',p.cat,catNames[p.cat],'cat'),'pax wait');
  p.button=cell.firstChild;
  p.button.dataset.row=row;
  p.button.addEventListener('animationend',ev=>{
   if(ev.animationName==='hop')p.button.classList.remove('happy');
   if(ev.animationName==='floatUp')ev.target.remove()
  })
 })
}
function finish(){
 const g=game;if(g.over)return;cancelDrag();g.over=g.paused=true;
 const n=g.served<g.level.goal?0:g.served===g.total&&g.collected===g.total?3:g.served>=g.total-1?2:1;
 g.rank=n;g.extra=Math.max(0,n-saved.stars[g.index])*15;saved.coins+=g.extra;
 saved.stars[g.index]=Math.max(n,saved.stars[g.index]);results();save();
 flightAudio.show('window');cue(n?'win':'lose');
}
function results(){
 const g=game,n=g.rank;
 const title=n===3?'全员满意！':n?'顺利抵达！':'再试一次吧';
 const last=g.index===levels.length-1;
 const msg=n?(last?'航班抵达上海，欢迎回家！':'已抵达'+g.level.dest.split(' → ')[1]+'，下一班准备登机。'):'还差 '+(g.level.goal-g.served)+' 位就能过关。可以同时开启几台设备。';
 modal(title,stars(n)+'<p>完成 '+g.served+' / '+g.total+' 位乘客的订单 · 收盘 '+g.collected+' / '+g.total+'<br>'+msg+'</p><div class="earn">'+icon('gold')+' 本次 +'+(g.served*fare()+g.tips+g.extra+g.collected*3)+'<small>送餐 +'+g.served*fare()+(g.tips?'　小费 +'+g.tips:'')+'　收盘 +'+g.collected*3+'　新星 +'+g.extra+'</small></div><div class="actions">'+btn('retry','再玩一次',n?'secondary':'primary')+btn('shop','升级商店')+(n&&!last?btn('level'+(g.index+1),'下一关','primary'):btn('routes','选择航班',n?'primary':'secondary'))+'</div>','home','results')
}
function bubble(p){
 const items=p.want.map(i=>'<em>'+food(i)+'</em>').join('');
 const states={done:'已收盘',miss:'已超时',eating:'用餐中',plate:plate+'收盘'};
 return '<div class="order"><span>'+p.seat+'</span>'+(states[p.status]||items+
  '<div class="bar"><i data-time="'+p.id+'"></i></div>')+'</div>'
}
function rowControls(){
 const g=game;
 $('#rows').innerHTML=g.rows.slice(1).map((row,i)=>{
  const group=g.people.filter(p=>p.row===i+1);
  const state=group.some(p=>p.status==='wait')?'waiting':group.some(p=>p.status==='plate')?'collect':'';
  return '<button aria-label="第 '+(i+1)+' 排" data-do="row'+(i+1)+'" class="'+state+'" '+(!group.length&&!g.out?'disabled':'')+'>'+(i+1)+'</button>'
 }).join('');
 markRow()
}
function markRow(){
 const g=game,row=g.out?Math.round(g.depth):g.orderRow;
 for(const b of $('#rows').children)b.classList.toggle('current',b.dataset.do==='row'+row)
}
function render(){
 const g=game;
 document.documentElement.dataset.scene=g.out?'cabin':'galley';
 $('#play').className=g.out?'out':'';
 $('.route').innerHTML=icon('plane')+'<b>第 '+(g.index+1)+' 关</b>'+(g.out?'客舱':'厨房')+' · '+(g.wave+1)+'/'+g.level.waves.length+' 排';
 $('.count').innerHTML=icon('paw')+'已送达 '+g.served+' / '+g.total+'<small>收盘 '+g.collected+' · '+(g.served>=g.level.goal?'已达标':g.level.goal+' 位过关')+'</small>';
 $('#switch').className=g.out?'primary blue':'primary';
 $('#switch').innerHTML=icon(g.out?'tray':'plane')+(g.out?(g.returning?'返回中…':'回厨房'):'去客舱');
 const available=Array(names.length).fill(0);
 g.cart.forEach((f,i)=>{
  const el=$('[data-do="slot'+i+'"]');
  if(f!==null&&f!==PLATE)available[f]++;
  if(el.dataset.item!==String(f)){el.innerHTML=f===null?icon('paw'):food(f);el.dataset.item=String(f)}
  el.classList.toggle('selected',g.selected===i);
  el.setAttribute('aria-label',f===null?'空餐格':f===PLATE?'空盘子':(g.out?'选取':'移出')+names[f]);
 });
 // Keep passenger buttons alive across arrivals and cooking updates.
 if(!g.people.some(p=>p.row===g.orderRow&&p.status==='wait')){
  g.orderRow=g.people.find(p=>p.status==='wait')?.row??g.orderRow
 }
 const waiting=g.people.filter(p=>p.status==='wait');
 const rows=[...new Set(waiting.map(p=>p.row))];
 const orders=$('#orders');
 orders.dataset.lines=rows.length;
 orders.innerHTML=rows.map(row=>{
  const group=waiting.filter(p=>p.row===row);
  return '<div class="tickets" data-row="'+row+'">'+group.map(bubble).join('')+'</div>'
 }).join('');
 // A packed portion only counts once, even when two rows request the same item.
 for(const row of rows.sort((a,b)=>Number(b===g.orderRow)-Number(a===g.orderRow))){
  const strip=orders.querySelector('[data-row="'+row+'"]');
  strip.classList.toggle('priority',row===g.orderRow);
  strip.classList.toggle('arriving',row===g.wave+1&&g.elapsed<g.highlightUntil);
  waiting.filter(p=>p.row===row).forEach((p,i)=>{
   const icons=strip.children[i].querySelectorAll('em');
   p.want.forEach((item,k)=>{
    const got=available[item]>0;if(got)available[item]--;
    icons[k].classList.toggle('has',got);
    icons[k].firstChild.classList.toggle('packed',got)
   })
  })
 }
 for(const p of g.people){
  const el=p.button,key=p.status+':'+p.want.join(',');
  if(p.lastOrder!==key){
   el.querySelector('.order')?.remove();
   el.insertAdjacentHTML('afterbegin',bubble(p));
   el.className='pax '+p.status;
   p.lastOrder=key
  }
  el.classList.toggle('match',p.want.includes(g.cart[g.selected]))
 }
 rowControls();
 syncTrolley();updateClock();refreshMachines();tip()
}
function tip(){
 const g=game;
 let text;
 const ready=g.people.filter(p=>p.status==='plate');
 if(g.out)text=g.returning?'返回厨房卸盘':g.selected>=0?'已选'+names[g.cart[g.selected]]:'拖车选座 · 点猫送餐或收盘';
 else if(ready.length)text='第 '+[...new Set(ready.map(p=>p.row))].join('、')+' 排可收盘 · 留空格，每盘 +3，回厨房自动卸盘';
 else if(g.people.some(p=>p.status==='eating')&&!g.people.some(p=>p.status==='wait'))text='用餐 8 秒后可收盘，回厨房自动卸盘';
 else if(g.started&&!g.people.some(p=>p.status==='wait'))text='下一排乘客即将入座';
 else if(!g.started)text=(g.index>=30?'新排会按时入座 · 点左侧排号优先配餐':g.level.tip)||['先点橙汁机和烤箱。橙汁做好后连点两次，装两杯','咖啡机和烤箱可以一起开，蓝条走满后点一下取餐','可颂和煎蛋装车后，点砧板合成煎蛋可颂','薯条也会焦，别忘了看橙色倒计时','草莓芭菲不会融化，可以先做。留意三件套餐','返航有四批订单，先开烤箱和煎锅'][g.index];
 else if(g.level.stations.includes(5)&&g.cart.includes(3)&&g.cart.includes(4)&&g.people.some(p=>p.want.includes(5)))text='点右下角砧板，合成煎蛋可颂';
 else if(g.index===0&&g.wave===0&&g.machines[0].left>0)text='再点橙汁机取餐，每点一下装一杯';
 else if(g.cart.every(i=>i!==null))text='餐车满啦！去送餐，或点餐车里的食物移出';
 else if(g.machines.some(m=>m.state==='burn'))text='有食物焦了，点设备清理后就能重新做';
 else if(g.level.stations.includes(5)&&g.people.some(p=>p.want.includes(5))&&!g.cart.includes(5))text='把可颂和煎蛋装车，再点砧板合成';
 else if(g.people.some(p=>p.want.some(i=>g.cart.includes(i))))text='去客舱送餐，或继续备餐。点餐车里的食物可移出';
 else text='点设备制作，做好后再点一次装车';
 $('#tip').textContent=text
}
function updateClock(){
 const g=game,t=Math.ceil(Math.max(0,g.level.duration-g.elapsed));
 if(g.shown!==t){g.shown=t;$('.clock').innerHTML=icon('clock')+Math.floor(t/60)+':'+String(t%60).padStart(2,'0');$('.clock').classList.toggle('low',t<=15)}
 all('[data-time]').forEach(el=>{
 const ratio=Math.max(0,(g.people[+el.dataset.time].end-g.elapsed)/g.people[+el.dataset.time].patience);
 el.style.transform='scaleX('+ratio+')';el.style.background=ratio<.2?'#fa5470':ratio<.45?'#ffad3e':'#40c992'
 })
}
function refreshMachines(){
 const g=game,reminders=[];
 const ratios={};
 for(const i of g.level.stations){
  const m=g.machines[i],el=$('[data-do="make'+i+'"]'),remain=Math.max(0,m.end-g.elapsed);
  const timed=!saved.safe&&hot(i)&&m.state==='ready'&&m.left===batch(i);
  let state=m.state,label=names[i]+'<b>'+(cook[i]?seconds(i)+' 秒 ×'+batch(i):(i===5?'合成':'即取')+(gratuity(i)?' +'+gratuity(i):''))+'</b>';
  if(i===5&&g.cart.includes(3)&&g.cart.includes(4))state='ready';
  if(m.state==='work')label=names[i]+'制作中 · '+Math.ceil(remain)+' 秒';
  if(m.state==='ready'){
   if(timed&&remain<=5)state='hot';
   label=names[i]+' ×'+m.left+(timed?' · '+Math.ceil(remain)+' 秒':' · 取餐')
  }
  if(state==='burn')label='已焦 · 清理';
  const progress=state==='work'||timed;
  const ratio=state==='work'?1-remain/m.duration:remain/heatLimit();
  const meter=el.querySelector('.meter');
  if(el.dataset.display!==label+state){
   el.dataset.display=label+state;el.className='machine '+state+(el.classList.contains('pressing')?' pressing':'');
   el.querySelector('.label').innerHTML=label;
   meter.hidden=!progress;
   meter.className='meter'+(timed?' heat':'')
  }
  if(progress){
   ratios[i]=Math.min(1,Math.max(0,ratio));
   meter.firstChild.style.transform='scaleX('+ratios[i]+')'
  }
  if(g.out&&m.state!=='idle')reminders.push('<div class="label '+state+'">'+food(i)+label+(progress?'<div class="meter'+(timed?' heat':'')+'"><i data-m="'+i+'"></i></div>':'')+'</div>')
 }
 const r=reminders.join(''),bar=$('#remind');
 if(bar.dataset.v!==r){bar.innerHTML=r;bar.dataset.v=r}
 if(g.out)bar.querySelectorAll('[data-m]').forEach(el=>el.style.transform='scaleX('+ratios[el.dataset.m]+')')
}
function make(i){
 const g=game,m=g.machines[i];
 if(g.out||!g.level.stations.includes(i))return;
 if(m.state==='work'){
  // Buffer just the final fraction of a second, never shorten the recipe.
  if(m.end-g.elapsed<=.30){m.queued=Math.min(batch(i),(m.queued||0)+1);return}
  return notify('还在制作，先准备别的吧')
 }
 if(m.state==='burn'){m.state='idle';notify('已清理好，可以重新做啦');cue('tap');refreshMachines();tip();return}
 if(i===5){
  const a=g.cart.indexOf(3),b=g.cart.indexOf(4);
  if(a<0||b<0)return notify('餐车里还缺'+(a<0?'可颂':'')+(a<0&&b<0?'和':'')+(b<0?'煎蛋':''));
  g.cart[a]=5;g.cart[b]=null;cue('combine');render();return
 }
 const space=g.cart.indexOf(null);
 if((m.state==='ready'||!cook[i])&&space<0)return notify('餐车满了，先去客舱送餐吧');
 if(!g.started){g.started=true;g.last=performance.now()}
 if(m.state==='idle'&&cook[i]){m.state='work';m.duration=seconds(i);m.end=g.elapsed+m.duration;m.queued=false;m.warned=false;cue(hot(i)?'cook':'drink');refreshMachines();tip();return}
 $('#toast').className='';g.cart[space]=i;if(cook[i]&&--m.left===0)m.state='idle';cue('pack');render()
}
// The vanishing point is at (50%,20%). All distances are seat pitches.
function seatPos(id){return game.people[id].row}
function camera(depth){return depth<1 ? .72+.28*depth : depth}
function project(row,depth=game.depth){
 const distance=row-camera(depth);
 // Ease a passing row below the frame only after selection has moved on.
 const z=distance>=0?distance:Math.max(-.45,distance*.15+Math.min(0,distance+.5)*1.6);
 const scale=1/(1+.76*z);
 return {scale,y:20+61*scale,distance}
}
function layoutCabin(){
 const g=game;
 $('#cabin').innerHTML='<div id="deck"></div>';
 g.rows=[null];
 for(let row=1;row<=g.level.waves.length;row++){
  const el=document.createElement('div');
  el.className='seatRow';
  el.style.zIndex=100-row;
  el.innerHTML=Array.from('ABCDEF',(_,i)=>'<div class="chair" data-col="'+i+'"></div>').join('');
  $('#deck').append(el);
  g.rows.push(el)
 }
}
function pitch(){return $('#cabin').getBoundingClientRect().height*.18}
function nearestRow(y){
 const rect=$('#cabin').getBoundingClientRect();
 const local=(y-rect.top)*100/rect.height;
 let best=1,delta=Infinity;
 for(let i=1;i<game.rows.length;i++){
  const pos=project(i),d=Math.abs(local-(pos.y-11*pos.scale));
  if(d<delta){best=i;delta=d}
 }
 return best
}
function rowTarget(depth,col=null,slot=game.selected){
 const g=game,row=Math.max(1,Math.round(depth));
 const group=g.people.filter(p=>p.row===row)
  .sort((a,b)=>Math.abs(a.col-2.5)-Math.abs(b.col-2.5)||a.col-b.col);
 if(col!==null)return group.find(p=>p.col===col);
 const waiting=group.filter(p=>p.status==='wait');
 const match=p=>slot>=0?p.want.includes(g.cart[slot]):p.want.some(f=>g.cart.includes(f));
 return waiting.find(match)||group.find(p=>p.status==='plate')||waiting[0]
}
function positionCart(){
 const g=game,row=Math.round(g.depth);
 if(g.lastDepth!==g.depth){
  g.lastDepth=g.depth;
  for(let i=1;i<g.rows.length;i++){
   const el=g.rows[i],{scale,y,distance}=project(i);
   el.hidden=distance<=-.8;
   if(el.hidden)continue;
   el.style.transform='translate3d(0,'+((y-81)*4)+'%,0) scale('+scale+')';
   el.style.opacity=distance<0?Math.min(1,(.8+distance)/.3):.72+.28*scale;
   el.classList.toggle('distant',distance>2.45);
   el.classList.toggle('behind',distance<-.5)
  }
  $('#trolley').style.top=(71.5+Math.max(0,1-g.depth))+'%';
  $('#play').style.setProperty('--advance',1+.025*g.depth)
 }
 if(g.visibleRow!==row){
  g.rows[g.visibleRow]?.classList.remove('focused');
  g.rows[row]?.classList.add('focused');g.visibleRow=row;markRow()
 }
 const target=g.manual?(g.direct||rowTarget(g.depth,g.col)):null;
 if(target!==g.aim){
  g.aim?.button.classList.remove('aim');
  g.aim=target;target?.button.classList.add('aim')
 }
}
function syncTrolley(){
 const g=game;
 if(!g.out)return;
 const cargo=$('#cargo');
 const foods=g.cart.filter(i=>i!==null);
 const focus=g.jobs[0]?.slot??g.selected;
 const key=foods.join(',')+':'+focus;
 if(cargo.dataset.key!==key){
  cargo.dataset.key=key;
  if(focus>=0&&g.cart[focus]!==null)foods.unshift(...foods.splice(foods.indexOf(g.cart[focus]),1));
  cargo.innerHTML=foods.slice(0,3).map(i=>food(i)).join('')+(foods.length>3?'<b>+'+(foods.length-3)+'</b>':'')
 }
 g.people.forEach(p=>{
  const n=g.jobs.filter(j=>j.id===p.id).length;
  p.button.classList.toggle('pending',n>0);
  p.button.dataset.pending=n
 });
 g.cart.forEach((_,i)=>$('[data-do="slot'+i+'"]').classList.toggle('pending',g.jobs.some(j=>j.slot===i)));
 positionCart();
}
// Reserve a real slot and one requested item per tap. Moving across seats never
// consumes items, even if a passenger runs out of patience on the way.
function give(id,slot){
 const g=game,p=g.people[id];
 if(!g.out||!p||g.manual||g.returning)return;
 if(p.status==='plate'){
  if(!g.jobs.some(j=>j.id===id))queue({id,slot:-1,collect:true});
  return
 }
 if(p.status!=='wait')return;
 const outstanding=p.want.slice();
 for(const job of g.jobs)if(job.id===id&&job.slot>=0){
  const k=outstanding.indexOf(g.cart[job.slot]);if(k>=0)outstanding.splice(k,1)
 }
 if(!outstanding.length)return;
 const free=i=>!g.jobs.some(j=>j.slot===i);
 if(slot<0)slot=g.cart.findIndex((i,k)=>free(k)&&outstanding.includes(i));
 else if(!free(slot))return;
 else if(!outstanding.includes(g.cart[slot])){
  g.selected=-1;render();cue('wrong');return notify('这只猫咪还要'+outstanding.map(i=>names[i]).join('和'))
 }
 if(slot<0){
  notify('还缺'+outstanding.map(i=>names[i]).join('、'));
  if(g.jobs.length)return
 }else $('#toast').className='';
 queue({id,slot})
}
function collectPlate(p){
 const g=game,space=g.cart.indexOf(null);
 if(space<0){syncTrolley();return notify('餐车已满，请先送餐或回厨房卸盘')}
 p.status='done';g.cart[space]=PLATE;g.collected++;saved.coins+=3;save();cue('sale');
 render();notify(p.seat+' 收盘 +3')
}
function queue(job){
 const g=game;
 g.selected=-1;g.jobs.push(job);render();
 if(g.jobs.length===1){g.driveTime=performance.now();drive(g.driveTime);scheduleDrive()}
}
function drive(t){
 const g=game;
 if(!g?.out||g.paused||g.manual)return;
 const dt=Math.max(0,Math.min(.08,(t-g.driveTime)/1000));
 g.driveTime=t;
 if(t<g.holdUntil)return;
 const job=g.jobs[0];
 if(!job&&!g.returning)return;
 const target=job?(job.row??seatPos(job.id)):0;
 const step=dt*speed()*5;
 g.depth+=Math.sign(target-g.depth)*Math.min(step,Math.abs(target-g.depth));
 positionCart();
 if(g.depth!==target)return;
 if(job){
  g.jobs.shift();g.holdUntil=t+(job.row?0:320);
  if(job.collect&&g.people[job.id].status==='plate')collectPlate(g.people[job.id]);
  else if(job.slot>=0&&g.people[job.id].status==='wait')serve(job.id,job.slot);
  else syncTrolley()
 }else act('switch')
}
let driveFrame=0;
function scheduleDrive(){
 if(!driveFrame&&game?.out&&!game.manual&&(game.jobs.length||game.returning)&&!game.paused)driveFrame=requestAnimationFrame(t=>{
  driveFrame=0;drive(t);scheduleDrive()
 })
}
function slideTo(e,contact){
 const g=game,rail=$('#aisle').getBoundingClientRect();
 // Leaving the aisle freezes camera motion. Point straight at a seat
 // or move sideways to choose a column in the aligned row.
 if(e.clientX>=rail.left&&e.clientX<=rail.right){
  g.col=null;
  g.depth=Math.max(0,Math.min(g.rows.length-1,contact.start+(contact.y-e.clientY)/pitch()))
 }else{
  const cell=document.elementFromPoint(e.clientX,e.clientY)?.closest('.chair');
  const hit=cell?.querySelector('.pax');
  if(cell&&!hit){g.direct=null;g.col=-1;positionCart();return}
  if(hit){
   g.direct=g.people[Number(hit.dataset.do.slice(4))];
   positionCart();return
  }
  const chairs=g.rows[Math.max(1,Math.round(g.depth))].children;
  g.col=Array.from(chairs).findIndex(el=>{
   const r=el.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right
  });
  if(g.col<0)g.col=-1
 }
 g.direct=null;
 positionCart()
}
function passMeal(p,item){
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const start=$('#trolley').getBoundingClientRect(),end=p.button.querySelector('.cat').getBoundingClientRect();
 const x=start.left+start.width*.5,y=start.top+.21*start.height;
 const dx=end.left+end.width*.5-x,dy=end.top+end.height*.63-y;
 const dish=new Image();dish.src='art/f'+item+'.webp';dish.className='handover';
 const plane=game.rows[p.row],origin=plane.getBoundingClientRect();
 const scale=project(p.row).scale;
 dish.style.left=(x-origin.left)/scale+'px';dish.style.top=(y-origin.top)/scale+'px';dish.style.width=start.width*.34/scale+'px';
 plane.append(dish);
 const flight=dish.animate([
  {transform:'translate(-50%,-50%) scale(.85)'},
  {transform:'translate(-50%,-50%) translate('+dx*.53+'px,'+(dy*.5-start.height*.29)+'px) scale(1.14)',offset:.52},
  {transform:'translate(-50%,-50%) translate('+dx+'px,'+dy+'px) scale(.6)',opacity:0}
 ],{duration:310,easing:'ease-out'});
 flight.onfinish=()=>dish.remove()
}

function serve(id,slot){
 const g=game,p=g.people[id];if(!g.out||p.status!=='wait')return;

 if(slot<0)return notify('还需要'+p.want.map(i=>names[i]).join('、')+'，回厨房取餐吧');
 const idx=p.want.indexOf(g.cart[slot]);
 if(idx<0){g.selected=-1;render();cue('wrong');return notify('这只猫咪想要'+p.want.map(i=>names[i]).join('和'))}
 passMeal(p,g.cart[slot]);
 p.want.splice(idx,1);g.cart[slot]=null;if(g.selected===slot)g.selected=-1;
 if(!p.want.length){p.status='eating';p.readyAt=g.elapsed+8;g.served++;g.tips+=p.tip;saved.coins+=fare()+p.tip;save();cue(g.served===g.total?'last':'sale')}
 else cue('serve');
 render();
 const hit=$('[data-do="give'+id+'"]');
 hit.classList.add('happy');
 if(p.status==='eating')hit.insertAdjacentHTML('beforeend','<i class="heart">♥ +'+(fare()+p.tip)+'</i>')
}
function tick(){
 const g=game;if(!g||g.paused||!g.started)return;
 const now=performance.now(),dt=(now-g.last)/1000;g.elapsed+=dt;g.last=now;
 if(saved.calm)for(const p of g.people)p.end+=dt;
 if(g.elapsed>=g.level.duration)return finish();
 let redraw=false;
 while(g.wave+1<g.level.waves.length&&g.elapsed>=g.level.arrivals[g.wave+1]){
  g.wave++;loadWave();redraw=true;g.highlightUntil=g.elapsed+3;notify('第 '+(g.wave+1)+' 排乘客已入座');cue('batch')
 }
 for(const p of g.people){
  if(p.status==='wait'&&g.elapsed>=p.end){p.status='miss';p.want=[];redraw=true;cue('miss')}
  if(p.status==='eating'&&g.elapsed>=p.readyAt){p.status='plate';redraw=true}
 }
 if(canLand()&&g.collected===g.served)return finish();
 g.machines.forEach((m,i)=>{
  if(m.state==='work'&&g.elapsed>=m.end){
   m.state='ready';m.left=batch(i);m.end+=heatLimit();
   if(saved.safe||!hot(i)||m.end>g.elapsed){
    if(m.queued&&!g.out){const count=m.queued;m.queued=0;for(let j=0;j<count;j++)make(i)}
    else cue('ready')
   }
   tip()
  }
  if(!saved.safe&&m.state==='ready'&&hot(i)&&m.left===batch(i)){
   if(g.elapsed>=m.end){m.state='burn';m.left=0;cue('burn');tip()}
   else if(!m.warned&&m.end-g.elapsed<=5){m.warned=true;cue('warning')}
  }
 });
 if(g.highlightUntil&&g.elapsed>=g.highlightUntil){
  g.highlightUntil=0;$('#orders .arriving')?.classList.remove('arriving')
 }
 if(redraw)render();else{updateClock();refreshMachines()}
}
setInterval(tick,50);
function act(cmd){
 const g=game,idx=Number(cmd.match(/\d+$/)?.[0]);
 if(cmd==='screen')return toggleScreen();
 if(cmd==='shop')return shop();
 if(cmd.startsWith('tab'))return shop(idx);
 if(cmd.startsWith('secret'))return secretAction(cmd);
 if(cmd==='results')return results();
 if(cmd.startsWith('buy'))return buy(idx);
 if(cmd.startsWith('pay'))return pay(idx);
 if(cmd==='audio'||cmd==='music'){
  const key=cmd==='music'?'music':'sound';
  saved[key]=!saved[key];sound();flightAudio.unlock();flightAudio.sync();
  if(key==='sound'&&saved.sound)cue('ready');
  notify((key==='music'?'背景音乐':'音效')+(saved[key]?'已开启':'已关闭'));save();return
 }
 if(cmd==='home')return home();
 if(cmd==='routes')return routes();
 if(cmd.startsWith('page'))return routes(idx);
 if(cmd==='transfer')return transfer();
 if(cmd==='selectSave')return $('#backup').select();
 if(cmd==='restore')return restore();
 if(cmd==='help')return help();
 if(cmd==='go')return begin(nextIndex());
 if(cmd.startsWith('level'))return begin(idx);
 if(!g)return;
 if(cmd==='retry')return begin(g.index);
 if(cmd==='resume'){g.last=performance.now();g.paused=false;scheduleDrive();flightAudio.show('tray');$('#layer').hidden=true;return}
 if(cmd==='pause')return pause();
 if(cmd==='land'&&g.paused&&canLand()&&!g.over){
  if(confirm('还有盘子未收，提前结束最多获得两星。现在结算吗？'))finish();
  return
 }
 if(g.paused||g.over)return;
 if(cmd.startsWith('row')){
  if(!g.rows[idx])return;
  if(g.out){if(!g.returning&&!g.manual)queue({row:idx,slot:-1})}
  else {g.orderRow=idx;render()}
  return
 }
 if(cmd==='switch'){
  if(g.manual)return;
  if(g.out&&(g.jobs.length||g.depth)){g.returning=true;$('#switch').textContent='返回中…';g.driveTime=performance.now();tip();scheduleDrive();return}
  g.machines.forEach(m=>m.queued=0);$('#toast').className='';cancelDrag();g.out=!g.out;g.selected=-1;
  if(!g.out)g.cart=g.cart.map(f=>f===PLATE?null:f);
  g.returning=false;render();cue(g.out?'cabin':'galley');return
 }
 if(cmd==='push')return give(rowTarget(g.depth)?.id,g.selected);
 if(cmd.startsWith('make'))return make(idx);
 if(cmd.startsWith('give'))return give(idx,g.selected);
 if(cmd.startsWith('slot')&&g.cart[idx]!==null&&g.cart[idx]!==PLATE){
  if(g.out){if(g.jobs.some(j=>j.slot===idx))return;g.selected=g.selected===idx?-1:idx;}
  else{notify('已移出'+names[g.cart[idx]]);g.cart[idx]=null}
  render();cue('tap')
 }
}
// Own the whole contact for gameplay buttons. Keep native clicks for menus,
// keyboard navigation and assistive technology.
const surfaces='.machine,.slot,.pax,#switch,#trolley';
const contacts=new Map();
let lastUp=null;
function live(){return game&&!game.over&&!game.paused&&$('#layer').hidden}
function distance(el,x,y){
 const r=el.getBoundingClientRect();
 return r.width&&r.height?Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom)):Infinity
}
function nearestAt(selector,x,y,margin){
 let best=null,limit=margin;
 for(const el of all(selector)){
  if(el.matches('.pax')){
   if(el.closest('.behind,[hidden]'))continue;
   const r=el.getBoundingClientRect(),view=$('#cabin').getBoundingClientRect();
   if(r.bottom<=view.top||r.top>=view.bottom)continue
  }
  const d=distance(el,x,y);
  if(d<=limit){best=el;limit=d}
 }
 return best
}
function surfaceAt(e){
 const direct=e.target.closest('[data-do]');
 if(direct)return direct.matches(surfaces)?direct:null;
 if(!e.target.closest('#play'))return null;
 return nearestAt(surfaces,e.clientX,e.clientY,e.pointerType==='mouse'?6:e.pointerType==='pen'?18:12)
}
function endContact(id){
 const t=contacts.get(id);if(!t)return;
 if(t.cmd==='push'&&game){
  game.manual=false;
  game.col=game.direct=null;positionCart()
 }
 contacts.delete(id);t.ghost?.remove();t.hover?.classList.remove('over');
 t.button.classList.remove('pressing');
 if(t.button.hasPointerCapture?.(id))t.button.releasePointerCapture(id)
}
function cancelDrag(){for(const id of contacts.keys())endContact(id)}
function passengerAt(e,slot){
 const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('.pax');
 if(el)return el;
 const lane=$('#aisle');
 if(distance(lane,e.clientX,e.clientY)===0){
  return rowTarget(nearestRow(e.clientY),null,slot)?.button
 }
 return nearestAt('#cabin .pax.wait',e.clientX,e.clientY,e.pointerType==='pen'?32:20)
}
function markPress(el,x,y){
 const r=el.getBoundingClientRect();
 el.style.setProperty('--tap-x',Math.max(0,Math.min(r.width,x-r.left))+'px');
 el.style.setProperty('--tap-y',Math.max(0,Math.min(r.height,y-r.top))+'px');
 el.classList.add('pressing');
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const ring=document.createElement('i');
 ring.className='touchRing';ring.setAttribute('aria-hidden','true');
 el.append(ring);setTimeout(()=>ring.remove(),240)
}
document.addEventListener('pointerdown',e=>{
 if(!live()||e.button!==0)return;
 const button=surfaceAt(e);if(!button)return;
 const id=e.pointerId,cmd=button.dataset.do;
 const slot=cmd.startsWith('slot')?Number(cmd.slice(4)):-1;
 if(e.cancelable)e.preventDefault();
 if(slot>=0&&(game.cart[slot]===null||game.cart[slot]===PLATE||game.jobs.some(j=>j.slot===slot)))return;
 if(cmd==='push'&&(game.returning||game.jobs.length))return;
 if(e.pointerType==='touch'&&Math.max(e.width,e.height)>52)return;
 if(cmd.startsWith('give')&&!button.matches('.wait,.plate'))return;
 if(e.pointerType==='pen'){
  for(const [other,t] of contacts)if(t.kind==='touch')endContact(other)
 }
 for(const t of contacts.values())if(t.button===button||t.kind==='pen'&&e.pointerType==='touch')return;
 const slop=e.pointerType==='pen'?9:e.pointerType==='touch'?14:7;
 contacts.set(id,{button,cmd,x:e.clientX,y:e.clientY,kind:e.pointerType,slop,
  slot,item:game.cart[slot],canDrag:game.out&&slot>=0,screen:game.out});
 try{button.setPointerCapture(id)}catch{}
 markPress(button,e.clientX,e.clientY);
 if(cmd==='push'){
  game.manual=true;contacts.get(id).start=game.depth;syncTrolley()
 }
 // A stylus touches a machine or a passenger without dragging it.
 // Commit on contact so tiny lifts and cancelled pen strokes never eat a tap.
 if(e.pointerType==='pen'&&(cmd.startsWith('make')||cmd.startsWith('give'))){
  contacts.get(id).fired=true;
  flightAudio.unlock();act(cmd);flightAudio.sync()
 }
});
document.addEventListener('pointermove',e=>{
 const t=contacts.get(e.pointerId);if(!t)return;
 if(t.cmd==='push'){if(live())slideTo(e,t);return}
 if(!t.canDrag)return;
 if(!live()||game.cart[t.slot]!==t.item)return endContact(e.pointerId);
 if(!t.ghost){
  if(Math.hypot(e.clientX-t.x,e.clientY-t.y)<t.slop)return;
  t.ghost=new Image();t.ghost.className='fly';t.ghost.src='art/f'+t.item+'.webp';document.body.append(t.ghost)
 }
 t.ghost.style.left=e.clientX+'px';t.ghost.style.top=e.clientY+'px';
 const hover=passengerAt(e,t.slot);
 if(hover!==t.hover){
  t.hover?.classList.remove('over');t.hover=hover;
  if(hover?.classList.contains('wait'))hover.classList.add('over')
 }
});
document.addEventListener('pointerup',e=>{
 const t=contacts.get(e.pointerId);
 if(!t)return;
 if(e.cancelable)e.preventDefault();
 let recipient=null;
 if(t.cmd==='push'&&live()){
  recipient=game.aim
 }
 lastUp={at:performance.now(),x:e.clientX,y:e.clientY,button:t.button};
 endContact(e.pointerId);
 if(t.fired)return;
 if(!live()||game.out!==t.screen)return;
 if(t.slot>=0&&game.cart[t.slot]!==t.item)return;
 flightAudio.unlock();
 const moved=Math.hypot(e.clientX-t.x,e.clientY-t.y);
 const atSource=distance(t.button,e.clientX,e.clientY);
 if(t.cmd==='push'){
  if(recipient?.status==='wait'||recipient?.status==='plate')give(recipient.id,game.selected);
  else if(!recipient)notify('这个座位没有乘客');
  else notify(recipient.status==='done'?'这位乘客已送齐':'这位乘客已结束点餐')
 }else if(t.canDrag&&moved>=t.slop&&atSource>0){
  const target=passengerAt(e,t.slot);
  if(target)give(Number(target.dataset.do.slice(4)),t.slot)
 }else if(atSource<=Math.max(t.slop,t.kind==='pen'?26:16)||moved<=t.slop){
  act(t.cmd)
 }
 flightAudio.sync()
});
for(const type of ['pointercancel','lostpointercapture']){
 document.addEventListener(type,e=>{
  const t=contacts.get(e.pointerId);
  if(t&&(type==='pointercancel'||e.target===t.button))endContact(e.pointerId)
 })
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]');
 if(el?.matches(surfaces)&&window.PointerEvent&&(e.detail>0||e.pointerType))return;
 // A compatibility click may land on the replacement scene after a switch.
 // Never consume a keyboard-generated click (detail 0).
 if(lastUp&&(e.detail>0||e.pointerType)&&performance.now()-lastUp.at<550&&
   (el===lastUp.button||Math.hypot(e.clientX-lastUp.x,e.clientY-lastUp.y)<26))return;
 flightAudio.unlock();
 if(!el){flightAudio.sync();return}
 if(!$('#layer').hidden&&!el.closest('#dialog'))return;
 if(['routes','shop','help','pause','home','resume'].includes(el.dataset.do)||el.dataset.do.startsWith('page')||el.dataset.do.startsWith('tab'))cue('tap');
 act(el.dataset.do);flightAudio.sync()
});
function autoPause(){if(game&&!game.paused)pause()}
function leaveApp(){autoPause();flightAudio.background(true)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)leaveApp();else flightAudio.background(false)});
window.addEventListener('pagehide',leaveApp);
window.addEventListener('pageshow',()=>flightAudio.background(document.hidden));
window.addEventListener('blur',autoPause);
window.addEventListener('resize',()=>{if(innerHeight>=innerWidth)autoPause()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#layer').hidden)$('#dialog .close')?.click();else autoPause()}});
$('#petals').innerHTML=Array.from({length:18},(_,i)=>'<i style="--alt:'+((i*53)%86+6)+'%;left:'+((i*41)%99)+'%;animation-delay:-'+(i*2.81)+'s;animation-duration:'+(10+i%7)+'s;font-size:'+(55+i*19%70)+'%"></i>').join('');
function inFull(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function standalone(){return navigator.standalone||window.matchMedia('(display-mode: standalone)').matches||window.matchMedia('(display-mode: fullscreen)').matches&&!inFull()}
// iPadOS can report portrait screen coordinates even in landscape. Only
// restore a status-bar-sized deficit for a full-width installed window.
function panelFloor(w,h,sw,sh,installed){
 if(!installed||!sw||!sh||w<=h)return 0;
 const wide=Math.max(sw,sh),tall=Math.min(sw,sh),gap=tall-h;
 return Math.abs(wide-w)<=2 && gap>0 && gap<=Math.min(72,tall*.085)?tall:0
}
function viewport(){
 const root=document.documentElement,view=window.visualViewport;
 const full=inFull(),installed=standalone()||full;
 const w=Math.ceil(view?.width||innerWidth),h=Math.ceil(view?.height||innerHeight);
 if(!w||!h)return;
 const landscape=screen.orientation?.type?.startsWith('landscape')||Math.abs(window.orientation)===90;
 const split=w+12<(landscape?Math.max(screen.width,screen.height):screen.width);
 $('#rotate span').textContent=split?'请把游戏窗口放大或全屏':'请把 iPad 横过来玩';
 const floor=panelFloor(w,h,screen.width,screen.height,installed);
 root.classList.toggle('installed',!!installed);
 root.style.setProperty('--screen-floor',floor+'px');
 root.style.setProperty('--controls-height',h+'px');
 root.style.setProperty('--u',Math.min(w/100,h*.0152)+'px');
 const el=$('.fullscreen');
 const canRequest=(document.fullscreenEnabled&&root.requestFullscreen)||
   (document.webkitFullscreenEnabled&&root.webkitRequestFullscreen);
 el.innerHTML=icon(full?'shrink':'expand');el.hidden=installed&&!full&&!canRequest;
 el.setAttribute('aria-label',full?'退出全屏':'全屏');
 const btn=$('.screenAction');if(btn){btn.hidden=el.hidden;btn.textContent=full?'退出全屏':'全屏'}
}
let viewFrame,viewTimer;
function resizeView(){
 cancelAnimationFrame(viewFrame);clearTimeout(viewTimer);
 viewFrame=requestAnimationFrame(viewport);
 viewTimer=setTimeout(viewport,400)
}
async function toggleScreen(){
 const root=document.documentElement;
 try{
  if(inFull())await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
  else if(root.requestFullscreen)await root.requestFullscreen();
  else if(root.webkitRequestFullscreen)await root.webkitRequestFullscreen();
  else throw Error('no fullscreen');
  resizeView()
 }catch{
  const back=game?'pause':'home';
  if(standalone()){
   modal('窗口显示','<p>当前已从主屏幕启动。<br>如果在用浮动窗口，请先把窗口放大。<br>若画面下方仍有色带，请保留存档并截图反馈。</p>'+btn(back,'知道啦','primary'),back);
   return
  }
  modal('如何铺满屏幕','<p>当前窗口无法直接切换全屏。</p><ol><li>在 iPad 上用 Safari 打开游戏，点分享按钮。</li><li>选择「添加到主屏幕」。如果有「作为网页 App 打开」，请开启。</li><li>从主屏幕点糯米图标，横过 iPad。若正在分屏，请先把窗口放大。</li></ol><p><small>存档保存在当前浏览器，换入口后进度可能不同。</small></p>'+btn(back,'知道啦','primary'),back)
 }
}
for(const ev of ['resize','orientationchange','pageshow'])window.addEventListener(ev,resizeView);
window.visualViewport?.addEventListener('resize',resizeView);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)resizeView()});
for(const ev of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(ev,resizeView);
$('#home').insertAdjacentHTML('beforeend',versionLabel);
viewport();resizeView();sound();home();
if(saved.bonus){
 const bonus=saved.bonus;saved.bonus=0;save();notify('已按原有星级补发 '+bonus+' 金币')
}
['cabin','galley',...catNames.map((_,i)=>'cat'+i),...names.flatMap((_,i)=>['f'+i,'m'+i])].forEach(k=>{new Image().src='art/'+k+'.webp'});
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
