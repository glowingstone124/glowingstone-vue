import type { OpenSourceProject } from '@/types/blog';

export const projects: OpenSourceProject[] = [
  {
    owner: 'glowingstone124',
    repo: 'lamp-vm',
    url: 'https://github.com/glowingstone124/lamp-vm',
    role: 'Founder',
    roleLabel: '发起者',
    featured: true,
    archived: false,
    description: 'Lamp VM is a 32-bit RISC-like VM project designed for educational usage.',
    descriptionZh: '面向教学用途的 32 位类 RISC 虚拟机项目。',
    language: 'C',
    stars: 11,
    forks: 1,
    homepage: '',
    tags: ['C', 'RISC', 'Virtual Machine', '32-bit'],
  },
  {
    owner: 'KasugaLibGroup',
    repo: 'KasugaLibNext',
    url: 'https://github.com/KasugaLibGroup/KasugaLibNext',
    role: 'Contributor',
    roleLabel: '贡献者',
    featured: true,
    archived: false,
    description:
      'A brand-new modding framework which supporting data-generation, rendering, modeling and many other utilities.',
    descriptionZh: '全新的 Minecraft 模组开发框架，支持数据生成、渲染、建模等多种实用工具。',
    language: 'Java',
    stars: 15,
    forks: 12,
    homepage: 'https://kasugalibgroup.github.io/KasugaLib-Documentation/',
    homepageLabel: '文档',
    tags: ['Java', 'Minecraft', 'Modding Framework', 'Rendering'],
  },
  {
    owner: 'glowingstone124',
    repo: 'QAPI3',
    url: 'https://github.com/glowingstone124/QAPI3',
    role: 'Founder',
    roleLabel: '发起者',
    featured: true,
    archived: false,
    description: 'new version of QAPI3. Not only for QuantumOriginal.',
    descriptionZh: '新一代 QAPI3 后端接口与核心服务框架，不止面向 QuantumOriginal。',
    language: 'Kotlin',
    stars: 4,
    forks: 1,
    homepage: '',
    tags: ['Kotlin', 'Backend', 'API', 'QuantumOriginal'],
  },
  {
    owner: 'glowingstone124',
    repo: 'QPlugin-Survival2',
    url: 'https://github.com/glowingstone124/QPlugin-Survival2',
    role: 'Founder',
    roleLabel: '发起者',
    featured: true,
    archived: false,
    description: 'A new version of QuantumPlugin.',
    descriptionZh: '新一代 QuantumPlugin 生存服插件实现。',
    language: 'Kotlin',
    stars: 1,
    forks: 1,
    homepage: '',
    tags: ['Kotlin', 'Minecraft', 'Survival', 'Plugin'],
  },
  {
    owner: 'glowingstone124',
    repo: 'Octans',
    url: 'https://github.com/glowingstone124/Octans',
    role: 'Founder',
    roleLabel: '发起者',
    featured: true,
    archived: false,
    description: 'A kernel implementation for Polaris ISA.',
    descriptionZh: '面向 Polaris ISA 指令集架构的操作系统内核实现。',
    language: 'C',
    stars: 0,
    forks: 0,
    homepage: '',
    tags: ['C', 'Kernel', 'OS', 'Polaris ISA'],
  },
  {
    owner: 'glowingstone124',
    repo: 'mnemos',
    url: 'https://github.com/glowingstone124/mnemos',
    role: 'Founder',
    roleLabel: '发起者',
    featured: true,
    archived: false,
    description: '',
    descriptionZh: 'QuantumOriginal 生态下的轻量级、高性能纯本地文档索引与知识检索服务（RAG Engine）。',
    language: 'Rust',
    stars: 0,
    forks: 0,
    homepage: '',
    tags: ['Rust', 'RAG', 'Search', 'Index'],
  },
  {
    owner: 'glowingstone124',
    repo: 'KataomoIO',
    url: 'https://github.com/glowingstone124/KataomoIO',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: false,
    description: 'A io_uring like IO in kotlin.',
    descriptionZh: 'Kotlin 实现的类 io_uring 异步 IO 模型。',
    language: 'Kotlin',
    stars: 4,
    forks: 0,
    homepage: '',
    tags: ['Kotlin', 'io_uring', 'Async IO'],
  },
  {
    owner: 'glowingstone124',
    repo: 'Orin',
    url: 'https://github.com/glowingstone124/Orin',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: false,
    description: "HLAB's CI/CD tool.",
    descriptionZh: 'HLAB 与 Quantum Original 服务端自动化 CI/CD 引擎工具。',
    language: 'Kotlin',
    stars: 1,
    forks: 0,
    homepage: '',
    tags: ['Kotlin', 'CI/CD', 'Automation'],
  },
  {
    owner: 'glowingstone124',
    repo: 'Orin-WebUI',
    url: 'https://github.com/glowingstone124/Orin-WebUI',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: false,
    description: '',
    descriptionZh: '专为 Orin 自动化 CI/CD 引擎打造的现代 WebUI 控制台。',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    homepage: '',
    tags: ['TypeScript', 'WebUI', 'CI/CD'],
  },
  {
    owner: 'glowingstone124',
    repo: 'SimpleEventBus',
    url: 'https://github.com/glowingstone124/SimpleEventBus',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: false,
    description: 'a simple implementation of EventBus, only for study propose.',
    descriptionZh: '用于学习与研究目的的轻量级 EventBus 实现。',
    language: 'Kotlin',
    stars: 3,
    forks: 0,
    homepage: '',
    tags: ['Kotlin', 'EventBus', 'Architecture'],
  },
  {
    owner: 'glowingstone124',
    repo: 'lamp-userspace',
    url: 'https://github.com/glowingstone124/lamp-userspace',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: false,
    description: 'Some user-space programs designed for Octans Kernel.',
    descriptionZh: '为 Octans 内核设计的用户态程序集合。',
    language: 'C',
    stars: 2,
    forks: 0,
    homepage: '',
    tags: ['C', 'Userspace', 'Octans'],
  },
  {
    owner: 'glowingstone124',
    repo: 'QPlugin-Velocity',
    url: 'https://github.com/glowingstone124/QPlugin-Velocity',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: false,
    description: 'Qplugin service running on Velocity proxy.',
    descriptionZh: '运行在 Velocity 代理端上的 QPlugin 服务插件。',
    language: 'Kotlin',
    stars: 0,
    forks: 0,
    homepage: '',
    tags: ['Kotlin', 'Velocity', 'Minecraft'],
  },
  {
    owner: 'glowingstone124',
    repo: 'glowingstone-vue',
    url: 'https://github.com/glowingstone124/glowingstone-vue',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: false,
    description: '',
    descriptionZh: '基于 React 19、TypeScript 与 Material Design 3 构建的个人博客源码（本站）。',
    language: 'TypeScript',
    stars: 2,
    forks: 0,
    homepage: 'https://glowingstone-vue.vercel.app',
    tags: ['React 19', 'TypeScript', 'Material 3', 'Blog'],
  },
  {
    owner: 'glowingstone124',
    repo: 'QCommunity-Web',
    url: 'https://github.com/glowingstone124/QCommunity-Web',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: false,
    description: '',
    descriptionZh: '基于 Vue 3 + Vite 的 QHub / QCommunity 社区前端。',
    language: 'Vue',
    stars: 1,
    forks: 1,
    homepage: 'https://q-community-web.vercel.app',
    tags: ['Vue', 'Vite', 'Community'],
  },
  {
    owner: 'glowingstone124',
    repo: 'QCommunity4',
    url: 'https://github.com/glowingstone124/QCommunity4',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: false,
    description: '',
    descriptionZh: 'QCommunity / QOapp 社区前端主仓库。',
    language: 'JavaScript',
    stars: 1,
    forks: 0,
    homepage: 'https://q-community4.vercel.app',
    tags: ['JavaScript', 'Web', 'QCommunity'],
  },
  {
    owner: 'glowingstone124',
    repo: 'QuantumOriginal-Assets',
    url: 'https://github.com/glowingstone124/QuantumOriginal-Assets',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: false,
    description: "Repository for QuantumOriginal-Assets' frontend.",
    descriptionZh: 'QuantumOriginal 静态资源服务前端仓库。',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    homepage: '',
    tags: ['JavaScript', 'Frontend', 'Assets'],
  },
  {
    owner: 'glowingstone124',
    repo: 'CustomMapGenerator',
    url: 'https://github.com/glowingstone124/CustomMapGenerator',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: false,
    description: '',
    descriptionZh: '基于 Kotlin 实现的自定义地图生成器。',
    language: 'Kotlin',
    stars: 0,
    forks: 0,
    homepage: '',
    tags: ['Kotlin', 'Generator', 'Map'],
  },
  {
    owner: 'glowingstone124',
    repo: 'PerlinNoise',
    url: 'https://github.com/glowingstone124/PerlinNoise',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: false,
    description: 'A simple perlin noise implementation in Kotlin.',
    descriptionZh: '使用 Kotlin 实现的简洁柏林噪声（Perlin Noise）算法库。',
    language: 'Kotlin',
    stars: 0,
    forks: 0,
    homepage: '',
    tags: ['Kotlin', 'Perlin Noise', 'Algorithm'],
  },
  {
    owner: 'glowingstone124',
    repo: 'Pic-Generator',
    url: 'https://github.com/glowingstone124/Pic-Generator',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: false,
    description: 'A XML-PIC generator using Kotlin.',
    descriptionZh: '使用 Kotlin 编写的 XML-PIC 图像生成工具。',
    language: 'Kotlin',
    stars: 0,
    forks: 0,
    homepage: '',
    tags: ['Kotlin', 'XML', 'Image'],
  },
  {
    owner: 'glowingstone124',
    repo: 'SciBot-Website',
    url: 'https://github.com/glowingstone124/SciBot-Website',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: false,
    description: '',
    descriptionZh: '基于 OneBot 协议的 SciBot 项目官网与使用文档。',
    language: 'HTML',
    stars: 0,
    forks: 0,
    homepage: 'https://sci-bot-website.vercel.app',
    tags: ['HTML', 'OneBot', 'Website'],
  },
  {
    owner: 'glowingstone124',
    repo: 'Dark-Gray',
    url: 'https://github.com/glowingstone124/Dark-Gray',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: false,
    description: 'A simple web start page with original H5/CSS and common JS.',
    descriptionZh: '使用原生 HTML/CSS/JS 编写的极简浏览器起始页。',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    homepage: 'https://dark-gray-five.vercel.app',
    tags: ['JavaScript', 'HTML/CSS', 'Start Page'],
  },
  {
    owner: 'glowingstone124',
    repo: 'lampvm-toolchain',
    url: 'https://github.com/glowingstone124/lampvm-toolchain',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: true,
    description: 'Toolchain for lampvm project.',
    descriptionZh: 'Lamp VM 配套编译与开发工具链。',
    language: 'Rust',
    stars: 0,
    forks: 0,
    homepage: '',
    tags: ['Rust', 'Toolchain', 'Compiler'],
  },
  {
    owner: 'glowingstone124',
    repo: 'QOWebsite',
    url: 'https://github.com/glowingstone124/QOWebsite',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: true,
    description: "Quantum Original's latest website. Opensource.",
    descriptionZh: 'Quantum Original 开源官方网站。',
    language: 'Vue',
    stars: 1,
    forks: 1,
    homepage: '',
    tags: ['Vue', 'Website', 'QuantumOriginal'],
  },
  {
    owner: 'glowingstone124',
    repo: 'QPlugin-Creative2',
    url: 'https://github.com/glowingstone124/QPlugin-Creative2',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: true,
    description: 'Quantum Plugin for creative server.',
    descriptionZh: '面向创造服的 Quantum Plugin 插件实现。',
    language: 'Java',
    stars: 1,
    forks: 0,
    homepage: '',
    tags: ['Java', 'Minecraft', 'Creative'],
  },
  {
    owner: 'glowingstone124',
    repo: 'GoCi',
    url: 'https://github.com/glowingstone124/GoCi',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: true,
    description: 'A CI/CD tool works with Github Webhook written in GoLang.',
    descriptionZh: '使用 Go 编写、基于 GitHub Webhook 的轻量级 CI/CD 工具。',
    language: 'Go',
    stars: 0,
    forks: 0,
    homepage: '',
    tags: ['Go', 'CI/CD', 'Webhook'],
  },
  {
    owner: 'glowingstone124',
    repo: 'QPlugin-Survival',
    url: 'https://github.com/glowingstone124/QPlugin-Survival',
    role: 'Founder',
    roleLabel: '发起者',
    featured: false,
    archived: true,
    description: 'QPlugin for Survival server.',
    descriptionZh: '初代 Quantum Plugin 生存服插件。',
    language: 'Java',
    stars: 0,
    forks: 0,
    homepage: '',
    tags: ['Java', 'Minecraft', 'Survival'],
  },
];

interface CachedRepoEntry {
  stargazers_count?: number;
  forks_count?: number;
  language?: string | null;
  description?: string | null;
  homepage?: string | null;
  archived?: boolean;
}

interface CachePayload {
  ts: number;
  map: Record<string, CachedRepoEntry>;
}

const CACHE_KEY = 'glowingstone_github_stats_v1';
const CACHE_TTL_MS = 10 * 60 * 1000;
let memoryCache: CachePayload | null = null;

function mergeRepoData(item: OpenSourceProject, data?: CachedRepoEntry): OpenSourceProject {
  if (!data) return item;
  return {
    ...item,
    stars: typeof data.stargazers_count === 'number' ? data.stargazers_count : item.stars,
    forks: typeof data.forks_count === 'number' ? data.forks_count : item.forks,
    language: data.language || item.language,
    description: data.description || item.description,
    homepage: data.homepage || item.homepage,
    archived: typeof data.archived === 'boolean' ? data.archived : item.archived,
  };
}

function readCachedMap(): Record<string, CachedRepoEntry> | null {
  if (memoryCache && Date.now() - memoryCache.ts < CACHE_TTL_MS) {
    return memoryCache.map;
  }
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachePayload;
    if (parsed && Date.now() - parsed.ts < CACHE_TTL_MS && parsed.map) {
      memoryCache = parsed;
      return parsed.map;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function writeCachedMap(map: Record<string, CachedRepoEntry>): void {
  const payload: CachePayload = { ts: Date.now(), map };
  memoryCache = payload;
  try {
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage errors
  }
}

export async function withLiveStats(
  list: OpenSourceProject[],
  signal?: AbortSignal,
): Promise<OpenSourceProject[]> {
  const cachedMap = readCachedMap();
  if (cachedMap) {
    return list.map((item) =>
      mergeRepoData(item, cachedMap[`${item.owner}/${item.repo}`.toLowerCase()]),
    );
  }

  const repoMap: Record<string, CachedRepoEntry> = {};

  try {
    const userRes = await fetch(
      'https://api.github.com/users/glowingstone124/repos?per_page=100',
      { signal },
    );
    if (userRes.ok) {
      const repos = (await userRes.json()) as Array<CachedRepoEntry & { full_name?: string }>;
      if (Array.isArray(repos)) {
        for (const r of repos) {
          if (r?.full_name) {
            repoMap[r.full_name.toLowerCase()] = {
              stargazers_count: r.stargazers_count,
              forks_count: r.forks_count,
              language: r.language,
              description: r.description,
              homepage: r.homepage,
              archived: r.archived,
            };
          }
        }
      }
    }
  } catch {
    // keep fallback data
  }

  const externalRepos = list.filter((item) => item.owner !== 'glowingstone124');
  await Promise.all(
    externalRepos.map(async (item) => {
      try {
        const res = await fetch(`https://api.github.com/repos/${item.owner}/${item.repo}`, {
          signal,
        });
        if (!res.ok) return;
        const data = (await res.json()) as CachedRepoEntry;
        repoMap[`${item.owner}/${item.repo}`.toLowerCase()] = {
          stargazers_count: data.stargazers_count,
          forks_count: data.forks_count,
          language: data.language,
          description: data.description,
          homepage: data.homepage,
          archived: data.archived,
        };
      } catch {
        // keep fallback data
      }
    }),
  );

  if (Object.keys(repoMap).length > 0) {
    writeCachedMap(repoMap);
  }

  return list.map((item) =>
    mergeRepoData(item, repoMap[`${item.owner}/${item.repo}`.toLowerCase()]),
  );
}
