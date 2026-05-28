/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Department, Specialty, Subject, TeacherSelection, GradeOption } from './types';

export const DEPARTMENTS: Department[] = [
  {
    id: 'common_core',
    name: 'جذع مشترك علوم المادة',
    nameEn: 'Common Core of Matter Sciences',
    color: 'from-amber-500 to-orange-600',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900',
    icon: 'Layers'
  },
  {
    id: 'chemistry',
    name: 'قسم الكيمياء',
    nameEn: 'Department of Chemistry',
    color: 'from-rose-500 to-pink-600',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900',
    icon: 'FlaskConical'
  },
  {
    id: 'math',
    name: 'قسم الرياضيات',
    nameEn: 'Department of Mathematics',
    color: 'from-blue-500 to-indigo-600',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900',
    icon: 'Binary'
  },
  {
    id: 'physics',
    name: 'قسم الفيزياء',
    nameEn: 'Department of Physics',
    color: 'from-emerald-500 to-teal-600',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900',
    icon: 'Atom'
  }
];

export const GRADES: GradeOption[] = [
  { value: 'prof', label: 'أستاذ التعليم العالي (Prof)' },
  { value: 'mca', label: 'أستاذ محاضر أ (MCA)' },
  { value: 'mcb', label: 'أستاذ محاضر ب (MCB)' },
  { value: 'maa', label: 'أستاذ مساعد أ (MAA)' },
  { value: 'mab', label: 'أستاذ مساعد ب (MAB)' }
];

export const SPECIALTIES: Specialty[] = [
  // Common Core
  { id: 'cc_l1', name: 'جذع مشترك علوم المادة - السنة الأولى (L1)', departmentId: 'common_core', level: 'جذع مشترك' },
  
  // Chemistry Department
  { id: 'chem_l2', name: 'ليسانس كيمياء - السنة الثانية (L2)', departmentId: 'chemistry', level: 'ليسانس' },
  { id: 'chem_l3_anal', name: 'ليسانس كيمياء تحليلية - السنة الثالثة (L3)', departmentId: 'chemistry', level: 'ليسانس' },
  { id: 'chem_l3_fond', name: 'ليسانس كيمياء أساسية - السنة الثالثة (L3)', departmentId: 'chemistry', level: 'ليسانس' },
  { id: 'chem_m_nat', name: 'ماستر كيمياء المواد الطبيعية (CSN)', departmentId: 'chemistry', level: 'ماستر' },
  { id: 'chem_m_anal', name: 'ماستر كيمياء تحليلية', departmentId: 'chemistry', level: 'ماستر' },
  { id: 'chem_m_env', name: 'ماستر كيمياء البيئة والمياه', departmentId: 'chemistry', level: 'ماستر' },
  { id: 'chem_m_mat', name: 'ماستر كيمياء المواد', departmentId: 'chemistry', level: 'ماستر' },
  { id: 'chem_m_org', name: 'ماستر كيمياء عضوية', departmentId: 'chemistry', level: 'ماستر' },
  { id: 'chem_m_pharm', name: 'ماستر كيمياء صيدلانية', departmentId: 'chemistry', level: 'ماستر' },

  // Math Department
  { id: 'math_l2', name: 'ليسانس رياضيات - السنة الثانية (L2)', departmentId: 'math', level: 'ليسانس' },
  { id: 'math_l3', name: 'ليسانس رياضيات عامة - السنة الثالثة (L3)', departmentId: 'math', level: 'ليسانس' },

  // Physics Department
  { id: 'phys_l2', name: 'ليسانس فيزياء - السنة الثانية (L2)', departmentId: 'physics', level: 'ليسانس' },
  { id: 'phys_l3_fond', name: 'ليسانس فيزياء أساسية - السنة الثالثة (L3)', departmentId: 'physics', level: 'ليسانس' }
];

export const SUBJECTS: Subject[] = [
  // ==================== Common Core ( علوم المادة ) ====================
  { id: 'sub_cc_phys1', name: 'فيزياء 1 (ميكانيك النقطة المادية)', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_cc_chem1', name: 'كيمياء 1 (بنية المادة وتاريخ الذرة)', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_cc_math1', name: 'رياضيات 1 (تحليل وجبر ميسر)', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_cc_info1', name: 'إعلام آلي وانترنت 1', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_cc_tech', name: 'منهجية العمل العلمي والتقني', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  { id: 'sub_cc_lang1', name: 'مصطلحات فرنسية وإنكليزية علمية', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  
  { id: 'sub_cc_phys2', name: 'فيزياء 2 (كهرباء ومغناطيسية ساكنة)', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_cc_chem2', name: 'كيمياء 2 (ثرموديناميك كيميائي حراري)', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_cc_math2', name: 'رياضيات 2 (تكاملات ومعادلات تفاضلية)', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_cc_tp_phys', name: 'أعمال تطبيقية في الفيزياء العامة', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_cc_tp_chem', name: 'أعمال تطبيقية في الكيمياء العامة', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },

  // ==================== Chemistry Department ====================
  // Licence Year 2 (L2) - S1 & S2
  { id: 'sub_chem_l2_min', name: 'Chimie Minérale (كيمياء معدنية ولاعضوية بنيوية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l2_org1', name: 'Chimie Organique 1 (كيمياء عضوية 1 وآليات التفاعل)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_chem_l2_vib', name: 'Vibrations, Ondes et Optiques (الاهتزازات والامواج والبصريات)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l2_math', name: 'Mathematique appliqué (رياضيات تطبيقية لنظم المادة)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l2_tp_min', name: 'TP Chimie Minérale (أعمال تطبيقية كيمياء معدنية لا عضوية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l2_tp_org1', name: 'TP Chimie Organique 1 (أعمال تطبيقية كيمياء عضوية 1)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l2_num', name: 'Méthodes Numériques (طرق عددية حاسوبية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_l2_prog', name: 'Programmation scientifique (البرمجة العلمية والتقنية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l2_tech1', name: 'Techniques d’Analyse Physico-Chimique I (تقنيات التحليل الفيزيوكيميائي 1)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },

  { id: 'sub_chem_l2_org2', name: 'Chimie organique 2 (كيمياء عضوية مكملة 2)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l2_thermo', name: 'Thermodynamique et cinetique (ثرموديناميك وحركية كيميائية متناسقة)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_chem_l2_anal', name: 'Chimie analytique (كيمياء تحليلية ومعايرة نوعية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l2_quant', name: 'Chimie quantique (مبادئ كيمياء الكم المدارية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l2_tp_anal', name: 'TP Chimie analytique (أعمال تطبيقية كيمياء تحليلية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l2_tp_thermo', name: 'TP thermodynamique et cinetique chimique (أعمال تطبيقية ثرموديناميك وحركية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l2_inorg', name: 'Chimie inorganique (كيمياء غير عضوية متكاملة)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_l2_poo1', name: 'Programmation Orientée Objet 1 (البرمجة شيئية التوجه للمادة)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_l2_tech2', name: 'Technique d’analyse physico chimique II (تقنيات التحليل الفيزيوكيميائي 2)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_l2_env', name: 'Chimie de l’environement (كيمياء البيئة والنظم المائية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // Licence Year 3 - Analytical Chemistry (L3 Anal)
  { id: 'sub_chem_l3a_org3', name: 'Chimie Organique III (كيمياء عضوية 3)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3a_sol', name: 'Thermodynamique des Solutions (ثرموديناميك المحاليل المائية واللامائية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3a_spect', name: 'Spectroscopie Moléculaire (مطيافية جزيئية بنيوية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3a_anal2', name: 'Chimie Analytique II (كيمياء تحليلية متقدمة 2)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_l3a_tp_synth', name: 'TP Synthèse Organique (أعمال تطبيقية اصطناع المواد العضوية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3a_tp_mod', name: 'TP Modélisation Moléculaire (أعمال تطبيقية نمذجة جزيئية حاسوبية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3a_mat', name: 'Chimie des Matériaux (كيمياء المواد وتوصيفها تكنولوجياً)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },

  { id: 'sub_chem_l3a_cryst', name: 'Cristallographie (علم البلورات البنيوية والأشعة السينية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3a_surf', name: 'Chimie des surfaces (كيمياء السطوح والبينيات التحفيزية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3a_quant2', name: 'Chimie quantique II (كيمياء الكم المتقدمة والمدارات الحرة 2)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3a_electro', name: 'Electrochimie (كيمياء كهربائية وتفاعلات الأكسدة والإرجاع)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_l3a_tp_elec', name: 'TP electrochimie (أعمال تطبيقية كيمياء كهربائية قياسية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3a_tp_cryst', name: 'TP cristallographie (أعمال تطبيقية بلورات وبنى أشعة)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3a_bio', name: 'Chimie bio-organique (الأسس الكيميائية العضوية الحيوية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },

  // Licence Year 3 - Fundamental Chemistry (L3 Fond)
  { id: 'sub_chem_l3f_org3', name: 'Chimie Organique III (كيمياء عضوية 3)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3f_sol', name: 'Thermodynamique des Solutions (ثرموديناميك المحاليل الأساسية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3f_spect', name: 'Spectroscopie Moléculaire (مطيافية جزيئية بنيوية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3f_anal2', name: 'Chimie Analytique II (كيمياء تحليلية متقدمة 2)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_l3f_tp_synth', name: 'TP Synthèse Organique (أعمال تطبيقية اصطناع عضوية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3f_tp_mod', name: 'TP Modélisation Moléculaire (أعمال تطبيقية النمذجة الجزيئية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3f_mat', name: 'Chimie des Matériaux (كيمياء المواد العضوية وغير العضوية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },

  { id: 'sub_chem_l3f_cryst', name: 'Cristallographie (علم البلورات بالأشعة السينية والقياس)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3f_surf', name: 'Chimie des surfaces (كيمياء السطوح والبينيات الفيزيوكيميائية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3f_quant2', name: 'Chimie quantique II (كيمياء الكم المستوية والمتقدمة)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3f_electro', name: 'Electrochimie (كيمياء كهربائية قياسية وتطبيقاتها)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_l3f_tp_elec', name: 'TP electrochimie (أعمال تطبيقية الكيمياء الكهربائية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3f_tp_cryst', name: 'TP cristallographie (أعمال تطبيقية البلورات وتماثلها الشكلي)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3f_bio', name: 'Chimie bio-organique (الأسس الكيميائية العضوية الحيوية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },

  // Master: Substances Naturelles (chem_m_nat)
  // S1
  { id: 'sub_chem_mn_s1_tas', name: 'Techniques analytiques séparatives (تقنيات التحليل الفصلية المتقدمة)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mn_s1_cmp', name: 'Chimie des métabolites primaires (كيمياء الأيضات الأولية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mn_s1_coa', name: 'Chimie organique approfondie (كيمياء عضوية معمقة لمشتقات الكربون)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mn_s1_tep', name: 'Techniques d’extraction des produits naturels (تقنيات استخلاص المركبات الطبيعية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mn_s1_tso', name: 'TP Synthèse Organique (أعمال تطبيقية الاصطناع العضوي المتقدم)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mn_s1_tce', name: 'TP Chimie Extractive (أعمال تطبيقية الكيمياء الاستخلاصية والعقاقيرية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mn_s1_tai', name: 'Intelligence artificielle et Machine Learning 1 (الذكاء الاصطناعي وتعلم الآلة 1)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_mn_s1_cv', name: 'Chimie verte (الكيمياء الخضراء والبدائل البيئية الأفقية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_mn_s1_tmm', name: 'Modélisation moléculaire par des logiciels libres (النمذجة الجزيئية بالبرمجيات المفتوحة)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  // S2
  { id: 'sub_chem_mn_s2_msc', name: 'Méthodes spectroscopiques de caractérisation Structurale (مطيافية التوصيف البنيوي للمواد)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mn_s2_cms', name: 'Chimie des métabolites secondaires (كيمياء الأيضات كالثانوية النشطة)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '1h30' },
  { id: 'sub_chem_mn_s2_sms', name: 'Synthèse et modification des substances naturelles (تأصيل واصطناع الجزيئات النباتية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '1h30' },
  { id: 'sub_chem_mn_s2_vmr', name: 'Validation des méthodes d\'analyse quantitatives (صلاحية وتثبيت الطرق المخبرية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '1h30' },
  { id: 'sub_chem_mn_s2_tps', name: 'TP Techniques de séparation et d’analyse (أعمال تطبيقية للفصل والتحليل الكمي)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mn_s2_tpa', name: 'TP Synthèse d’arômes (أعمال تطبيقية اصطناع النكهات والروائح الطبيعية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mn_s2_tai2', name: 'Intelligence artificielle et Machine Learning 1 (الذكاء الاصطناعي مكمل للسداسي الثاني)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_mn_s2_cmp2', name: 'Chimie des matières premières (كيمياء المواد الأولية والجزيئات الفعالة)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_mn_s2_cmo', name: 'Chimie des molécules odorantes (كيمياء جزيئات الروائح العطرية والطيارة)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_mn_s2_bfc', name: 'Bases physico-chimiques de formulations (أسس صياغة المستحضرات التجميلية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // Master: Chimie Analytique (chem_m_anal)
  // S1
  { id: 'sub_chem_ma_s1_ea', name: 'Electrochimie Analytique (الكيمياء الكهربائية التحليلية والنظم القطبية)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_ma_s1_tac', name: 'Techniques d’Analyses Chromatographique (تقنيات التحليلات الكروماتوغرافية القياسية)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_ma_s1_cps', name: 'Chimie-Physique des Surfaces et Interfaces (فيزياء وكيمياء السطوح والبينيات)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_ma_s1_mes', name: 'Multi-équilibres en solution (اتزانات كيميائية متعددة الأطوار)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_ma_s1_pca', name: 'Programmation en chimie analytique (البرمجة والتطبيقات الإحصائية للحساب)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_ma_s1_tpa', name: 'Méthodes d’analyses Chromatographiques (أعمال تطبيقية التحليل الكروماتوغرافي)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_ma_s1_tae', name: 'Applications électrochimiques (أعمال تطبيقية التطبيقات الكهرومغناطيسية والكهربائية)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_ma_s1_iam', name: 'Intelligence artificielle et Machine Learning 1 (الذكاء الاصطناعي وتعلم الآلة 1)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_ma_s1_ale', name: 'Analyses liées à l’environnement (تقنيات التحليل الصديق للبيئة لملوثات المياه)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_ma_s1_sbr', name: 'Synthèse bibliographique et rédaction (التلخيص العلمي وبطاقة رغبات المرجع العلمي)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  // S2
  { id: 'sub_chem_ma_s2_mas', name: 'Méthodes d’analyses spectroscopiques (طرق دقيقة للتحليل الطيفي والامتصاصية)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_ma_s2_cca', name: 'Cinétique chimique avancée (الحركية الكيميائية وحفز النظم المعقدة)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_ma_s2_mcm', name: 'Méthodes cristallographiques et Microscopiques (ميكروسكوبية التبلور والتوصيف الدقيق)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_ma_s2_msa', name: 'Méthodes séparatives avancées (طرق فصل وحجب المركبات العضوية واللاعضوية)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '1h30' },
  { id: 'sub_chem_ma_s2_qva', name: 'Qualifications et validations analytiques (التدقيق الجنائي والبروتوكول التحليلي المخبري)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_ma_s2_tas', name: 'Analyses spectroscopiques (أعمال تطبيقية للتحليلات الطيفية المتقدمة)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_ma_s2_ia2', name: 'Intelligence artificielle et Machine Learning 2 (الذكاء الاصطناعي مكمل السداسي الثاني)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_ma_s2_nm', name: 'Nanomatériaux (المواد النانوتكنولوجية وميكانيزمات التوصيف العلمي)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_ma_s2_els', name: 'Exploration de logiciels libre et open source (استكشاف النظم التحليلية المفتوحة)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },

  // Master: Chimie de l\'eau et environnement (chem_m_env)
  // S1
  { id: 'sub_chem_me_s1_cet', name: 'Chimie de l’eau et traitements physicochimiques (كيمياء المياه والمعالجة الكيماوية والفيزيائية)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_me_s1_eae', name: 'Electrochimie appliquée à l’environnement (كيمياء كهربائية بيئية للتنقية والوقاية)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_me_s1_poa', name: 'Procédés d’oxydation avancée (طرق ومفاعلات الأكسدة المتقدمة للنفايات المائية)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_me_s1_pmd', name: 'Procédés membranaires et dessalement des Eaux (الفصل بالأغشية وتحلية المياه المالحة)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_me_s1_mca', name: 'Méthodes chromatographiques d’analyse (الكروماتوغرافيا الغازية والسائلة للبيئة)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_me_s1_pat', name: 'TP Analyse et traitement des eaux (أعمال تطبيقية شاملة لمعالجة المياه وتنقيتها)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_me_s1_iam', name: 'Intelligence artificielle et Machine Learning 1 (الذكاء الاصطناعي 1 لحساب المؤشرات البيئية)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_me_s1_tee', name: 'TP électrochimie appliquée (أعمال تطبيقية كيمياء كهربائية لتتبع جودة المواد)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_me_s1_emb', name: 'Éléments de microbiologie (مبادئ الميكروبيولوجيا المائية والمجهريات البيئية)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_me_s1_hc', name: 'Hydrochimie (كيمياء النظم المائية والتحلل المائي الطبيعي)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },

  // Master: Chimie des materiaux (chem_m_mat)
  // S1
  { id: 'sub_chem_mm_s1_cs', name: 'Chimie du solide (كيمياء النظم والمواد الصلبة والشبكات البنيوية)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mm_s1_dps', name: 'Diagramme des phases du solide (مخططات التوازن ودرجات تحول المادة الصلبة)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mm_s1_mem', name: 'Méthodes d’élaboration des matériaux 1 (طرق تصميم وهندسة تحضير المواد 1)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mm_s1_tcm', name: 'Techniques de caractérisation des matériaux 1 (تقنيات التوصيف المجهري والبنيوي 1)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mm_s1_tp_mem', name: 'TP Méthodes d’élaboration 1 (أعمال تطبيقية لتحضير العينات وصب المواد 1)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_mm_s1_tp_tcm', name: 'TP Caractérisation 1 (أعمال تطبيقية التوصيف والقياس المجهري للمكونات)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_mm_s1_tp_ai', name: 'Intelligence artificielle & Machine Learning 1 (الذكاء الاصطناعي وتعلم الآلة 1 في تصنيف المواد)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_mm_s1_ppm', name: 'Propriétés physicochimiques des Matériaux (الخصائص والمؤشرات الفيزيواكيميائية الكثيفة)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mm_s1_nn', name: 'Nanosciences et Nanotechnologie (مبادئ العلوم النانوية وصناعة ركائز رقيقة)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_mm_s1_mta', name: 'Méthodes thermiques d’analyse (طرق القياس الطارد للحرارة والامتصاص البيروميتري)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_mm_s1_dvr', name: 'Durabilité, vieillissement et recyclage (ديمومة وتثمين النظم المتصدعة وإعادتها لتناغمها)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },

  // Master: Chimie Organique (chem_m_org)
  // S1
  { id: 'sub_chem_mo_s1_mes', name: 'Mécanismes en Synthèse Organique (آليات الاصطناع العضوي والتفاعل المتناسق)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mo_s1_ch', name: 'Chimie Hétérocyclique (كيمياء المركبات الحلقية غير المتجانسة والتأصيل الكربوني)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mo_s1_ho', name: 'Hétérochimie Organique (كيمياء الذرات المغايرة الفوسفورية والكبريتية)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mo_s1_ts', name: 'Techniques de Séparation (تقنيات فصل واستخلاص المركبات متعددة الأطوار)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mo_s1_tp_so', name: 'TP Synthèse Organique (أعمال تطبيقية تركيب وتحوير المركبات العضوية المتقدمة)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mo_s1_tp_ts', name: 'TP Techniques de Séparation (أعمال تطبيقية الكروماتوغرافيا والمستخلصات الطبيعية)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mo_s1_tp_ia', name: 'Intelligence artificielle & Machine Learning (الذكاء الاصطناعي لحساب توافقات التفاعل)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_mo_s1_cv', name: 'Chimie Verte et Développement Durable (الاستدامة والكيمياء الصديقة للبيئة الخضراء)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_mo_s1_tpa', name: 'Tensioactifs: Propriétés et applications (مخففات التوتر السطحي والأصباغ العضوية في الصناعة)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },

  // Master: Chimie Pharmaceutique (chem_m_pharm)
  // S1
  { id: 'sub_chem_mp_s1_coh', name: 'Chimie organique hétérocyclique (الكيمياء العضوية الحلقية غير المتجانسة وتأثيرها البيولوجي)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mp_s1_msa', name: 'Méthodes spectroscopiques d’analyse (طرق التحليل الطيفي للمشتقات الصيدلانية الكثيفة)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mp_s1_tm', name: 'Technologie des médicaments (تكنولوجيا صياغة الأدوية والصيدلة الجالينوسية البنيوية)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mp_s1_mb', name: 'Molécules bioactives – Méthodes extractions (الجزيئات النشطة بيولوجياً وطرق الاستخلاص العقاقيرية)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mp_s1_bm', name: 'Biochimie – Microbiologie (الكيمياء الحيوية الوظيفية والميكروبيولوجيا الدوائية المخبرية)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mp_s1_tp_ea', name: 'TP Extraction (أعمال تطبيقية تقنيات الاستخلاص والتحليل الصيدلاني المخبري للعينات)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mp_s1_rc', name: 'Réacteurs chimiques et bioréacteurs (المفاعلات الكيميائية وميكانيزم البيرواكتور التخمر الدوائي)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_mp_s1_ml', name: 'Intelligence artificielle & Machine Learning 1 (الذكاء الاصطناعي في توقعات النشاط الدوائي)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },

  // ==================== Mathematics Department ====================
  // Math Year 2 (L2)
  { id: 'sub_math_anal3', name: 'تحليل 3 (متتاليات وسلاسل الدوال المتناسقة)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_alg3', name: 'جبر 3 (فضاءات شعاعية وتطبيقات خطية معمقة)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_prob', name: 'احتمالات وإحصاء تطبيقي وحسابي', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_math_num_anal', name: 'تحليل عددي 1 طرق التقريب المتتالية البنيوية', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  
  // Math Year 3 (L3)
  { id: 'sub_math_measure', name: 'نظرية القياس والتكامل (لوبيق للقياس العام)', specialtyId: 'math_l3', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_complex', name: 'تحليل عقدي ودوال متغير مركب كلاسيكي', specialtyId: 'math_l3', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  
  // ==================== Physics Department ====================
  // Physics Year 2 (L2)
  { id: 'sub_phys_vib', name: 'اهتزازات وأمواج ميكانيكية متناغمة وكلاسيكية', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_thermo_stat', name: 'ترموديناميك وديناميكا الغازات الكثيفة', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  
  // Physics Fundamental (L3 Fond)
  { id: 'sub_phys_quantum1', name: 'ميكانيكا الكم 1 (مفاهيم ومؤثرات وقيم ذاتية)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_nuclear', name: 'فيزياء نووية وجزئيات أولية نشطة', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' }
];

// Official List of Kasdi Merbah University Faculty ( restrict entry to these accounts )
// No three-word system, strictly Name & Surname representing official collegiate roster extracted from PDF
export const OFFICIAL_TEACHERS = [
  // Page 1
  { id: 't_prof_1', name: 'سعيدي مختار', grade: 'prof', email: 'm.saidi@univ-ouargla.dz' },
  { id: 't_prof_2', name: 'حسين دندوقي', grade: 'prof', email: 'h.dandouki@univ-ouargla.dz' },
  { id: 't_prof_3', name: 'حجاج محمد', grade: 'prof', email: 'm.hadjadj@univ-ouargla.dz' },
  { id: 't_prof_4', name: 'ذوادي علي', grade: 'prof', email: 'a.douadi@univ-ouargla.dz' },
  { id: 't_prof_5', name: 'موساوي ياسين', grade: 'prof', email: 'y.moussaoui@univ-ouargla.dz' },
  { id: 't_prof_6', name: 'لزهر بشكي', grade: 'prof', email: 'l.bachki@univ-ouargla.dz' },
  { id: 't_prof_7', name: 'دقموش مسعودة', grade: 'prof', email: 'm.dekmouche@univ-ouargla.dz' },
  { id: 't_prof_8', name: 'رحماني زهور', grade: 'prof', email: 'z.rahmani@univ-ouargla.dz' },
  { id: 't_prof_9', name: 'مسارة ونيسة', grade: 'prof', email: 'w.massara@univ-ouargla.dz' },
  { id: 't_prof_10', name: 'رحيم أم الخير', grade: 'prof', email: 'o.rahim@univ-ouargla.dz' },
  { id: 't_prof_11', name: 'بالفار محمد الأخضر', grade: 'prof', email: 'm.belfar@univ-ouargla.dz' },
  { id: 't_prof_12', name: 'عطية سالم', grade: 'prof', email: 's.attia@univ-ouargla.dz' },
  { id: 't_prof_13', name: 'زاوي منال', grade: 'prof', email: 'm.zaoui@univ-ouargla.dz' },
  { id: 't_prof_14', name: 'عبد القادر حاج سعيد', grade: 'prof', email: 'a.hadjsaid@univ-ouargla.dz' },
  { id: 't_mca_15', name: 'بن منين عبد القادر', grade: 'mca', email: 'a.benmenine@univ-ouargla.dz' },
  { id: 't_mca_16', name: 'زغدي سعد', grade: 'mca', email: 's.zeghdi@univ-ouargla.dz' },
  { id: 't_mca_17', name: 'هادف الدراجي', grade: 'mca', email: 'd.hadef@univ-ouargla.dz' },
  { id: 't_mca_18', name: 'علاوي مسعودة', grade: 'mca', email: 'm.allaoui@univ-ouargla.dz' },
  { id: 't_mca_19', name: 'زخرّي لويزة', grade: 'mca', email: 'l.zekri@univ-ouargla.dz' },
  { id: 't_mca_20', name: 'حمادة جميلة', grade: 'mca', email: 'dj.hamada@univ-ouargla.dz' },
  { id: 't_mca_21', name: 'مصطفى بن علي', grade: 'mca', email: 'm.benali@univ-ouargla.dz' },
  { id: 't_mca_22', name: 'مخلفي طارق', grade: 'mca', email: 't.mekhelfi@univ-ouargla.dz' },
  { id: 't_mca_23', name: 'نجيمي محمد السعيد', grade: 'mca', email: 'm.nadjimi@univ-ouargla.dz' },
  { id: 't_mca_24', name: 'علاوي عبد الفتاح', grade: 'mca', email: 'a.allaoui@univ-ouargla.dz' },
  { id: 't_mca_25', name: 'خضرة مقدم', grade: 'mca', email: 'm.khadra@univ-ouargla.dz' },
  { id: 't_mca_26', name: 'زروقي حياة', grade: 'mca', email: 'h.zarouki@univ-ouargla.dz' },
  { id: 't_mca_27', name: 'مزوز ميهوب', grade: 'mca', email: 'm.mezouz@univ-ouargla.dz' },
  { id: 't_mca_28', name: 'شاوش خولة', grade: 'mca', email: 'kh.chaouche@univ-ouargla.dz' },

  // Page 2
  { id: 't_maa_29', name: 'سعيدات مصطفى', grade: 'maa', email: 'm.saidat@univ-ouargla.dz' },
  { id: 't_prof_30', name: 'بلخير دادة موسى', grade: 'prof', email: 'd.belkhir@univ-ouargla.dz' },
  { id: 't_prof_31', name: 'خلفاوي فتحي', grade: 'prof', email: 'f.khalfawi@univ-ouargla.dz' },
  { id: 't_prof_32', name: 'بوقطاية حمزة', grade: 'prof', email: 'h.bougataia@univ-ouargla.dz' },
  { id: 't_prof_33', name: 'بوكراع اعمر', grade: 'prof', email: 'a.boukraa@univ-ouargla.dz' },
  { id: 't_prof_34', name: 'شيحي إسماعيل', grade: 'prof', email: 'i.chihi@univ-ouargla.dz' },
  { id: 't_prof_35', name: 'غرياني رشيد', grade: 'prof', email: 'r.gheriani@univ-ouargla.dz' },
  { id: 't_prof_36', name: 'بوغالي سليمان', grade: 'prof', email: 's.boughali@univ-ouargla.dz' },
  { id: 't_prof_37', name: 'بشكي جمال', grade: 'prof', email: 'dj.bachki@univ-ouargla.dz' },
  { id: 't_prof_38', name: 'دويس السعيد', grade: 'prof', email: 's.douis@univ-ouargla.dz' },
  { id: 't_prof_39', name: 'ستو نور الدين', grade: 'prof', email: 'n.settou@univ-ouargla.dz' },
  { id: 't_prof_40', name: 'بابا حني أم الخير', grade: 'prof', email: 'o.babaheni@univ-ouargla.dz' },
  { id: 't_prof_41', name: 'شهرة ثورية', grade: 'prof', email: 'th.chohra@univ-ouargla.dz' },
  { id: 't_prof_42', name: 'بن الزائر هجرية', grade: 'prof', email: 'h.benelzair@univ-ouargla.dz' },
  { id: 't_prof_43', name: 'محمدي لزهر', grade: 'prof', email: 'l.mohammedi@univ-ouargla.dz' },
  { id: 't_prof_44', name: 'خوجة الأمين', grade: 'prof', email: 'a.khouidja@univ-ouargla.dz' },
  { id: 't_prof_45', name: 'بن مبروك لزهر', grade: 'prof', email: 'l.benmabrouk@univ-ouargla.dz' },
  { id: 't_prof_46', name: 'كمال الدين عيادي', grade: 'prof', email: 'k.ayadi@univ-ouargla.dz' },
  { id: 't_prof_47', name: 'معريف ياسين', grade: 'prof', email: 'y.maarif@univ-ouargla.dz' },
  { id: 't_prof_48', name: 'بلعكروم كريمة', grade: 'prof', email: 'k.belakroum@univ-ouargla.dz' },
  { id: 't_mcb_49', name: 'محسن حسين', grade: 'mcb', email: 'h.mohsen@univ-ouargla.dz' },
  { id: 't_mcb_50', name: 'عاشوري عبد الرحيم', grade: 'mcb', email: 'a.achouri@univ-ouargla.dz' },
  { id: 't_mcb_51', name: 'بن طويلة عمر', grade: 'mcb', email: 'o.benmouila@univ-ouargla.dz' },
  { id: 't_mcb_52', name: 'قريشة سليمة', grade: 'mcb', email: 's.kricha@univ-ouargla.dz' },
  { id: 't_mcb_53', name: 'بالحاج محمد مصطفى', grade: 'mcb', email: 'm.belhadj@univ-ouargla.dz' },
  { id: 't_mcb_54', name: 'سوداني محمد البار', grade: 'mcb', email: 'm.soudani@univ-ouargla.dz' },
  { id: 't_mcb_55', name: 'تليلي صالح', grade: 'mcb', email: 's.tlili@univ-ouargla.dz' },
  { id: 't_mcb_56', name: 'سفيان بن حميدة', grade: 'mcb', email: 's.benhamida@univ-ouargla.dz' },

  // Page 3
  { id: 't_mcb_57', name: 'آمال نعام', grade: 'mcb', email: 'a.naam@univ-ouargla.dz' },
  { id: 't_mcb_58', name: 'بوراوي حازم', grade: 'mcb', email: 'h.bouraoui@univ-ouargla.dz' },
  { id: 't_mcb_59', name: 'بالغيثار الحاج بالبشير', grade: 'mcb', email: 'b.balbshir@univ-ouargla.dz' },
  { id: 't_mcb_60', name: 'عطوي محمد', grade: 'mcb', email: 'm.atoui@univ-ouargla.dz' },
  { id: 't_mcb_61', name: 'زهية عياط', grade: 'mcb', email: 'z.ayat@univ-ouargla.dz' },
  { id: 't_mcb_62', name: 'خوجة السبتي', grade: 'mcb', email: 's.khouidja@univ-ouargla.dz' },
  { id: 't_mcb_63', name: 'بن بلقاسم خلف الله', grade: 'mcb', email: 'kh.benbelkacem@univ-ouargla.dz' },
  { id: 't_mcb_64', name: 'فقيه عبد العالي', grade: 'mcb', email: 'a.fekih@univ-ouargla.dz' },
  { id: 't_mcb_65', name: 'نويوه بلسم', grade: 'mcb', email: 'b.nouioua@univ-ouargla.dz' },
  { id: 't_mcb_66', name: 'منصري عبد المالك', grade: 'mcb', email: 'a.mansouri@univ-ouargla.dz' },
  { id: 't_mcb_67', name: 'زندي أسماء', grade: 'mcb', email: 'a.zendi@univ-ouargla.dz' },
  { id: 't_mcb_68', name: 'حسين إيمان', grade: 'mcb', email: 'i.hocine@univ-ouargla.dz' },
  { id: 't_mcb_69', name: 'لمقدم سومية', grade: 'mcb', email: 's.lemokadem@univ-ouargla.dz' },
  { id: 't_mcb_70', name: 'خياري ليلى', grade: 'mcb', email: 'l.khiari@univ-ouargla.dz' },
  { id: 't_mcb_71', name: 'تحتة محمد', grade: 'mcb', email: 'm.tahta@univ-ouargla.dz' },
  { id: 't_maa_72', name: 'الزين عبد الله', grade: 'maa', email: 'a.zine@univ-ouargla.dz' },
  { id: 't_maa_73', name: 'بن زاهي يوسف', grade: 'maa', email: 'y.benzahi@univ-ouargla.dz' },
  { id: 't_maa_74', name: 'بوعنان رابح', grade: 'maa', email: 'r.bouanan@univ-ouargla.dz' },
  { id: 't_maa_75', name: 'دريد مصطفى', grade: 'maa', email: 'm.derid@univ-ouargla.dz' },
  { id: 't_maa_76', name: 'خليفة صالحي', grade: 'maa', email: 's.khelifa@univ-ouargla.dz' },
  { id: 't_mab_77', name: 'بوستة لخضر', grade: 'mab', email: 'l.boussetta@univ-ouargla.dz' },
  { id: 't_mab_78', name: 'محمد الخامس تيجاني', grade: 'mab', email: 'kh.tidjani@univ-ouargla.dz' },
  { id: 't_prof_79', name: 'شاشة أحمد جمال', grade: 'prof', email: 'a.chacha@univ-ouargla.dz' },
  { id: 't_prof_80', name: 'مفلاح مبروك', grade: 'prof', email: 'm.meflah@univ-ouargla.dz' },
  { id: 't_prof_81', name: 'مرابط إسماعيل', grade: 'prof', email: 'i.morabet@univ-ouargla.dz' },
  { id: 't_mca_82', name: 'قرفي عمارة', grade: 'mca', email: 'a.guerfi@univ-ouargla.dz' },
  { id: 't_mca_83', name: 'سعيد محمد السعيد', grade: 'mca', email: 'ms.said@univ-ouargla.dz' },
  { id: 't_mca_84', name: 'غزال عبد الرزاق', grade: 'mca', email: 'a.ghazal@univ-ouargla.dz' },

  // Page 4
  { id: 't_mcb_85', name: 'بن السايح عبد الله', grade: 'mcb', email: 'a.benelsayeh@univ-ouargla.dz' },
  { id: 't_mcb_86', name: 'قربوصة ياسين', grade: 'mcb', email: 'y.garboussa@univ-ouargla.dz' },
  { id: 't_mca_87', name: 'أعمارة عبد القادر', grade: 'mca', email: 'a.amara@univ-ouargla.dz' },
  { id: 't_mcb_88', name: 'بادية سليم', grade: 'mcb', email: 's.badia@univ-ouargla.dz' },
  { id: 't_mcb_89', name: 'طلاب ابراهيم', grade: 'mcb', email: 'i.taleb@univ-ouargla.dz' },
  { id: 't_mcb_90', name: 'مزابية محمد الهادي', grade: 'mcb', email: 'h.mzabia@univ-ouargla.dz' },
  { id: 't_mcb_91', name: 'قويدري محمد', grade: 'mcb', email: 'm.kouidri@univ-ouargla.dz' },
  { id: 't_mcb_92', name: 'جلول زيان', grade: 'mcb', email: 'z.djelloul@univ-ouargla.dz' },
  { id: 't_mcb_93', name: 'عسيلة مصطفى', grade: 'mcb', email: 'm.assila@univ-ouargla.dz' },
  { id: 't_mcb_94', name: 'بوعاد عيسى', grade: 'mcb', email: 'i.bouad@univ-ouargla.dz' },
  { id: 't_mcb_95', name: 'باحيو محمد الأمين', grade: 'mcb', email: 'm.bahio@univ-ouargla.dz' },
  { id: 't_mcb_96', name: 'مدي فطيمة', grade: 'mcb', email: 'f.meddi@univ-ouargla.dz' },
  { id: 't_mcb_97', name: 'كليش كلثوم', grade: 'mcb', email: 'k.kelich@univ-ouargla.dz' },
  { id: 't_mcb_98', name: 'هيشار صليحة', grade: 'mcb', email: 's.hichar@univ-ouargla.dz' },
  { id: 't_mcb_99', name: 'ميطو إبراهيم', grade: 'mcb', email: 'i.mitou@univ-ouargla.dz' },
  { id: 't_mcb_100', name: 'راضية بن إبراهيم', grade: 'mcb', email: 'r.benibrahim@univ-ouargla.dz' },
  { id: 't_mcb_101', name: 'مصطفى عبد الوهاب صويلح', grade: 'mcb', email: 'm.souilah@univ-ouargla.dz' },
  { id: 't_mcb_102', name: 'عمرية حنان', grade: 'mcb', email: 'h.omria@univ-ouargla.dz' },
  { id: 't_mcb_103', name: 'الصادق عثماني', grade: 'mcb', email: 'o.essadek@univ-ouargla.dz' },
  { id: 't_maa_104', name: 'قطي محمد', grade: 'maa', email: 'm.kotti@univ-ouargla.dz' },
  { id: 't_maa_105', name: 'عمير بلخير', grade: 'maa', email: 'b.amir@univ-ouargla.dz' },
  { id: 't_maa_106', name: 'منسول ابراهيم', grade: 'maa', email: 'i.mansoul@univ-ouargla.dz' },
  { id: 't_mab_107', name: 'بن موسى محمد الطيب', grade: 'mab', email: 'm.benmoussa@univ-ouargla.dz' },
  { id: 't_mcb_108', name: 'ريحانة رزاق بعرة', grade: 'mcb', email: 'r.rezag@univ-ouargla.dz' },
  { id: 't_mcb_109', name: 'حواء طبيب', grade: 'mcb', email: 'h.tabib@univ-ouargla.dz' },
  { id: 't_mab_110', name: 'جمعة مسعودي', grade: 'mab', email: 'm.djouma@univ-ouargla.dz' },
  { id: 't_maa_111', name: 'بوعزيز مفيدة', grade: 'maa', email: 'm.bouaziz@univ-ouargla.dz' },
  { id: 't_maa_112', name: 'إلياس لشهب', grade: 'maa', email: 'i.lacheheb@univ-ouargla.dz' }
];

// Prepopulated selections matching workload constraints (cleared to be absolutely empty by default)
export const PREPOPULATED_SELECTIONS: TeacherSelection[] = [];
