/**
 * scripts/lib/dictionaries.mjs (SRP: authoritative cross-region sector/SOC/GB mappings and curated emerging unverified roles).
 * Depends on: nothing (pure static mapping tables).
 * Excludes: network I/O, CSV parsing, and file output.
 */

export const BLS_CATEGORY_TO_SECTOR = {
  'computer-and-information-technology': 'software-data-ai',
  math: 'software-data-ai',
  'business-and-financial': 'finance-business-admin',
  management: 'finance-business-admin',
  'office-and-administrative-support': 'finance-business-admin',
  'arts-and-design': 'media-design-creative',
  'media-and-communication': 'media-design-creative',
  'entertainment-and-sports': 'media-design-creative',
  'architecture-and-engineering': 'science-engineering',
  'life-physical-and-social-science': 'science-engineering',
  legal: 'legal-governance-public',
  'protective-service': 'legal-governance-public',
  military: 'legal-governance-public',
  'community-and-social-service': 'legal-governance-public',
  'education-training-and-library': 'education-training',
  healthcare: 'healthcare-wellness',
  sales: 'sales-hospitality-service',
  'food-preparation-and-serving': 'sales-hospitality-service',
  'personal-care-and-service': 'sales-hospitality-service',
  'transportation-and-material-moving': 'transport-logistics',
  'construction-and-extraction': 'construction-maintenance',
  'installation-maintenance-and-repair': 'construction-maintenance',
  'building-and-grounds-cleaning': 'construction-maintenance',
  production: 'manufacturing-production',
  'farming-fishing-and-forestry': 'agriculture-environment'
};

export const BLS_CATEGORY_ZH = {
  'computer-and-information-technology': '计算机与信息技术',
  math: '数学与数据科学',
  'business-and-financial': '商业与金融',
  management: '企业管理',
  'office-and-administrative-support': '办公与行政支持',
  'arts-and-design': '艺术与设计',
  'media-and-communication': '传媒与传播',
  'entertainment-and-sports': '文娱与体育',
  'architecture-and-engineering': '建筑与工程技术',
  'life-physical-and-social-science': '生命、物理与社会科学',
  legal: '法律与合规',
  'protective-service': '公共安全与防护',
  military: '军事与国防',
  'community-and-social-service': '社区与社会服务',
  'education-training-and-library': '教育、培训与图书情报',
  healthcare: '医疗与健康护理',
  sales: '销售与商业拓展',
  'food-preparation-and-serving': '餐饮制作与服务',
  'personal-care-and-service': '个人护理与生活服务',
  'transportation-and-material-moving': '交通运输与物料搬运',
  'construction-and-extraction': '建筑施工与采掘',
  'installation-maintenance-and-repair': '设备安装、维护与修理',
  'building-and-grounds-cleaning': '楼宇与场地保洁维护',
  production: '工业生产与制造',
  'farming-fishing-and-forestry': '农林牧渔'
};

export const SOC_PREFIX_TO_SECTOR = {
  '11': 'finance-business-admin',
  '13': 'finance-business-admin',
  '15': 'software-data-ai',
  '17': 'science-engineering',
  '19': 'science-engineering',
  '21': 'legal-governance-public',
  '23': 'legal-governance-public',
  '25': 'education-training',
  '27': 'media-design-creative',
  '29': 'healthcare-wellness',
  '31': 'healthcare-wellness',
  '33': 'legal-governance-public',
  '35': 'sales-hospitality-service',
  '37': 'construction-maintenance',
  '39': 'sales-hospitality-service',
  '41': 'sales-hospitality-service',
  '43': 'finance-business-admin',
  '45': 'agriculture-environment',
  '47': 'construction-maintenance',
  '49': 'construction-maintenance',
  '51': 'manufacturing-production',
  '53': 'transport-logistics',
  '55': 'legal-governance-public'
};

export const SOC_PREFIX_ZH = {
  '11': '管理岗位 (SOC 11)',
  '13': '商业与金融运营 (SOC 13)',
  '15': '计算机与数学 (SOC 15)',
  '17': '建筑与工程 (SOC 17)',
  '19': '科研与社会科学 (SOC 19)',
  '21': '社区与社会服务 (SOC 21)',
  '23': '法律职业 (SOC 23)',
  '25': '教育与图书情报 (SOC 25)',
  '27': '艺术、设计、文娱与传媒 (SOC 27)',
  '29': '医疗执业与技术 (SOC 29)',
  '31': '医疗照护支持 (SOC 31)',
  '33': '安保与消防防护 (SOC 33)',
  '35': '餐饮服务 (SOC 35)',
  '37': '清洁与场地维护 (SOC 37)',
  '39': '个人护理与生活服务 (SOC 39)',
  '41': '销售岗位 (SOC 41)',
  '43': '行政与办公支持 (SOC 43)',
  '45': '农林牧渔 (SOC 45)',
  '47': '建筑与采掘 (SOC 47)',
  '49': '安装、维修与保养 (SOC 49)',
  '51': '工业生产制造 (SOC 51)',
  '53': '交通运输与物流 (SOC 53)',
  '55': '军事职业 (SOC 55)'
};

export const SOC_EXACT_TO_SECTOR = {
  '13-1074': 'agriculture-environment'
};

export const CURATED_US_ZH_TITLES = {
  '15-1252': '软件开发工程师',
  '15-1251': '计算机程序员',
  '15-1253': '软件质量保证与测试工程师',
  '15-1254': 'Web 开发工程师',
  '15-1255': 'Web 与数字界面设计师',
  '15-2051': '数据科学家',
  '15-1211': '计算机系统分析师',
  '15-1212': '信息安全分析师',
  '15-1221': '计算机与信息研究科学家',
  '15-1242': '数据库管理员',
  '15-1243': '数据库架构师',
  '15-1244': '网络与计算机系统管理员',
  '13-2011': '会计师与审计师',
  '13-2051': '金融与投资分析师',
  '13-1111': '管理咨询师',
  '13-1161': '市场研究分析师与营销专员',
  '13-1071': '人力资源专员',
  '13-1074': '农业劳务承包商',
  '13-1031': '保险理赔与核损专员',
  '13-2082': '税务筹划员',
  '27-3091': '口译员与笔译员',
  '27-3043': '作家与撰稿人',
  '27-3041': '编辑',
  '27-3042': '技术文档撰写员',
  '27-1024': '平面设计师',
  '27-3023': '新闻分析师与记者',
  '27-3011': '播音员与电台主持人',
  '43-4051': '客户服务代表',
  '43-3011': '账单与催收文员',
  '43-3021': '计费与过账文员',
  '43-3031': '簿记、会计与审计文员',
  '43-4011': '证券与经纪业务文员',
  '43-5053': '邮政分拣与处理机操作员',
  '43-9021': '数据录入员',
  '43-9022': '文字处理与录入专员',
  '43-6014': '行政助理与秘书',
  '41-9041': '电话营销员',
  '23-1011': '律师',
  '23-2011': '律师助理与法律助手',
  '23-1023': '法官与治安法官',
  '29-1141': '注册护士',
  '29-1215': '家庭全科医生',
  '29-1248': '外科医生',
  '29-1051': '药剂师',
  '29-1021': '牙科医生',
  '31-1120': '家庭健康与个人护理员',
  '31-1131': '护理助理',
  '31-1132': '医院护工',
  '31-9094': '医疗转录员',
  '25-2021': '小学教师',
  '25-2031': '中学教师',
  '25-1099': '高校教师',
  '11-1011': '首席执行官 (CEO)',
  '11-3021': '计算机与信息系统经理',
  '11-3031': '财务经理',
  '11-2021': '市场营销经理',
  '17-2051': '土木工程师',
  '17-2141': '机械工程师',
  '17-2071': '电气工程师',
  '17-1011': '建筑师',
  '17-3010': '工程与建筑制图员',
  '19-3093': '历史学家',
  '19-3094': '政治学家',
  '19-4071': '森林与生态保护技术员',
  '25-4031': '图书馆技术与助理人员',
  'library-technicians-and-assistants': '图书馆技术与助理人员',
  '35-9021': '餐厅洗碗工',
  '53-7031': '挖泥船操作员',
  '17-3028': '仪器校准技术员',
  '47-4061': '铁路轨道铺设与维护设备操作员',
  '51-8010': '电厂运行与调度员',
  '51-2023': '机电设备装配工',
  '45-4022': '伐木设备操作员',
  '41-3091': '服务业销售代表',
  '15-2021': '数学家',
  '15-2011': '精算师',
  '47-2181': '屋顶工',
  '47-2152': '管道工与蒸汽管工',
  '47-2111': '电工',
  '47-2031': '木工',
  '47-2061': '建筑施工工人',
  '47-2072': '打桩机操作员',
  '33-2011': '消防员',
  '33-3051': '警察与巡警',
  '35-2014': '餐厅厨师',
  '35-3031': '餐厅服务员',
  '37-2011': '楼宇保洁与勤杂工',
  '49-3023': '汽车维修技师',
  '49-9021': '暖通空调与制冷技师',
  '51-9162': '数控机床程序员 (CNC)',
  '51-4121': '焊工与切割工',
  '53-3032': '重型卡车与牵引车司机',
  '53-2011': '商业航班飞行员'
};

export const EMERGING_UNVERIFIED_OCCUPATIONS = [
  {
    slug: 'global-emerging-ai-agent-orchestrator',
    code: 'EMG-2026-01',
    titleZh: 'AI Agent 编排与工作流工程师',
    titleEn: 'AI Agent Orchestration Engineer',
    sectorId: 'software-data-ai',
    subCategoryZh: '2026 新兴数字职业（暂无权威大典/O*NET 评分）',
    subCategoryEn: '2026 Emerging Digital Role (No Official O*NET/GB Score Yet)',
    summaryZh: '设计、评估与治理多智能体生产工作流。目前主流开源职业数据集（BLS 2024 / 大典 2022）尚未单独收录，开放社区提交可验证实证。',
    summaryEn: 'Designs, evaluates, and governs production multi-agent workflows. Not yet covered in BLS 2024 or China 2022 datasets; open for cited evidence.'
  },
  {
    slug: 'global-emerging-embodied-robotics-teleoperator',
    code: 'EMG-2026-02',
    titleZh: '具身智能遥操作与真机数据采集员',
    titleEn: 'Embodied Robotics Teleoperator & Data Collector',
    sectorId: 'manufacturing-production',
    subCategoryZh: '2026 新兴人机协作职业（待社区提供出处）',
    subCategoryEn: '2026 Emerging Robotics Role (Evidence Pending)',
    summaryZh: '通过遥操作设备采集灵巧手与人形机器人真机示范轨迹。暂无公开替代率统计，欢迎提交行业调研或招聘数据。',
    summaryEn: 'Operates teleoperation rigs to capture real-world manipulation trajectories for robotics training. Awaiting empirical dataset coverage.'
  },
  {
    slug: 'global-emerging-llm-redteam-auditor',
    code: 'EMG-2026-03',
    titleZh: '大模型红队安全与对齐评估师',
    titleEn: 'AI Red-Team & Safety Evaluation Specialist',
    sectorId: 'legal-governance-public',
    subCategoryZh: '2026 新兴治理与安全职业（待核验）',
    subCategoryEn: '2026 Emerging AI Safety & Governance Role (Unverified)',
    summaryZh: '负责基础模型对抗性越狱测试、合规审计与安全基准评测。缺乏独立公开替代率测算，开放社区提交研究依据。',
    summaryEn: 'Conducts adversarial red-teaming, compliance auditing, and safety benchmarking for foundation models. Unscored in baseline datasets.'
  },
  {
    slug: 'global-emerging-low-altitude-drone-ops',
    code: 'EMG-2026-04',
    titleZh: '低空经济无人机航线运营与巡检员',
    titleEn: 'Low-Altitude Drone Fleet & Corridor Operator',
    sectorId: 'transport-logistics',
    subCategoryZh: '2026 新兴低空运营职业（待核验）',
    subCategoryEn: '2026 Emerging Low-Altitude Aviation Role (Unverified)',
    summaryZh: '负责城市物流、电网与农业低空无人机编队调度与应急接管。尚无跨国实证数据集评分，开放提交民航/行业报告。',
    summaryEn: 'Manages urban drone delivery, grid inspection corridors, and exception handovers. Open for civil aviation or empirical workforce citations.'
  },
  {
    slug: 'global-emerging-aigc-provenance-auditor',
    code: 'EMG-2026-05',
    titleZh: 'AIGC 版权溯源与合成内容审计师',
    titleEn: 'AIGC Provenance & Synthetic Media Auditor',
    sectorId: 'media-design-creative',
    subCategoryZh: '2026 新兴内容治理职业（待核验）',
    subCategoryEn: '2026 Emerging Media Governance Role (Unverified)',
    summaryZh: '核验媒体内容 C2PA 水印、训练数据授权链路与深度伪造风险。当前无公开数据集评分，欢迎提交可查证资料。',
    summaryEn: 'Audits C2PA provenance chains, training-data licensing, and synthetic media authenticity. Intentionally unscored until cited evidence arrives.'
  },
  {
    slug: 'global-emerging-ai-compute-cluster-sre',
    code: 'EMG-2026-06',
    titleZh: '智算集群运维与液冷能效调度师',
    titleEn: 'AI Compute Cluster & Liquid-Cooling SRE',
    sectorId: 'construction-maintenance',
    subCategoryZh: '2026 新兴算力基建职业（待核验）',
    subCategoryEn: '2026 Emerging AI Infrastructure Role (Unverified)',
    summaryZh: '兼具现场硬件/液冷机房实操与大规模 GPU 集群故障自愈编排。尚未在标准职业大典中细分评分，等待社区实证。',
    summaryEn: 'Blends hands-on liquid-cooled datacenter maintenance with large-scale GPU fault orchestration. Open for verifiable industry citations.'
  },
  {
    slug: 'global-emerging-aging-home-adaptation',
    code: 'EMG-2026-07',
    titleZh: '居家适老化环境评估与改造师',
    titleEn: 'Aging-in-Place Home Adaptation Specialist',
    sectorId: 'healthcare-wellness',
    subCategoryZh: '2026 新兴银发照护职业（待核验）',
    subCategoryEn: '2026 Emerging Elder-Care Environment Role (Unverified)',
    summaryZh: '结合老年医学评估与现场无障碍施工改造的复合岗位。尚未被主流 AI 暴露指数单独编码，开放提交实证来源。',
    summaryEn: 'Combines geriatric mobility assessment with on-site residential accessibility retrofitting. Not yet independently scored.'
  },
  {
    slug: 'global-emerging-solid-state-battery-tech',
    code: 'EMG-2026-08',
    titleZh: '固态电池中试工艺与电化学检测技师',
    titleEn: 'Solid-State Battery Pilot Process Technician',
    sectorId: 'science-engineering',
    subCategoryZh: '2026 新兴新能源制造职业（待核验）',
    subCategoryEn: '2026 Emerging Energy Storage Role (Unverified)',
    summaryZh: '负责干法电极与固态电解质中试线装调、干燥房实操及失效分析。尚无公开 AI 暴露数据集覆盖，欢迎提交行业依据。',
    summaryEn: 'Operates dry-room pilot lines and electrochemical failure testing for solid-state cells. Open for verifiable empirical submissions.'
  }
];

export function mapChinaMiddleToSector(major, middle, minor, name) {
  if (middle === '4-04') return 'software-data-ai';
  if (
    minor.startsWith('2-02-10') ||
    minor.startsWith('2-02-11') ||
    /软件|大数据|人工智能|区块链|云计算|信息安全|物联网|算法|数字化|计算机/.test(name)
  ) {
    return 'software-data-ai';
  }
  if (['2-06', '4-05', '4-06', '4-07', '3-01', '3-99', '1-06'].includes(middle)) {
    return 'finance-business-admin';
  }
  if (['2-09', '2-10', '4-13'].includes(middle)) return 'media-design-creative';
  if (['2-01', '2-02', '2-03', '2-04', '2-99', '4-08'].includes(middle)) return 'science-engineering';
  if (['1-01', '1-02', '1-03', '1-04', '1-05', '2-07', '3-02', '3-03'].includes(middle) || major === '7') {
    return 'legal-governance-public';
  }
  if (middle === '2-08') return 'education-training';
  if (['2-05', '4-14'].includes(middle)) return 'healthcare-wellness';
  if (['4-01', '4-03', '4-10', '4-99'].includes(middle)) return 'sales-hospitality-service';
  if (['4-02', '6-30'].includes(middle)) return 'transport-logistics';
  if (['6-29', '4-09', '4-11', '4-12', '6-28'].includes(middle)) return 'construction-maintenance';
  if (major === '6') return 'manufacturing-production';
  if (major === '5') return 'agriculture-environment';
  return 'sales-hospitality-service';
}

export function inferBarrierTags({ sectorId, consensusScore, empiricalApplicability, isEmerging }) {
  if (isEmerging) return ['emerging-2026'];
  const tags = [];
  if (consensusScore !== null && consensusScore >= 6.5) tags.push('digital-symbolic');
  if (
    ['construction-maintenance', 'manufacturing-production', 'agriculture-environment', 'transport-logistics'].includes(
      sectorId
    ) ||
    (consensusScore !== null && consensusScore <= 2.5) ||
    (empiricalApplicability !== null && empiricalApplicability <= 0.03)
  ) {
    tags.push('physical-field');
  }
  if (['healthcare-wellness', 'education-training'].includes(sectorId)) tags.push('human-care');
  if (['legal-governance-public', 'healthcare-wellness'].includes(sectorId)) tags.push('regulated-liability');
  return Array.from(new Set(tags));
}
