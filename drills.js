// ドリル一覧。新しいドリルは、フォルダを足してここに1行足すだけ。
// key = 各ドリルの保存キー / total = 問題数 / g = 科目グループ
window.DRILLS = [
 {g:'1A', dir:'suushiki',  key:'wakaru-suushiki-drill-v1', total:73, ch:'数学Ⅰ 数と式',        rng:'例題 1〜48'},
 {g:'1A', dir:'2jikansu',  key:'wakaru-quad-drill-v1',     total:34, ch:'数学Ⅰ 2次関数',      rng:'例題 49〜78'},
 {g:'1A', dir:'zukei',     key:'wakaru-zukei-drill-v1',    total:33, ch:'数学Ⅰ 図形と計量',   rng:'例題 79〜105'},
 {g:'1A', dir:'kakuritsu', key:'wakaru-kakuritsu-drill-v1',total:47, ch:'数学A 場合の数と確率',rng:'例題 116〜162'},
 {g:'2B', dir:'shiki',     key:'wakaru-shiki-drill-v1',    total:53, ch:'数学Ⅱ 式と証明・方程式',rng:'例題 1〜53'},
 {g:'2B', dir:'zukei2',    key:'zukei-houteishiki-drill-v1',total:35,ch:'数学Ⅱ 図形と方程式', rng:'例題 54〜88'},
 {g:'2B', dir:'sankaku',   key:'sankaku-drill-v1',         total:35, ch:'数学Ⅱ 三角関数',     rng:'例題 89〜123'},
 {g:'2B', dir:'shisuu',    key:'shisuu-taisuu-drill-v1',   total:26, ch:'数学Ⅱ 指数・対数関数',rng:'例題 124〜149'},
 {g:'2B', dir:'bibun',     key:'bibun-sekibun-drill-v1',   total:45, ch:'数学Ⅱ 微分・積分',   rng:'例題 150〜194'},
 {g:'2B', dir:'suuretsu',  key:'suuretsu-drill-v1',        total:36, ch:'数学B 数列',          rng:'例題 195〜230'},
 {g:'2B', dir:'toukei',    key:'toukei-suisoku-drill-v1',  total:23, ch:'数学B 統計的な推測',  rng:'例題 232〜254'},
 {g:'3C', dir:'kyokugen',  key:'kansuu-kyokugen-drill-v1', total:45, ch:'数学Ⅲ 関数と極限',   rng:'例題 106〜150'},
 {g:'3C', dir:'bibunhou',  key:'bibunhou-drill-v1',        total:38, ch:'数学Ⅲ 微分法とその応用',rng:'例題 151〜188'},
 {g:'3C', dir:'futeisekibun',key:'fute-drill-v1',          total:13, ch:'数学Ⅲ 不定積分',     rng:'例題 189〜201'},
 {g:'3C', dir:'teisekibun',key:'tei-drill-v1',             total:19, ch:'数学Ⅲ 定積分',       rng:'例題 202〜220'},
 {g:'3C', dir:'menseki_taiseki',key:'mentai-drill-v1',     total:13, ch:'数学Ⅲ 面積・体積',   rng:'例題 221〜233'},
 {g:'3C', dir:'kyokusen_sonota',key:'kyoku-drill-v1',      total:5,  ch:'数学Ⅲ 曲線の長さ・その他',rng:'例題 234〜238'},
 {g:'3C', dir:'bekutoru',  key:'bekutoru-drill-v1',        total:64, ch:'数学C ベクトル',      rng:'例題 1〜64'},
 {g:'3C', dir:'fukuso',    key:'fukusosuu-heimen-drill-v1',total:14, ch:'数学C 複素数平面',    rng:'例題 65〜78'},
 {g:'3C', dir:'shiki_kyokusen',key:'shiki-kyokusen-drill-v1',total:27,ch:'数学C 式と曲線',    rng:'例題 79〜105'},
];
window.GROUPS = [{id:'1A',name:'数Ⅰ・A'},{id:'2B',name:'数Ⅱ・B'},{id:'3C',name:'数Ⅲ・C'}];
