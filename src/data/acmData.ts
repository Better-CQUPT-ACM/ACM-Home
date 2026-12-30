export interface CodeSnippet {
  id: string
  filename: string
  title: string
  tag: string
  problemId: string
  problemName: string
  complexity: string
  runtime: string
  memory: string
  outputLines: string[]
  code: string
}

export const HERO_CODE_SNIPPETS: CodeSnippet[] = [
  {
    id: 'cqupt-acm',
    filename: 'cqupt_acm.cpp',
    title: '南山启航 · ACM 模板',
    tag: 'ICPC / C++20',
    problemId: 'CQUPT-1001',
    problemName: 'Road to World Finals',
    complexity: 'O(N log N)',
    runtime: '12 ms',
    memory: '3.8 MB',
    outputLines: [
      '> Compiling with g++ -std=c++20 -O2 cqupt_acm.cpp...',
      '> Running on test cases #1 .. #10',
      '  [CQUPT ACM] Nanshan -> Regional Gold -> World Finals!',
      '  Status: Accepted | Balloons: 🎈🎈🎈',
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

// 重庆邮电大学 ACM 协会 · 南山算法之约
struct Coder {
    string team = "CQUPT_ACM";
    int rating = 1600;
    void train(int ac) { rating += ac * 4; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    Coder acmer;
    for (auto goal : {"ICPC Regional", "CCPC", "World Finals"}) {
        acmer.train(50);
        cout << "[AC] " << acmer.team << " -> " << goal << "\\n";
    }
    return 0;
}`,
  },
  {
    id: 'dijkstra',
    filename: 'dijkstra.cpp',
    title: '最短路径 · Dijkstra',
    tag: 'Graph Theory',
    problemId: 'CQUPT-2048',
    problemName: 'Nanshan Shortest Path',
    complexity: 'O((V + E) log V)',
    runtime: '24 ms',
    memory: '6.4 MB',
    outputLines: [
      '> Compiling with g++ -std=c++20 -O2 dijkstra.cpp...',
      '> Running on test cases #1 .. #10',
      '  Shortest path dist[N] = 1024',
      '  Status: Accepted | Peak Heap: 14,208 nodes',
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;
using P = pair<ll, int>;

vector<ll> dijkstra(int n, int s, const vector<vector<P>>& g) {
    vector<ll> dist(n + 1, 4e18);
    priority_queue<P, vector<P>, greater<P>> pq;
    pq.emplace(dist[s] = 0, s);
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [w, v] : g[u]) {
            if (d + w < dist[v])
                pq.emplace(dist[v] = d + w, v);
        }
    }
    return dist;
}`,
  },
  {
    id: 'segtree',
    filename: 'segtree.cpp',
    title: '区间数据结构 · 线段树',
    tag: 'Data Structure',
    problemId: 'CQUPT-3372',
    problemName: 'Dynamic Range Query',
    complexity: 'O(Q log N)',
    runtime: '38 ms',
    memory: '12.1 MB',
    outputLines: [
      '> Compiling with g++ -std=c++20 -O2 segtree.cpp...',
      '> Running on test cases #1 .. #10',
      '  100,000 range queries answered in 38ms',
      '  Status: Accepted | Zero TLE',
    ],
    code: `template <typename T>
struct SegTree {
    int n;
    vector<T> sum, lazy;
    SegTree(int n) : n(n), sum(4 * n + 5), lazy(4 * n + 5) {}

    void apply(int p, int len, T v) {
        sum[p] += v * len;
        lazy[p] += v;
    }

    void update(int p, int l, int r, int ql, int qr, T v) {
        if (ql <= l && r <= qr) return apply(p, r - l + 1, v);
        int mid = (l + r) >> 1;
        if (ql <= mid) update(p << 1, l, mid, ql, qr, v);
        if (qr > mid) update(p << 1 | 1, mid + 1, r, ql, qr, v);
        sum[p] = sum[p << 1] + sum[p << 1 | 1];
    }
};`,
  },
]

export interface StatItem {
  value: string
  label: string
  detail: string
}

export const HERO_STATS: StatItem[] = [
  { value: '100+', label: '国家级竞赛奖项', detail: 'ICPC / CCPC / 天梯赛 / 蓝桥杯' },
  { value: '2000+', label: '累计培养队员', detail: '覆盖计算机、软件、通信等多学院' },
  { value: '365d', label: '全天候 OJ 评测', detail: '专属题库 · 实时榜单 · 赛后补题' },
  { value: 'Weekly', label: '常态化技术交流', detail: '专题授课 · 模拟排位 · 经验分享' },
]

export interface PillarItem {
  id: string
  code: string
  title: string
  subtitle: string
  description: string
  highlights: string[]
  accent: 'cyan' | 'emerald' | 'violet' | 'amber'
}

export const ASSOCIATION_PILLARS: PillarItem[] = [
  {
    id: 'algorithms',
    code: '01 / ALGORITHMS',
    title: '系统化算法训练体系',
    subtitle: '从零基础语法到高阶竞赛算法',
    description:
      '围绕动态规划、图论、高级数据结构、数论与组合数学、字符串及计算几何，构建阶梯式题单与专题讲义，让每位同学都能找到清晰成长路径。',
    highlights: ['C++ / STL 工程规范', '经典算法专题精讲', '寒暑假高强度集训营'],
    accent: 'cyan',
  },
  {
    id: 'contests',
    code: '02 / COMPETITIONS',
    title: '国内外顶级算法赛事',
    subtitle: '以赛代练，在高压赛场淬炼思维',
    description:
      '组织并选拔重邮优秀学子征战 ICPC 国际大学生程序设计竞赛、CCPC 中国大学生程序设计竞赛、CCCC 天梯赛、蓝桥杯及省市级赛场。',
    highlights: ['ICPC / CCPC 区域赛', '团体程序设计天梯赛', '重邮校赛 & 新生赛'],
    accent: 'emerald',
  },
  {
    id: 'community',
    code: '03 / MENTORSHIP',
    title: '薪火相传的极客社区',
    subtitle: '学长学姐手把手带队与 Code Review',
    description:
      '没有孤军奋战的刷题。每周由区域赛获奖主力成员带来专题授课与赛后复盘，随时在交流群与实验室讨论思路、互相 Hack 代码。',
    highlights: ['老带新答疑机制', 'Codeforces 赛后复盘', '专属集训室交流氛围'],
    accent: 'violet',
  },
  {
    id: 'career',
    code: '04 / FUTURE',
    title: '硬核能力与未来跃迁',
    subtitle: '算法思维赋能保研、科研与大厂求职',
    description:
      '扎实的编码功底与复杂度分析能力是计算机领域的底层竞争力。历届协会成员广泛保研至国内顶尖高校，或入职一线互联网与科技企业核心研发岗。',
    highlights: ['顶尖高校保研深造', '头部科技企业研发 Offer', '开源项目与工程实践'],
    accent: 'amber',
  },
]

export interface RoadmapStage {
  stage: string
  level: string
  title: string
  period: string
  targetRating: string
  summary: string
  topics: string[]
  milestone: string
}

export const TRAINING_ROADMAP: RoadmapStage[] = [
  {
    stage: 'STAGE 01',
    level: 'Lv.1 萌新启航',
    title: '语言基石与思维入门',
    period: '大一上学期 · 0 ~ 3 个月',
    targetRating: 'Codeforces 1200+',
    summary:
      '无需任何竞赛基础！从 C/C++ 核心语法、时间复杂度分析与 STL 常用容器起步，完成从写得出代码到写得好代码的第一次跨越。',
    topics: ['C++ 语法与快速 I/O', 'STL 容器 (vector/map/set)', '排序与二分答案', '前缀和与差分', '基础贪心与模拟'],
    milestone: '独立完成 150+ 基础题，参加重邮新生程序设计竞赛并斩获首个气球。',
  },
  {
    stage: 'STAGE 02',
    level: 'Lv.2 进阶突破',
    title: '核心算法与经典模型',
    period: '大一下学期 · 3 ~ 9 个月',
    targetRating: 'Codeforces 1600+',
    summary:
      '系统攻克算法竞赛最核心的搜索、动态规划、基础图论与树上问题，建立抽象建模能力，开始在 Codeforces / AtCoder 稳定上分。',
    topics: ['DFS / BFS 与剪枝', '背包与线性 / 区间 DP', '最短路与最小生成树', '并查集与树状数组', '基础数论与组合计数'],
    milestone: '入选校队预备梯队，参加重庆市大学生程序设计竞赛与蓝桥杯、天梯赛。',
  },
  {
    stage: 'STAGE 03',
    level: 'Lv.3 集训冲刺',
    title: '高阶数据结构与专题攻坚',
    period: '寒暑假集训 · 9 ~ 18 个月',
    targetRating: 'Codeforces 1900+',
    summary:
      '进入集训队高强度训练周期，深入掌握高级数据结构、字符串自动机、网络流与数学进阶，并与两位队友组成三人战车开展 5 小时模拟赛。',
    topics: ['线段树 / 平衡树 / 主席树', '树链剖分与点分治', 'KMP / AC自动机 / SAM', '网络流与二分图匹配', '博弈论与概率期望 DP'],
    milestone: '三人组队磨合完成，代表重庆邮电大学出征 ICPC / CCPC 区域赛与邀请赛。',
  },
  {
    stage: 'STAGE 04',
    level: 'Lv.4 巅峰赛场',
    title: '区域赛冲金与薪火传承',
    period: '大三 / 大四 · 赛场与反哺',
    targetRating: 'Codeforces 2100+ / Regional Medal',
    summary:
      '在 5 小时一机三人的极限赛场上稳定发挥、冲刺奖牌；同时作为命题人、讲师与教练助理，为重邮新生出题讲课，传承南山算法精神。',
    topics: ['计算几何与多项式 (FFT/NTT)', '赛场封榜策略与抗压配合', '校赛原创命题与验题', '技术博客与开源 OJ 维护', '保研科研 / 大厂算法面试'],
    milestone: '斩获 ICPC / CCPC 高级别奖项，成为重邮 ACM 协会新一代技术领航者。',
  },
]

export interface HonorItem {
  id: string
  category: 'ICPC' | 'CCPC' | 'CCCC' | 'LANQIAO'
  competition: string
  award: string
  medal: 'gold' | 'silver' | 'bronze'
  season: string
  note: string
}

export const HONORS_LIST: HonorItem[] = [
  {
    id: 'h1',
    category: 'ICPC',
    competition: 'ICPC 国际大学生程序设计竞赛亚洲区域赛',
    award: '区域赛金奖 / 银奖 / 铜奖多项',
    medal: 'gold',
    season: '历年核心战绩',
    note: '重邮集训队持续活跃于沈阳、南京、杭州、成都、昆明等区域赛赛场，屡次刷新校史排名。',
  },
  {
    id: 'h2',
    category: 'CCPC',
    competition: 'CCPC 中国大学生程序设计竞赛',
    award: '分站赛及邀请赛多项金银铜奖',
    medal: 'gold',
    season: '全国高水平赛场',
    note: '在桂林、哈尔滨、重庆、女生专场等赛事中展现稳定解题实力与默契团队配合。',
  },
  {
    id: 'h3',
    category: 'CCCC',
    competition: '中国高校计算机大赛 · 团体程序设计天梯赛',
    award: '全国高校团队一等奖 / 华山论剑组佳绩',
    medal: 'silver',
    season: '团体综合实力',
    note: '依靠深厚的人才梯队厚度，在大型团体对抗赛中稳定位居重庆高校前列。',
  },
  {
    id: 'h4',
    category: 'LANQIAO',
    competition: '蓝桥杯全国软件和信息技术专业人才大赛',
    award: '全国总决赛 C/C++ A组一等奖多项',
    medal: 'silver',
    season: '全校广泛覆盖',
    note: '每年百余名协会及校内同学获省赛一等奖并晋级国赛，掀起校园编程热潮。',
  },
  {
    id: 'h5',
    category: 'ICPC',
    competition: 'ICPC 全国邀请赛 & 重庆市大学生程序设计竞赛',
    award: '冠军 / 多支队伍包揽金奖区',
    medal: 'gold',
    season: '川渝地区标杆',
    note: '与川渝兄弟高校高频切磋交流，多次承办并参与市级高规格程序设计竞赛。',
  },
  {
    id: 'h6',
    category: 'CCPC',
    competition: '重邮校赛 (CQUPT CPC) & 新生程序设计竞赛',
    award: '单场 500+ 校内外选手同台竞技',
    medal: 'bronze',
    season: '品牌校园赛事',
    note: '协会自主命题、独立维护评测环境，打造极具仪式感的线下气球赛场体验。',
  },
]

export interface EventItem {
  badge: string
  title: string
  schedule: string
  location: string
  description: string
}

export const ASSOCIATION_EVENTS: EventItem[] = [
  {
    badge: 'WEEKLY LECTURE',
    title: '周末算法专题公开课',
    schedule: '每周六 / 周日 晚间',
    location: '线上直播 + 线下教室',
    description: '由区域赛获奖队员主讲，覆盖萌新语法入门到高阶算法专题，配套专属练习题单。',
  },
  {
    badge: 'RANKED CONTEST',
    title: '校内排位赛 & CF 团练',
    schedule: '每周常规训练',
    location: 'CQUPT OJ / Codeforces',
    description: '模拟真实 ICPC 赛制与封榜氛围，赛后即时发布文字与视频题解，高效补题。',
  },
  {
    badge: 'ANNUAL EVENT',
    title: '重邮新生赛 & 校级程序设计竞赛',
    schedule: '秋季新生赛 · 春季校赛',
    location: '重庆邮电大学计算机实验中心',
    description: '线下红蓝绿黄各色气球飘扬！全校编程爱好者同场竞技，赢取定制周边与集训队直通名额。',
  },
  {
    badge: 'BOOTCAMP',
    title: '寒暑假 ACM 集训营',
    schedule: '寒假线上 · 暑假留校',
    location: '南山集训室 & 在线平台',
    description: '多校联合训练、三人组队实战与高频复盘，实现算法水平指数级跃升的黄金窗口。',
  },
]

export const JOIN_INFO = {
  qqGroup: '123456789 (示例群号 · 请替换为真实招新群)',
  ojUrl: 'https://acm.cqupt.edu.cn',
  campusLocation: '重庆市南岸区崇文路 2 号 · 重庆邮电大学',
  targetAudience: '面向重庆邮电大学全体本科生及研究生，不限专业、不限基础，热爱编程即可加入！',
  steps: [
    { step: '01', title: '加入招新交流群', desc: '获取新生入门讲义、环境配置指南与公开课通知。' },
    { step: '02', title: '注册 OJ 开始刷题', desc: '完成新生启蒙题单，熟悉在线评测系统与提交规范。' },
    { step: '03', title: '参加新生赛 / 选拔赛', desc: '在真实赛场检验成果，优秀同学可直通校集训队！' },
  ],
}
