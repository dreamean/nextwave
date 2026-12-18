/**
 * Taxonomy registry for nextwave (SRP: authoritative tier, sector, and barrier definitions + bilingual labels).
 * Depends on: types.ts.
 * Excludes: runtime state, API calls, or dataset parsing logic.
 */

import type { BarrierTagId, BilingualText, ExposureTierId, SectorId } from './types.js';

export interface TierDefinition {
  id: ExposureTierId;
  code: string;
  scoreRangeLabel: string;
  minScore: number | null;
  maxScore: number | null;
  label: BilingualText;
  shortLabel: BilingualText;
  description: BilingualText;
  /** Accessible high-contrast ink & tinted fill tokens aligned with Civic Timetable palette */
  inkHex: string;
  tintHex: string;
  borderHex: string;
  pattern: 'solid' | 'diagonal' | 'horizontal' | 'dots' | 'grid' | 'dashed';
}

export const EXPOSURE_TIERS: readonly TierDefinition[] = [
  {
    id: 'core-displaced',
    code: 'T5',
    scoreRangeLabel: '8.0 – 10.0',
    minScore: 8.0,
    maxScore: 10.0,
    label: { zh: '高度替代', en: 'Core Displaced' },
    shortLabel: { zh: 'T5 高度替代', en: 'T5 Displaced' },
    description: {
      zh: '核心数字化/规则化产出已高度可由大语言模型与自主 Agent 直接完成',
      en: 'Core digital and rule-bound outputs are largely automatable by LLMs and autonomous agents.'
    },
    inkHex: '#b92b27',
    tintHex: '#fdf2f2',
    borderHex: '#e6b4b2',
    pattern: 'solid'
  },
  {
    id: 'high-restructure',
    code: 'T4',
    scoreRangeLabel: '6.0 – 7.9',
    minScore: 6.0,
    maxScore: 7.99,
    label: { zh: '深度重构', en: 'High Restructure' },
    shortLabel: { zh: 'T4 深度重构', en: 'T4 Restructure' },
    description: {
      zh: '大量起草、检索与分析任务被 AI 接管，初级岗位缩编、工作流加速重构',
      en: 'Substantial drafting, synthesis, and analysis automated; entry-level headcount compresses as workflows shift.'
    },
    inkHex: '#b35309',
    tintHex: '#fef7ed',
    borderHex: '#ecc99c',
    pattern: 'diagonal'
  },
  {
    id: 'hybrid-augmented',
    code: 'T3',
    scoreRangeLabel: '4.0 – 5.9',
    minScore: 4.0,
    maxScore: 5.99,
    label: { zh: '人机协同', en: 'Hybrid Augmented' },
    shortLabel: { zh: 'T3 人机协同', en: 'T3 Augmented' },
    description: {
      zh: 'AI 显著提升文书与工具效率，但复杂决策、责任背书或现场沟通仍由人类主导',
      en: 'AI boosts clerical and analytical speed, while judgment, accountability, or live coordination remain human-led.'
    },
    inkHex: '#7d6608',
    tintHex: '#fbf9ec',
    borderHex: '#dfd39c',
    pattern: 'horizontal'
  },
  {
    id: 'low-exposure',
    code: 'T2',
    scoreRangeLabel: '2.0 – 3.9',
    minScore: 2.0,
    maxScore: 3.99,
    label: { zh: '低暴露', en: 'Low Exposure' },
    shortLabel: { zh: 'T2 低暴露', en: 'T2 Low Risk' },
    description: {
      zh: '高度依赖现场判断、物理环境适应或强人际信任，AI 仅作外围辅助',
      en: 'Anchored in physical contexts, hands-on adaptability, or high-trust human presence; AI stays peripheral.'
    },
    inkHex: '#186a60',
    tintHex: '#eef8f6',
    borderHex: '#a9d5ce',
    pattern: 'dots'
  },
  {
    id: 'irreplaceable',
    code: 'T1',
    scoreRangeLabel: '0.0 – 1.9',
    minScore: 0.0,
    maxScore: 1.99,
    label: { zh: '几乎不可替代', en: 'Irreplaceable Craft' },
    shortLabel: { zh: 'T1 不可替代', en: 'T1 Irreplaceable' },
    description: {
      zh: '非结构化现场施工、精细体力操作、应急抢险或重型设备操控，现阶段难以替代',
      en: 'Unstructured physical environments, fine manual trades, emergency response, or heavy equipment control.'
    },
    inkHex: '#164661',
    tintHex: '#eef5f9',
    borderHex: '#a7c5d6',
    pattern: 'grid'
  },
  {
    id: 'unverified',
    code: 'T0',
    scoreRangeLabel: 'N/A',
    minScore: null,
    maxScore: null,
    label: { zh: '暂无实证 / 待提交', en: 'Unverified Gap' },
    shortLabel: { zh: 'T0 待提交', en: 'T0 Unverified' },
    description: {
      zh: '尚无公开可验证数据集覆盖该职业，不做臆测打分，开放社区提交权威出处',
      en: 'No verified public dataset scores this occupation yet; left intentionally unscored for community evidence.'
    },
    inkHex: '#475569',
    tintHex: '#f1f5f9',
    borderHex: '#cbd5e1',
    pattern: 'dashed'
  }
] as const;

export const TIER_MAP: Record<ExposureTierId, TierDefinition> = Object.fromEntries(
  EXPOSURE_TIERS.map((tier) => [tier.id, tier])
) as Record<ExposureTierId, TierDefinition>;

export interface SectorDefinition {
  id: SectorId;
  code: string;
  label: BilingualText;
  shortLabel: BilingualText;
}

export const SECTORS: readonly SectorDefinition[] = [
  { id: 'software-data-ai', code: 'S01', label: { zh: '软件、数据与人工智能', en: 'Software, Data & AI' }, shortLabel: { zh: '软件与AI', en: 'Software & AI' } },
  { id: 'finance-business-admin', code: 'S02', label: { zh: '金融、商贸与行政办公', en: 'Finance, Business & Admin' }, shortLabel: { zh: '金融与行政', en: 'Finance & Admin' } },
  { id: 'media-design-creative', code: 'S03', label: { zh: '内容出版、艺术与设计', en: 'Media, Publishing & Design' }, shortLabel: { zh: '内容与设计', en: 'Media & Design' } },
  { id: 'science-engineering', code: 'S04', label: { zh: '科学研究与工程技术', en: 'Science & Engineering' }, shortLabel: { zh: '科研与工程', en: 'Science & Eng' } },
  { id: 'legal-governance-public', code: 'S05', label: { zh: '法律、公共治理与安全', en: 'Law, Governance & Safety' }, shortLabel: { zh: '法律与公共', en: 'Law & Public' } },
  { id: 'education-training', code: 'S06', label: { zh: '教育与职业培训', en: 'Education & Training' }, shortLabel: { zh: '教育培训', en: 'Education' } },
  { id: 'healthcare-wellness', code: 'S07', label: { zh: '医疗卫生与健康照护', en: 'Healthcare & Care' }, shortLabel: { zh: '医疗健康', en: 'Healthcare' } },
  { id: 'sales-hospitality-service', code: 'S08', label: { zh: '零售、餐饮与生活服务', en: 'Sales, Hospitality & Service' }, shortLabel: { zh: '零售与服务', en: 'Service & Sales' } },
  { id: 'transport-logistics', code: 'S09', label: { zh: '交通运输与仓储物流', en: 'Transport & Logistics' }, shortLabel: { zh: '交通物流', en: 'Transport' } },
  { id: 'construction-maintenance', code: 'S10', label: { zh: '建筑施工、设施与维修', en: 'Construction, Trades & Repair' }, shortLabel: { zh: '建筑与运维', en: 'Trades & Repair' } },
  { id: 'manufacturing-production', code: 'S11', label: { zh: '工业制造与生产加工', en: 'Manufacturing & Production' }, shortLabel: { zh: '工业制造', en: 'Manufacturing' } },
  { id: 'agriculture-environment', code: 'S12', label: { zh: '农林牧渔与生态资源', en: 'Agriculture, Forestry & Fisheries' }, shortLabel: { zh: '农林牧渔', en: 'Agriculture' } }
] as const;

export const SECTOR_MAP: Record<SectorId, SectorDefinition> = Object.fromEntries(
  SECTORS.map((s) => [s.id, s])
) as Record<SectorId, SectorDefinition>;

export interface BarrierDefinition {
  id: BarrierTagId;
  label: BilingualText;
}

export const BARRIER_TAGS: readonly BarrierDefinition[] = [
  { id: 'digital-symbolic', label: { zh: '纯数字产出', en: 'Digital / Symbolic' } },
  { id: 'physical-field', label: { zh: '现场物理壁垒', en: 'Physical / Field' } },
  { id: 'human-care', label: { zh: '高共情照护', en: 'Human Care' } },
  { id: 'regulated-liability', label: { zh: '法定持证背书', en: 'Regulated Liability' } },
  { id: 'emerging-2026', label: { zh: '新兴待核验', en: 'Emerging Role' } }
] as const;

export const BARRIER_MAP: Record<BarrierTagId, BarrierDefinition> = Object.fromEntries(
  BARRIER_TAGS.map((b) => [b.id, b])
) as Record<BarrierTagId, BarrierDefinition>;
