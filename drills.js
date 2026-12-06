// ドリル一覧。新しいドリルは、○○.html を足してここに1行足すだけ。
// key = 各ドリルの保存キー / total = 問題数 / g = 科目グループ
window.DRILLS = [
 {g:'1A', dir:'suushiki',  key:'wakaru-suushiki-drill-v1', total:73, ch:'数学Ⅰ 数と式',        rng:'例題 1〜48',kw:'数と式 展開 因数分解 整式 実数 絶対値 不等式 一次不等式 すうとしき'},
 {g:'1A', dir:'2jikansu',  key:'wakaru-quad-drill-v1',     total:34, ch:'数学Ⅰ 2次関数',      rng:'例題 49〜78',kw:'二次関数 2次関数 放物線 最大 最小 グラフ にじかんすう'},
 {g:'1A', dir:'zukei',     key:'wakaru-zukei-drill-v1',    total:33, ch:'数学Ⅰ 図形と計量',   rng:'例題 79〜105',kw:'図形と計量 三角比 正弦定理 余弦定理 sin cos tan さんかくひ'},
 {g:'1A', dir:'kakuritsu', key:'wakaru-kakuritsu-drill-v1',total:47, ch:'数学A 場合の数と確率',rng:'例題 116〜162',kw:'場合の数 確率 順列 組合せ 期待値 かくりつ'},
 {g:'2B', dir:'shiki',     key:'wakaru-shiki-drill-v1',    total:53, ch:'数学Ⅱ 式と証明・方程式',rng:'例題 1〜53',kw:'式と証明 高次方程式 複素数 二次方程式 解と係数 剰余の定理'},
 {g:'2B', dir:'zukei2',    key:'zukei-houteishiki-drill-v1',total:35,ch:'数学Ⅱ 図形と方程式', rng:'例題 54〜88',kw:'図形と方程式 直線 円 軌跡 領域 ずけいとほうていしき'},
 {g:'2B', dir:'sankaku',   key:'sankaku-drill-v1',         total:35, ch:'数学Ⅱ 三角関数',     rng:'例題 89〜123',kw:'三角関数 加法定理 倍角 sin cos tan さんかくかんすう'},
 {g:'2B', dir:'shisuu',    key:'shisuu-taisuu-drill-v1',   total:26, ch:'数学Ⅱ 指数・対数関数',rng:'例題 124〜149',kw:'指数関数 対数関数 指数 対数 log しすう たいすう'},
 {g:'2B', dir:'bibun',     key:'bibun-sekibun-drill-v1',   total:45, ch:'数学Ⅱ 微分・積分',   rng:'例題 150〜194',kw:'微分 積分 微分法 積分法 接線 面積 びぶん せきぶん'},
 {g:'2B', dir:'suuretsu',  key:'suuretsu-drill-v1',        total:36, ch:'数学B 数列',          rng:'例題 195〜230',kw:'数列 等差 等比 漸化式 帰納法 シグマ すうれつ'},
 {g:'2B', dir:'toukei',    key:'toukei-suisoku-drill-v1',  total:23, ch:'数学B 統計的な推測',  rng:'例題 232〜254',kw:'統計的な推測 確率分布 二項分布 正規分布 推定 検定 とうけい'},
 {g:'3C', dir:'kyokugen',  key:'kansuu-kyokugen-drill-v1', total:45, ch:'数学Ⅲ 関数と極限',   rng:'例題 106〜150',kw:'関数と極限 極限 数列の極限 無限級数 連続 分数関数 無理関数 きょくげん'},
 {g:'3C', dir:'bibunhou',  key:'bibunhou-drill-v1',        total:38, ch:'数学Ⅲ 微分法とその応用',rng:'例題 151〜188',kw:'微分法 導関数 接線 増減 凹凸 びぶん'},
 {g:'3C', dir:'futeisekibun',key:'fute-drill-v1',          total:13, ch:'数学Ⅲ 不定積分',     rng:'例題 189〜201',kw:'不定積分 置換積分 部分積分 ふていせきぶん'},
 {g:'3C', dir:'teisekibun',key:'tei-drill-v1',             total:19, ch:'数学Ⅲ 定積分',       rng:'例題 202〜220',kw:'定積分 面積 体積 ていせきぶん'},
 {g:'3C', dir:'menseki_taiseki',key:'mentai-drill-v1',     total:13, ch:'数学Ⅲ 面積・体積',   rng:'例題 221〜233',kw:'面積 体積 回転体 曲線の長さ めんせき たいせき'},
 {g:'3C', dir:'kyokusen_sonota',key:'kyoku-drill-v1',      total:5,  ch:'数学Ⅲ 曲線の長さ・その他',rng:'例題 234〜238',kw:'曲線 媒介変数 極座標 2次曲線 楕円 双曲線 放物線'},
 {g:'3C', dir:'bekutoru',  key:'bekutoru-drill-v1',        total:64, ch:'数学C ベクトル',      rng:'例題 1〜64',kw:'ベクトル 内積 空間ベクトル 平面ベクトル 位置ベクトル'},
 {g:'3C', dir:'fukuso',    key:'fukusosuu-heimen-drill-v1',total:14, ch:'数学C 複素数平面',    rng:'例題 65〜78',kw:'複素数平面 複素数 ド・モアブル 極形式 ふくそすう'},
 {g:'3C', dir:'shiki_kyokusen',key:'shiki-kyokusen-drill-v1',total:27,ch:'数学C 式と曲線',    rng:'例題 79〜105',kw:'式と曲線 2次曲線 楕円 双曲線 放物線 媒介変数 極座標'},
];
window.GROUPS = [{id:'1A',name:'数Ⅰ・A'},{id:'2B',name:'数Ⅱ・B'},{id:'3C',name:'数Ⅲ・C'}];
