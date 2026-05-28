/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { DepartmentId, SessionType, Subject, TeacherSelection } from '../types';
import { DEPARTMENTS, SPECIALTIES, GRADES, OFFICIAL_TEACHERS } from '../data';
import { 
  User, Mail, ArrowRight, ArrowLeft, Plus, Trash2, 
  MapPin, Atom, Binary, FlaskConical, Layers, AlertCircle,
  CheckCircle2, HelpCircle, Save, BookOpen, Clock, CalendarDays, KeyRound, CheckCircle, ShieldAlert, Phone, FileSignature,
  Lock, Unlock, Award, History, RefreshCw
} from 'lucide-react';

interface InteractiveFormProps {
  selections: TeacherSelection[];
  onAddSelection: (newSelections: Omit<TeacherSelection, 'id' | 'createdAt'>[]) => void;
  onSuccess: (summary: { name: string, count: number }) => void;
  subjects: Subject[];
}

interface QueuedItem {
  id: string; // temp id
  departmentId: DepartmentId;
  specialtyId: string;
  subjectId: string;
  sessionTypes: SessionType[];
  sessionCounts: { [key in SessionType]?: number }; // Specific session quantity tracking
  notes?: string;
  priority: number;
}

export default function InteractiveForm({ selections, onAddSelection, onSuccess, subjects }: InteractiveFormProps) {
  // Custom Modal Alert State
  const [customModalAlert, setCustomModalAlert] = useState<{
    title: string;
    message: string;
    type: 'error' | 'warning' | 'success';
    onConfirm?: () => void;
    showCancel?: boolean;
    confirmText?: string;
    cancelText?: string;
  } | null>(null);

  const showAlert = (
    title: string,
    message: string,
    type: 'error' | 'warning' | 'success' = 'warning',
    onConfirm?: () => void,
    showCancel = false,
    confirmText = 'حسناً',
    cancelText = 'إلغاء'
  ) => {
    setCustomModalAlert({ title, message, type, onConfirm, showCancel, confirmText, cancelText });
  };

  // Consent checkbox state
  const [isConsentChecked, setIsConsentChecked] = useState(false);

  // Step-based layout
  // Step 1: Teacher Profile
  // Step 2: Choose Subjects & Formats (Multi-item Bucket list)
  // Step 3: Final confirmation
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Profile State
  const [selectedTeacherId, setSelectedTeacherId] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [teacherEmail, setTeacherEmail] = useState('');
  const [teacherPhone, setTeacherPhone] = useState('');
  const [teacherGrade, setTeacherGrade] = useState('mca'); // Default to MCA
  const [notes, setNotes] = useState('');

  // Subject Builder Component State
  const [selectedDept, setSelectedDept] = useState<DepartmentId>('common_core');
  const [selectedSpec, setSelectedSpec] = useState('');
  const [selectedCategoryType, setSelectedCategoryType] = useState<'fondamentale' | 'other'>('fondamentale');
  const [selectedSemesterTab, setSelectedSemesterTab] = useState<'all' | 'S1' | 'S2'>('all'); // Filter subjects by semester
  const [selectedSubj, setSelectedSubj] = useState('');
  const [sessionTypes, setSessionTypes] = useState<SessionType[]>([]);
  const [sessionCountsMap, setSessionCountsMap] = useState<{ [key in SessionType]: number }>({
    cours: 1,
    td: 1,
    tp: 1
  });

  // Queued Subjects
  const [queuedItems, setQueuedItems] = useState<QueuedItem[]>([]);

  // Errors validation
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Backup detection state for restoring last submission
  const [hasBackup, setHasBackup] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('last_submitted_draft_v6');
      return !!saved;
    } catch (_) {
      return false;
    }
  });

  // Load draft on mount
  React.useEffect(() => {
    try {
      const savedDraft = localStorage.getItem('interactive_form_draft_v6');
      if (savedDraft) {
        const draft = JSON.parse(savedDraft);
        if (draft.selectedTeacherId) setSelectedTeacherId(draft.selectedTeacherId);
        if (draft.teacherName) setTeacherName(draft.teacherName);
        if (draft.teacherEmail) setTeacherEmail(draft.teacherEmail);
        if (draft.teacherPhone) setTeacherPhone(draft.teacherPhone);
        if (draft.teacherGrade) setTeacherGrade(draft.teacherGrade);
        if (draft.notes) setNotes(draft.notes);
        if (draft.queuedItems && Array.isArray(draft.queuedItems)) {
          setQueuedItems(draft.queuedItems);
        }
        if (draft.selectedDept) setSelectedDept(draft.selectedDept);
        if (draft.selectedSpec) setSelectedSpec(draft.selectedSpec);
        if (draft.step) setStep(draft.step);
      }
    } catch (e) {
      console.error('Error loading interactive form draft:', e);
    }
  }, []);

  // Save active draft whenever changes happen
  React.useEffect(() => {
    try {
      const draftObj = {
        step,
        selectedTeacherId,
        teacherName,
        teacherEmail,
        teacherPhone,
        teacherGrade,
        notes,
        queuedItems,
        selectedDept,
        selectedSpec
      };
      localStorage.setItem('interactive_form_draft_v6', JSON.stringify(draftObj));
    } catch (e) {
      console.error('Error saving interactive form draft:', e);
    }
  }, [
    step,
    selectedTeacherId,
    teacherName,
    teacherEmail,
    teacherPhone,
    teacherGrade,
    notes,
    queuedItems,
    selectedDept,
    selectedSpec
  ]);

  const handleRestoreBackup = () => {
    try {
      const savedDraft = localStorage.getItem('last_submitted_draft_v6');
      if (savedDraft) {
        const draft = JSON.parse(savedDraft);
        if (draft.selectedTeacherId) setSelectedTeacherId(draft.selectedTeacherId);
        if (draft.teacherName) setTeacherName(draft.teacherName);
        if (draft.teacherEmail) setTeacherEmail(draft.teacherEmail);
        if (draft.teacherPhone) setTeacherPhone(draft.teacherPhone);
        if (draft.teacherGrade) setTeacherGrade(draft.teacherGrade);
        if (draft.notes) setNotes(draft.notes);
        if (draft.queuedItems && Array.isArray(draft.queuedItems)) {
          setQueuedItems(draft.queuedItems);
        }
        if (draft.selectedDept) setSelectedDept(draft.selectedDept);
        if (draft.selectedSpec) setSelectedSpec(draft.selectedSpec);
        if (draft.step) setStep(draft.step);
        
        showAlert(
          'تمت استعادة بطاقتك بنجاح! 🎉',
          'تم استرجاع جميع الرغبات المدخلة وتفاصيل ملفك التعريفي من آخر إرسال بسلام. يمكنك الآن تعديلها، مراجعتها، أو التوجه المباشر للطباعة دون فقدان أي بيان.',
          'success'
        );
      }
    } catch (e) {
      console.error('Error restoring backup draft:', e);
    }
  };

  // Reset Specialty when Department changes, with auto-selecting the first available specialty in that department
  const handleDepartmentChange = (deptId: DepartmentId) => {
    setSelectedDept(deptId);
    setSelectedSemesterTab('all'); // Reset semester filter
    const availableSpecs = SPECIALTIES.filter(s => s.departmentId === deptId);
    if (availableSpecs.length > 0) {
      setSelectedSpec(availableSpecs[0].id);
      
      // Default category tab to fundamentals
      setSelectedCategoryType('fondamentale');
      const specId = availableSpecs[0].id;
      const allForSpec = subjects.filter(sub => sub.specialtyId === specId);
      const fundamentalSubjs = allForSpec.filter(s => s.category === 'fondamentale');
      
      if (fundamentalSubjs.length > 0) {
        setSelectedSubj(fundamentalSubjs[0].id);
        setSessionTypes([fundamentalSubjs[0].allowedTypes[0]]);
      } else {
        setSelectedCategoryType('other');
        if (allForSpec.length > 0) {
          setSelectedSubj(allForSpec[0].id);
          setSessionTypes([allForSpec[0].allowedTypes[0]]);
        } else {
          setSelectedSubj('');
          setSessionTypes([]);
        }
      }
    } else {
      setSelectedSpec('');
      setSelectedSubj('');
      setSessionTypes([]);
    }
  };

  const handleSpecialtyChange = (specId: string) => {
    setSelectedSpec(specId);
    setSelectedSemesterTab('all'); // Reset semester filter
    
    // Default category tab to fundamentals
    setSelectedCategoryType('fondamentale');
    const allForSpec = subjects.filter(sub => sub.specialtyId === specId);
    const fundamentalSubjs = allForSpec.filter(s => s.category === 'fondamentale');
    
    if (fundamentalSubjs.length > 0) {
      setSelectedSubj(fundamentalSubjs[0].id);
      setSessionTypes([fundamentalSubjs[0].allowedTypes[0]]);
    } else {
      setSelectedCategoryType('other');
      if (allForSpec.length > 0) {
        setSelectedSubj(allForSpec[0].id);
        setSessionTypes([allForSpec[0].allowedTypes[0]]);
      } else {
        setSelectedSubj('');
        setSessionTypes([]);
      }
    }
  };

  const handleSubjectChange = (subjId: string) => {
    setSelectedSubj(subjId);
    const subj = subjects.find(s => s.id === subjId);
    if (subj) {
      // Auto-set the first allowed type
      setSessionTypes([subj.allowedTypes[0]]);
    } else {
      setSessionTypes([]);
    }
  };

  // Filter lists based on selections
  const filteredSpecialties = useMemo(() => {
    return SPECIALTIES.filter(s => s.departmentId === selectedDept);
  }, [selectedDept]);

  const filteredSubjects = useMemo(() => {
    return subjects.filter(s => s.specialtyId === selectedSpec);
  }, [selectedSpec, subjects]);

  const activeSubjectInfo = useMemo(() => {
    return subjects.find(s => s.id === selectedSubj);
  }, [selectedSubj, subjects]);

  const existingClaimsForSubject = useMemo(() => {
    if (!selectedSubj) return [];
    return (selections || []).filter(s => s.subjectId === selectedSubj);
  }, [selectedSubj, selections]);

  // Dynamically compute the total session counts loaded per semester (S1 and S2)
  const { s1Count, s2Count } = useMemo(() => {
    let s1 = 0;
    let s2 = 0;
    queuedItems.forEach(item => {
      const sub = subjects.find(s => s.id === item.subjectId);
      if (sub) {
        const isS1 = sub.semester.includes('الأول') || sub.semester.includes('S1');
        const counts = (item.sessionCounts || {}) as Record<string, number>;
        const countValues = Object.values(counts).reduce((sum, val) => sum + (val || 0), 0);
        if (isS1) {
          s1 += countValues;
        } else {
          s2 += countValues;
        }
      }
    });
    return { s1Count: s1, s2Count: s2 };
  }, [queuedItems]);

  // Check if all slots of basic (fondamentale) subjects in the selected specialty are already completely booked
  const areAllBasicSubjectsFullyBooked = useMemo(() => {
    if (!selectedSpec) return false;

    // 1. Find all basic (fondamentale) subjects in this specialty/level
    const basicSubjects = subjects.filter(
      s => s.specialtyId === selectedSpec && s.category === 'fondamentale'
    );

    if (basicSubjects.length === 0) {
      // If there are no basic subjects at all in this specialty, then the restriction translates to true
      return true;
    }

    // 2. For each basic subject, look at its allowedTypes (e.g., cours, td, tp)
    // We want to see if there is ANY allowedType in ANY basic subject that has NOT been claimed yet.
    // A session type for a subject is "claimed" if any teacher selection in selections (excluding active queued draft) contains it.
    for (const sub of basicSubjects) {
      for (const reqType of sub.allowedTypes) {
        // Find if any teacher in the system has selected this subject with this session type
        const isClaimed = (selections || []).some(
          sel => sel.subjectId === sub.id && sel.sessionTypes.includes(reqType)
        );

        // If even one required session type of variable basic subject is NOT claimed,
        // then there is still an available basic course slot!
        if (!isClaimed) {
          return false;
        }
      }
    }

    // If we checked all allowed types for all basic subjects and ALL are claimed, then they are completely booked!
    return true;
  }, [selectedSpec, subjects, selections]);

  // Check if teacher has selected at least one fundamental subject in their current queued items
  const hasSelectedFundamentalSubject = useMemo(() => {
    return queuedItems.some(item => {
      const sub = subjects.find(s => s.id === item.subjectId);
      return sub?.category === 'fondamentale';
    });
  }, [queuedItems, subjects]);

  // Check if there are any fundamental subjects at all in this specialty
  const specialtyHasFundamentalSubjects = useMemo(() => {
    return subjects.some(s => s.specialtyId === selectedSpec && s.category === 'fondamentale');
  }, [selectedSpec, subjects]);

  // Decides whether the teacher is allowed to select from Methodological/Discovery/Transversal categories
  const isOtherCategoriesUnlocked = useMemo(() => {
    return hasSelectedFundamentalSubject || areAllBasicSubjectsFullyBooked || !specialtyHasFundamentalSubjects;
  }, [hasSelectedFundamentalSubject, areAllBasicSubjectsFullyBooked, specialtyHasFundamentalSubjects]);

  // Categorize or filter subjects depending on the active tab in Step 2
  const displayedSubjects = useMemo(() => {
    let allForSpec = subjects.filter(s => s.specialtyId === selectedSpec);
    if (selectedSemesterTab === 'S1') {
      allForSpec = allForSpec.filter(s => s.semester.includes('الأول') || s.semester.includes('S1'));
    } else if (selectedSemesterTab === 'S2') {
      allForSpec = allForSpec.filter(s => s.semester.includes('الثاني') || s.semester.includes('S2'));
    }

    if (selectedCategoryType === 'fondamentale') {
      return allForSpec.filter(s => s.category === 'fondamentale');
    } else {
      return allForSpec.filter(s => s.category !== 'fondamentale');
    }
  }, [selectedSpec, subjects, selectedCategoryType, selectedSemesterTab]);

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'fondamentale': return 'مادة أساسية (Fondamentale)';
      case 'methodologie': return 'مادة منهجية (Méthodologique)';
      case 'decouvert': return 'مادة استكشافية (Découverte)';
      case 'transversal': return 'مادة أفقية (Transversale)';
      default: return cat;
    }
  };

  const changeCategoryTab = (catType: 'fondamentale' | 'other') => {
    if (catType === 'other' && !isOtherCategoriesUnlocked) {
      showAlert(
        'تنبيه بيداغوجي ومطابقة لقوانين الكلية ⚠️',
        'يجب عليك أولاً اختيار مادة أساسية واحدة على الأقل من "المواد الأساسية" (Fondamentale) وإضافتها إلى قائمة رغباتك أدناه.\n\n💡 ملاحظة: تفرض الكلية هذا التنظيم لمجابهة عزوف الأساتذة عن المقاييس الأساسية وتأمين تأطيرها بالتساوي.',
        'warning'
      );
      return;
    }
    setSelectedCategoryType(catType);
    let allForSpec = subjects.filter(s => s.specialtyId === selectedSpec);
    if (selectedSemesterTab === 'S1') {
      allForSpec = allForSpec.filter(s => s.semester.includes('الأول') || s.semester.includes('S1'));
    } else if (selectedSemesterTab === 'S2') {
      allForSpec = allForSpec.filter(s => s.semester.includes('الثاني') || s.semester.includes('S2'));
    }

    const matches = catType === 'fondamentale'
      ? allForSpec.filter(s => s.category === 'fondamentale')
      : allForSpec.filter(s => s.category !== 'fondamentale');
    
    if (matches.length > 0) {
      setSelectedSubj(matches[0].id);
      setSessionTypes([matches[0].allowedTypes[0]]);
    } else {
      setSelectedSubj('');
      setSessionTypes([]);
    }
  };

  const changeSemesterTab = (sem: 'all' | 'S1' | 'S2') => {
    setSelectedSemesterTab(sem);
    let allForSpec = subjects.filter(s => s.specialtyId === selectedSpec);
    if (sem === 'S1') {
      allForSpec = allForSpec.filter(s => s.semester.includes('الأول') || s.semester.includes('S1'));
    } else if (sem === 'S2') {
      allForSpec = allForSpec.filter(s => s.semester.includes('الثاني') || s.semester.includes('S2'));
    }

    const matches = selectedCategoryType === 'fondamentale'
      ? allForSpec.filter(s => s.category === 'fondamentale')
      : allForSpec.filter(s => s.category !== 'fondamentale');

    if (matches.length > 0) {
      setSelectedSubj(matches[0].id);
      setSessionTypes([matches[0].allowedTypes[0]]);
    } else {
      setSelectedSubj('');
      setSessionTypes([]);
    }
  };

  // Profile Validation (Step 1 -> 2)
  const validateProfile = () => {
    const errs: { [key: string]: string } = {};
    if (!selectedTeacherId) {
      errs.teacherId = 'يرجى تحديد اسمك الأكاديمي أولاً للتأكد من هوية الأساتذة المصرح لهم كلياً بالكلية.';
    }
    if (!teacherName.trim()) {
      errs.name = 'يرجى إكمال تحديد الاسم واللقب والتدقيق الإداري مسبقاً.';
    }
    
    // Mandate professional email entry manually
    if (!teacherEmail.trim()) {
      errs.email = 'البريد الإلكتروني الأكاديمي المهني مطلوب إجبارياً للتحقق من هوية صاحب الطلب.';
    } else if (!teacherEmail.trim().toLowerCase().endsWith('@univ-ouargla.dz')) {
      errs.email = 'يجب أن يكون البريد الإلكتروني الأكاديمي رسمياً تابعاً لجامعة ورقلة وينتهي بالامتداد الموثق @univ-ouargla.dz';
    }

    // Mandate contact mobile phone number manually
    if (!teacherPhone.trim()) {
      errs.phone = 'رقم الهاتف مطلوب إجبارياً لتسهيل تنسيق وتواصل رئيس القسم معكم بشكل فوري ومباشر.';
    } else if (!/^(05|06|07|03)[0-9]{8}$/.test(teacherPhone.trim().replace(/\s/g, ''))) {
      errs.phone = 'يرجى إدخال رقم هاتف جزائري صحيح مكون من 10 أرقام (مثال: 0661234567).';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Add Item to Queue
  const addItemToQueue = () => {
    if (!selectedSubj) {
      showAlert('تنبيه ⚠️', 'الرجاء اختيار المادة المقررة تدريسها أولاً.', 'warning');
      return;
    }
    if (sessionTypes.length === 0) {
      showAlert('تنبيه ⚠️', 'يجب تحديد نوع واحد في الأقل من الحصص المدروسة (Cours, TD, TP).', 'warning');
      return;
    }

    const activeSub = subjects.find(s => s.id === selectedSubj);
    if (!activeSub) return;

    // Enforce Rule: First choice must be core/fundamental, unless all fundamental slots are already fully booked
    if (queuedItems.length === 0 && activeSub.category !== 'fondamentale' && !areAllBasicSubjectsFullyBooked) {
      showAlert(
        'إملاء بيداغوجي إجباري من الكليّة ⚠️',
        'يجب أن تختار أول مادة علمية من "المواد الأساسية" (Fondamentale) إجباراً في الرغبة الأولى (الرتبة ١)، ثم يمكنك إلحاق بقية المواد المنهجية أو الاستكشافية تالياً.\n\n💡 ملاحظة: يتم إلغاء وتجاوز هذا التنبيه تلقائياً فقط ريثما يتم حجز جميع حصص المقاييس الأساسية للمستوى والتخصص الحالي بالكامل من طرف زملائك الأساتذة.',
        'warning'
      );
      return;
    }

    // Check if already exists in Queue
    if (queuedItems.some(item => item.subjectId === selectedSubj)) {
      showAlert('مقياس مضاف مسبقاً ⚠️', 'لقد قمت بإضافة هذا المقياس مسبقاً لرغباتك الحالية. يمكنك تعديله أو حذفه من القائمة أدناه.', 'warning');
      return;
    }

    // Prepare session counts mapping based on checkboxes
    const counts: { [key in SessionType]?: number } = {};
    sessionTypes.forEach(t => {
      counts[t] = sessionCountsMap[t] || 1;
    });

    const totalNewSessions = Object.values(counts).reduce((a, b) => a + (b || 0), 0);
    const isS1 = activeSub.semester.includes('الأول') || activeSub.semester.includes('S1');

    // Quota buffer boundary limits checking
    if (isS1 && (s1Count + totalNewSessions > 6)) {
      showAlert(
        'عبء زائد للسداسي الأول ⚠️',
        `لا يمكنك إضافة ${totalNewSessions} حصص لهذا المقياس لأن سقف السداسي هو 6 حصص (9.0 ساعات قانونية). لديك حالياً ${s1Count}/6 حصص.`,
        'warning'
      );
      return;
    }
    if (!isS1 && (s2Count + totalNewSessions > 6)) {
      showAlert(
        'عبء زائد للسداسي الثاني ⚠️',
        `لا يمكنك إضافة ${totalNewSessions} حصص لهذا المقياس لأن سقف السداسي هو 6 حصص (9.0 ساعات قانونية). لديك حالياً ${s2Count}/6 حصص.`,
        'warning'
      );
      return;
    }

    const newItem: QueuedItem = {
      id: Math.random().toString(36).substr(2, 9),
      departmentId: selectedDept,
      specialtyId: selectedSpec,
      subjectId: selectedSubj,
      sessionTypes: [...sessionTypes],
      sessionCounts: counts,
      priority: queuedItems.length + 1
    };

    setQueuedItems([...queuedItems, newItem]);
    
    // Select another subject or give message feedback
    // Find next subject in list for convenience
    const currentIndex = displayedSubjects.findIndex(s => s.id === selectedSubj);
    if (currentIndex !== -1 && currentIndex + 1 < displayedSubjects.length) {
      const nextSubj = displayedSubjects[currentIndex + 1];
      setSelectedSubj(nextSubj.id);
      setSessionTypes([nextSubj.allowedTypes[0]]);
    }
  };

  // Remove Item from queue
  const removeItemFromQueue = (id: string) => {
    const updated = queuedItems.filter(item => item.id !== id).map((item, index) => ({
      ...item,
      priority: index + 1
    }));
    setQueuedItems(updated);
  };

  const handleSessionTypeToggle = (type: SessionType) => {
    if (sessionTypes.includes(type)) {
      setSessionTypes(sessionTypes.filter(t => t !== type));
    } else {
      setSessionTypes([...sessionTypes, type]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (queuedItems.length === 0) {
      showAlert('بطاقة فارغة ⚠️', 'الرجاء إضافة مقياس واحد على الأقل لبطاقة رغباتك قبل تأكيد الإرسال.', 'warning');
      return;
    }

    // Secondary validation double-checking core rules
    const firstSub = subjects.find(s => s.id === queuedItems[0]?.subjectId);
    if (!firstSub || (firstSub.category !== 'fondamentale' && !areAllBasicSubjectsFullyBooked)) {
      showAlert(
        'خطأ بيداغوجي ومخالفة لقوانين الكليّة ⚠️',
        'يجب أن تكون الرغبة الأولى المضافة هي مادة أساسية (Fondamentale) إجباراً لتوجيه النصاب البيداغوجي لك ولزملائك بالكلية.\n\n💡 ملاحظة: يتم إلغاء وتجاوز هذا الشرط تلقائياً فقط ريثما يتم حجز جميع حصص المقاييس الأساسية للمستوى الحالي بالكامل من طرف زملائك الأساتذة.',
        'error'
      );
      return;
    }

    if (s1Count !== 6 || s2Count !== 6) {
      showAlert(
        'نصاب التدريس غير تام ⚠️',
        `لتثبيت وإرسال رغباتك، يجب أن تعبئ الرغبات بـ 6 حصص على الأقل (وإجمالي 6 حصص بالضبط) لكل من السداسي الأول والسداسي الثاني. حصصك الآن كالتالي:\n- السداسي الأول: ${s1Count}/6 حصص\n- السداسي الثاني: ${s2Count}/6  حصص.`,
        'warning'
      );
      return;
    }

    if (!isConsentChecked) {
      showAlert(
        'موافقة مطلوبة 📑',
        'يرجى قراءة وإقرار خانة الموافقة والالتزام بالقوانين البيداغوجية أسفل الصفحة قبل تفعيل وإرسال بطاقة الرغبات.',
        'warning'
      );
      return;
    }

    // Show Custom Confirm Modal Dialogue
    showAlert(
      'تأكيد إرسال بطاقة رغباتك رسمياً 🔔',
      `أستاذ ${teacherName}، هل أنت متأكد من تثبيت وإرسال بطاقة رغباتك البيداغوجية الحالية المكونة من ${queuedItems.length} مقاييس؟\n\nعند التأكيد الخالي من العقبات، تصل بطاقتك مباشرة إلى رئيس القسم وتصبح مسجلة رسمياً بالكلية وتُحتسب ضمن الشواغر البيداغوجية المعتمدة فوراً بمصداقية عالية.`,
      'success',
      () => {
        // Format new selections to pass up
        const selectionsToSave = queuedItems.map(item => ({
          teacherName,
          teacherEmail,
          teacherPhone,
          teacherGrade,
          departmentId: item.departmentId,
          specialtyId: item.specialtyId,
          subjectId: item.subjectId,
          sessionTypes: item.sessionTypes,
          sessionCounts: item.sessionCounts,
          academicYear: "2026/2027",
          notes: notes.trim() ? notes : undefined
        }));

        onAddSelection(selectionsToSave);

        onSuccess({ name: teacherName, count: queuedItems.length });

        // Backup the submitted draft so they can restore it in one click if they wish
        try {
          const backupObj = {
            selectedTeacherId,
            teacherName,
            teacherEmail,
            teacherPhone,
            teacherGrade,
            notes,
            queuedItems,
            selectedDept,
            selectedSpec,
            step: 3 // Restores to confirmation step
          };
          localStorage.setItem('last_submitted_draft_v6', JSON.stringify(backupObj));
          setHasBackup(true);
        } catch (e) {
          console.error('Error saving backup draft on submit:', e);
        }

        // Reset form states
        setQueuedItems([]);
        setTeacherName('');
        setTeacherEmail('');
        setTeacherPhone('');
        setNotes('');
        setSelectedTeacherId('');
        setIsConsentChecked(false);
        setStep(1);
      },
      true, // Show Cancel Button
      'نعم، أرسل الآن ورسمياً', // Confirm text
      'تراجع وعدل' // Cancel text
    );
  };

  // Helper translations for session type
  const formatSessionLabel = (type: SessionType) => {
    switch (type) {
      case 'cours': return 'محاضرة (Cours)';
      case 'td': return 'أعمال توجيهية (TD)';
      case 'tp': return 'أعمال تطبيقية (TP)';
    }
  };

  // Helper Department label
  const getDeptBadgeClass = (id: DepartmentId) => {
    switch (id) {
      case 'common_core': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'math': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'physics': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'chemistry': return 'bg-rose-100 text-rose-800 border-rose-200';
    }
  };

  const getDeptIcon = (id: DepartmentId) => {
    switch (id) {
      case 'common_core': return <Layers className="w-4 h-4" />;
      case 'math': return <Binary className="w-4 h-4" />;
      case 'physics': return <Atom className="w-4 h-4" />;
      case 'chemistry': return <FlaskConical className="w-4 h-4" />;
    }
  };

  // Initialize specialty on first rendering of Step 2 if not selected
  React.useEffect(() => {
    if (step === 2 && !selectedSpec) {
      handleDepartmentChange(selectedDept);
    }
  }, [step]);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden" dir="rtl">
      
      {/* Step Indicator Header */}
      <div className="bg-slate-50 border-b border-gray-100 px-6 py-4 flex justify-between items-center flex-wrap gap-2">
        <div className="text-right">
          <h2 className="text-base font-bold text-gray-850 font-sans flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-emerald-600" />
            <span>تسجيل وتعبئة بطاقة الرغبات البيداغوجية</span>
          </h2>
          <span className="text-xs text-slate-400 block mt-0.5">اتبع الخطوات المنهجية لتثبيت اختياراتك</span>
        </div>
        
        {/* Step circles */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-500'}`}>١</span>
            <span className={`text-xs ${step === 1 ? 'font-bold text-slate-800' : 'text-gray-400'}`}>الملف التعريفي</span>
          </div>
          <div className="h-0.5 w-6 bg-slate-200" />
          <div className="flex items-center gap-1.5">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-500'}`}>٢</span>
            <span className={`text-xs ${step === 2 ? 'font-bold text-slate-800' : 'text-gray-400'}`}>انتقاء المواد</span>
          </div>
          <div className="h-0.5 w-6 bg-slate-200" />
          <div className="flex items-center gap-1.5">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 3 ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-500'}`}>٣</span>
            <span className={`text-xs ${step === 3 ? 'font-bold text-slate-800' : 'text-gray-400'}`}>التأكيد الإداري</span>
          </div>
        </div>
      </div>

      {/* Main Form content */}
      <div className="p-6">
        
        {/* STEP 1: Teacher Profile */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="bg-emerald-50 text-emerald-800 text-xs p-3.5 rounded-xl border border-emerald-100 leading-relaxed font-sans flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <span>👋 مرحباً بأفاضل أساتذة كلية الرياضيات وعلوم المادة لجامعة ورقلة! الشروع في تحديد حصص ورغبات المقاييس يستلزم التحقق من تسجيلك الإداري المسبق. اختر اسمك من القائمة الرسمية المعتمدة لكليّتنا.</span>
            </div>

            {hasBackup && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs animate-fade-in print:hidden">
                <div className="flex items-start gap-2.5">
                  <RefreshCw className="w-5 h-5 text-amber-600 animate-spin-slow flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-amber-900 font-extrabold text-[13px]">💡 تم العثور على مسودة بطاقتك السابقة!</p>
                    <p className="text-amber-700 leading-relaxed text-[11px]">لقد قمت بإدخال رغباتك سابقاً. يمكنك استرجاع كافة المقاييس والبيانات بنقرة واحدة لتوفير الجهد والوقت ومتابعة التعديل أو المباشرة بالطباعة.</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRestoreBackup}
                  className="bg-amber-600 hover:bg-amber-700 text-white font-extrabold px-3.5 py-2 rounded-xl text-xs flex items-center gap-2 transition-all cursor-pointer shadow-sm self-end sm:self-auto"
                >
                  <History className="w-4 h-4" />
                  <span>تعبئة تلقائية واسترجاع الرغبات</span>
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Right column: form entry fields */}
              <div className="lg:col-span-8 space-y-4">
                
                {/* Official Teacher selection */}
                <div className="space-y-2">
                  <label className="text-xs font-extrabold text-slate-800 block flex items-center gap-1">
                    <span>اختر اسمك من قائمة أساتذة الكلية الرسمية:</span>
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={selectedTeacherId}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectedTeacherId(val);
                        const found = OFFICIAL_TEACHERS.find(t => t.id === val);
                        if (found) {
                          setTeacherName(found.name);
                          setTeacherGrade(found.grade);
                          if (errors.teacherId) {
                            setErrors({});
                          }
                        } else {
                          setTeacherName('');
                          setTeacherGrade('mca');
                        }
                      }}
                      className={`w-full bg-white border px-3.5 py-3 rounded-xl text-xs font-bold focus:outline-none focus:ring-1 ${
                        errors.teacherId 
                          ? 'border-red-350 focus:ring-red-500 bg-red-50/5 text-red-950' 
                          : 'border-slate-200 focus:ring-emerald-550 focus:border-emerald-500 text-slate-700'
                      }`}
                    >
                      <option value="">-- اضغط واختر اسمك واللقب لتوثيق الجلسة (مثال: سعيدي مختار) --</option>
                      {OFFICIAL_TEACHERS.map(t => (
                        <option key={t.id} value={t.id}>
                          {t.name} (رتبة: {GRADES.find(g => g.value === t.grade)?.label || t.grade.toUpperCase()})
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.teacherId && <p className="text-[11px] text-red-500 font-bold flex items-center gap-0.5"><AlertCircle className="w-3.5 h-3.5" /> {errors.teacherId}</p>}
                </div>

                {/* Dynamic verified details pane & manual entry of Email / Phone */}
                {selectedTeacherId && (
                  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-250 space-y-4 animate-fade-in relative overflow-hidden">
                    
                    <div className="border-b border-rose-100/10 pb-2.5 flex justify-between items-center">
                      <span className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                        <FileSignature className="w-4 h-4 text-emerald-600" />
                        <span>يرجى استكمال معلومات الاتصال والمطابقة الشخصية للتأكيد:</span>
                      </span>
                      <span className="bg-emerald-100 text-emerald-855 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold">
                        KMU ACCREDITED
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Input 1: Academic Email */}
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-extrabold text-slate-755 block flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5 text-slate-400" />
                          <span>البريد الإلكتروني المهني الأكاديمي:</span>
                          <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          dir="ltr"
                          value={teacherEmail}
                          onChange={(e) => {
                            setTeacherEmail(e.target.value);
                            if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                          }}
                          placeholder="k.said@univ-ouargla.dz"
                          className={`w-full bg-white border px-3.5 py-2.5 rounded-xl text-xs font-bold font-mono focus:outline-none focus:ring-1 ${
                            errors.email 
                              ? 'border-red-350 focus:ring-red-500 bg-red-50/10 text-red-950' 
                              : 'border-slate-200 focus:ring-emerald-550 focus:border-emerald-500 text-slate-700'
                          }`}
                        />
                        {errors.email ? (
                          <p className="text-[10px] text-red-500 font-bold flex items-center gap-0.5 mt-1">
                            <AlertCircle className="w-3 h-3" /> {errors.email}
                          </p>
                        ) : (
                          <p className="text-[10px] text-slate-400 font-medium">مطلوب البريد الجامعي الموثق لإرسال بطاقة الرغبات لأقسام التخصص المعني.</p>
                        )}
                      </div>

                      {/* Input 2: Mobile Phone */}
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-extrabold text-slate-755 block flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-slate-400" />
                          <span>رقم هاتف الأستاذ (لتنسيق لجان التدريس):</span>
                          <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          dir="ltr"
                          value={teacherPhone}
                          onChange={(e) => {
                            setTeacherPhone(e.target.value);
                            if (errors.phone) setErrors(prev => ({ ...prev, phone: '' }));
                          }}
                          placeholder="0661234567"
                          className={`w-full bg-white border px-3.5 py-2.5 rounded-xl text-xs font-bold font-mono focus:outline-none focus:ring-1 ${
                            errors.phone 
                              ? 'border-red-350 focus:ring-red-500 bg-red-50/10 text-red-950' 
                              : 'border-slate-200 focus:ring-emerald-550 focus:border-emerald-500 text-slate-700'
                          }`}
                        />
                        {errors.phone ? (
                          <p className="text-[10px] text-red-500 font-bold flex items-center gap-0.5 mt-1">
                            <AlertCircle className="w-3 h-3" /> {errors.phone}
                          </p>
                        ) : (
                          <p className="text-[10px] text-slate-400 font-medium">مهم جداً للتواصل الفوري من قبل رؤساء الأقسام لضبط النصاب الساعي والشواغر.</p>
                        )}
                      </div>
                    </div>

                    <div className="border-t border-slate-200 pt-3 flex justify-between items-center text-[10px] text-slate-500 font-bold">
                      <span className="flex items-center gap-1">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        <span>صاحب الطلب: الأستاذ {teacherName} ({GRADES.find(g => g.value === teacherGrade)?.label})</span>
                      </span>
                      <span className="text-slate-400 font-mono text-[9px]">
                        VERIFIED ACCOUNT ID: {selectedTeacherId.toUpperCase()}
                      </span>
                    </div>

                  </div>
                )}

                {/* General details information box on loads */}
                <div className="bg-amber-50/40 rounded-xl p-4 border border-amber-100 flex gap-3">
                  <Clock className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                  <div className="text-right space-y-1">
                    <span className="text-xs font-bold text-amber-900 block">النصاب الساعي المقدر بـ ساعة ونصف (1.5 سـ) للحصة الواحدة:</span>
                    <p className="text-[11px] text-amber-950/80 leading-relaxed font-sans">
                      تستلزم قوانين الكلية تأمين نصاب تام مقداره **12 حصة بيداغوجية أسبوعية سنوية** (مقسمة بالتساوي: **6 حصص بالسداسي الأول و6 حصص بالسداسي الثاني**).
                      يقدم كل أستاذ رغبته الأساسية من صنف <strong>المقاييس الأساسية (Fondamentale) إجبارياً في المرتبة الأولى</strong> لتجنب الازدواجية والصراعات.
                    </p>
                  </div>
                </div>

              </div>

              {/* Left column: Academic support side illustration with dynamic teacher image */}
              <div className="lg:col-span-4 space-y-4">
                <div className="bg-white border border-slate-200/80 rounded-2xl p-4.5 shadow-xs space-y-4 text-right">
                  <span className="text-xs font-black text-slate-800 flex items-center gap-1">
                    <Award className="w-4 h-4 text-amber-600" />
                    <span>التميز البيداغوجي لأساتذتنا</span>
                  </span>
                  
                  <div className="relative overflow-hidden rounded-xl border border-slate-150 group">
                    <img 
                      src="/src/assets/images/university_professor_teaching_1779964348461.png" 
                      alt="أستاذ جامعي يلقي محاضرة بالكلية"
                      referrerPolicy="no-referrer"
                      className="w-full h-36 sm:h-44 lg:h-40 object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-2 right-2 bg-slate-900/80 backdrop-blur-xs px-2.5 py-1 rounded-lg">
                      <span className="text-[9px] font-bold text-emerald-300">مرافقة بيداغوجية مستمرة 🎓</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                    « الغرض السامي من البوابة الإلكترونية هو تمكين الكادر التدريسي المتميز من التخطيط المسبق لرغبات المقاييس وإثراء البرامج وتوزيع النصاب بكل توافق وسلاسة إدارية. »
                  </p>

                  <div className="bg-indigo-50/50 p-3 rounded-xl border border-indigo-100/50 text-[10.5px] text-indigo-950 font-bold space-y-1.5 leading-relaxed">
                    <p className="text-indigo-800 font-extrabold">💡 إضاءات لتبسيط ملء الاستمارة:</p>
                    <p>・ حدد هوايتك التخصصية من المقاييس المتاحة بمرونة تامة.</p>
                    <p>・ استكمل الرغبات الفرعية (منهجية وأفقية) لضمان تحقيق النصاب.</p>
                    <p>・ اطبع استمارتك بمجرد التثبيت لتودعها مباشرة بالإدارة.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form footer buttons */}
            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  if (validateProfile()) {
                    setStep(2);
                  }
                }}
                className={`text-xs px-5 py-2.5 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  selectedTeacherId 
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs' 
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
                disabled={!selectedTeacherId}
              >
                <span>الخطوة التالية: انتقاء الرغبات</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Choose Subjects & Queued Basket */}
        {step === 2 && (
          <div className="space-y-6">
            
            {/* Subject Selector Interface */}
            <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/60 shadow-xs">
              <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" />
                <span>إبداء الرغبات: منشئ اختيار المقاييس والحصص</span>
              </h3>

              {/* Dynamic Core/Fundamental Subject Requirement Alert for selected specialty */}
              {selectedSpec && (
                <div className={`mb-4 rounded-xl p-3.5 text-xs leading-relaxed border ${
                  areAllBasicSubjectsFullyBooked 
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-250' 
                    : 'bg-amber-50 text-amber-900 border-amber-200'
                }`}>
                  {areAllBasicSubjectsFullyBooked ? (
                    <div className="flex gap-2.5 items-start">
                      <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-emerald-950 font-bold block mb-1">🔓 تم رفع قيد المواد الأساسية تلقائياً:</strong>
                        جميع المقاييس الأساسية (Fondamentale) في هذا التخصص والمستوى تم حجز حصصها بالكامل من طرف زملائك الأساتذة.
                        <span className="block mt-1 font-semibold text-emerald-700">لقد تم تحرير رغبتك الأولى وتجاوز المنع، يمكنك الآن البدء باختيار أي مقياس شاغر آخر متوفر مباشرة!</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2.5 items-start">
                      <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-amber-950 font-bold block mb-1">📌 شرط بيداغوجي إلزامي:</strong>
                        يجب تحديد مقياس من <strong>المواد الأساسية (Fondamentale)</strong> في الرغبة الأولى المضافة لبطاقتك لتغطية النصاب القانوني.
                        <span className="block mt-1 text-[11px] text-amber-700">
                          * ملاحظة: سيتكفل النظام برصد الحجوزات وإلغاء هذا التنبيه آلياً للأساتذة المتبقين بمجرد اكتمال حجز كافة مقاعد المواد الأساسية في هذا التخصص.
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                
                {/* 1. Department Selector */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-extrabold text-slate-700 block">1. القسم التدريسي / الفرع:</label>
                  <div className="grid grid-cols-2 gap-2">
                    {DEPARTMENTS.map(dept => {
                      const isActive = selectedDept === dept.id;
                      return (
                        <button
                          key={dept.id}
                          type="button"
                          onClick={() => handleDepartmentChange(dept.id)}
                          className={`p-2.5 rounded-xl text-[11px] font-bold border transition-all text-right flex flex-col justify-between gap-1.5 cursor-pointer ${
                            isActive 
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-2xs' 
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100/50'
                          }`}
                        >
                          <span className="opacity-70">{getDeptIcon(dept.id)}</span>
                          <span className="line-clamp-1">{dept.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Specialties Selector */}
                <div className="space-y-1.5 flex flex-col justify-between">
                  <div>
                    <label className="text-[11px] font-extrabold text-slate-700 block mb-1.5">2. الفئة / التخصص المتاح:</label>
                    <select
                      value={selectedSpec}
                      onChange={(e) => handleSpecialtyChange(e.target.value)}
                      className="w-full bg-white border border-slate-200 px-3.5 py-3 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 cursor-pointer shadow-2xs hover:border-slate-300 transition-colors"
                    >
                      {filteredSpecialties.map(spec => (
                        <option key={spec.id} value={spec.id}>
                          [{spec.level}] {spec.name.replace(/ليسانس|ماستر/g, '').trim()}
                        </option>
                      ))}
                    </select>
                  </div>
                  <p className="text-[10px] text-gray-400 font-medium">سيقوم النظام آلياً بتصفية المواد حسب تخصص ومستوى الفئة المنتقاة.</p>
                </div>

              </div>

              {/* بوابة الفرز البيداغوجي وتوجيه العزوف */}
              {selectedSpec && (
                <div className="mb-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-3xs text-right space-y-3">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-3 border-b border-slate-100">
                    <div>
                      <span className="text-xs font-extrabold text-slate-800 block flex items-center gap-1">
                        <BookOpen className="w-4 h-4 text-emerald-600" />
                        <span>بوابة توجيه وتصنيف المقاييس البيداغوجية:</span>
                      </span>
                      <p className="text-[10.5px] text-slate-400 font-medium mt-0.5">
                        نسهل على الأساتذة الانتقاء ونحث على تدريس المواد الأساسية أولاً لتجنب لجوء رؤساء الأقسام للتعيين الإجباري.
                      </p>
                    </div>
                    {isOtherCategoriesUnlocked ? (
                      <span className="bg-emerald-50 text-emerald-800 font-bold border border-emerald-200 rounded-full px-3 py-1 text-[10px] flex items-center gap-1.5 animate-fade-in">
                        <Unlock className="w-3.5 h-3.5 text-emerald-600" />
                        <span>مفتوح: تم تمكين الفئات الفرعية</span>
                      </span>
                    ) : (
                      <span className="bg-rose-50 text-rose-800 font-bold border border-rose-200 rounded-full px-3 py-1 text-[10px] flex items-center gap-1.5 animate-pulse">
                        <Lock className="w-3.5 h-3.5 text-rose-600" />
                        <span>شرط معلق: اختر مادة أساسية للبدء</span>
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Tab 1: Fondamentale (أساسية) */}
                    <button
                      type="button"
                      onClick={() => changeCategoryTab('fondamentale')}
                      className={`p-3.5 rounded-xl border text-right flex items-center justify-between transition-all cursor-pointer ${
                        selectedCategoryType === 'fondamentale'
                          ? 'border-indigo-600 bg-indigo-50/50 text-indigo-950 ring-1 ring-indigo-500/25 font-extrabold'
                          : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-100/50 font-bold'
                      }`}
                    >
                      <div className="space-y-0.5 font-sans">
                        <span className="text-[10px] text-indigo-700 block font-bold">المرحلة الأولى (إجبارية للبدء):</span>
                        <span className="text-xs">المواد الأساسية (Fondamentale) 📌</span>
                      </div>
                      <span className="bg-indigo-150 text-indigo-900 text-[10px] font-bold px-2 py-0.5 rounded-lg font-mono">
                        {subjects.filter(s => s.specialtyId === selectedSpec && s.category === 'fondamentale').length} مقاييس
                      </span>
                    </button>

                    {/* Tab 2: Others (منهجية، استكشافية، أفقية) */}
                    <button
                      type="button"
                      onClick={() => changeCategoryTab('other')}
                      className={`p-3.5 rounded-xl border text-right flex items-center justify-between transition-all ${
                        !isOtherCategoriesUnlocked 
                          ? 'border-slate-150 bg-slate-100/30 text-slate-400 cursor-not-allowed opacity-60 font-medium'
                          : selectedCategoryType === 'other'
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500/25 font-extrabold cursor-pointer'
                            : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-100/50 font-bold cursor-pointer'
                      }`}
                    >
                      <div className="space-y-0.5 font-sans">
                        <span className="text-[10px] text-gray-400 block font-bold">المرحلة الثانية (اختيارية فرعية):</span>
                        <span className="text-xs flex items-center gap-1">
                          {!isOtherCategoriesUnlocked && <Lock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />}
                          <span>منهجية، استكشافية، وأفقية 🔓</span>
                        </span>
                      </div>
                      <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-lg font-mono">
                        {subjects.filter(s => s.specialtyId === selectedSpec && s.category !== 'fondamentale').length} مقاييس
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* 2.5 Quick Semester Filter Tabs */}
              {selectedSpec && (
                <div className="mb-4 bg-slate-50 border border-slate-200 rounded-2xl p-4 text-right space-y-2.5 shadow-3xs">
                  <span className="text-[11px] font-extrabold text-slate-800 block flex items-center gap-1">
                    <CalendarDays className="w-4 h-4 text-indigo-600" />
                    <span>تصفية سريعة حسب السداسي الدراسي لتبسيط الانتقاء وسد العجز:</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => changeSemesterTab('all')}
                      className={`px-3.5 py-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1.5 border ${
                        selectedSemesterTab === 'all'
                          ? 'bg-slate-900 border-slate-900 text-white shadow-2xs'
                          : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-100'
                      }`}
                    >
                      <span>كافة السداسيات (جميع المواد) 🌐</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => changeSemesterTab('S1')}
                      className={`px-3.5 py-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1.5 border ${
                        selectedSemesterTab === 'S1'
                          ? 'bg-amber-600 border-amber-600 text-white shadow-2xs animate-fade-in'
                          : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-100'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-250 animate-pulse" />
                      <span>السداسي الأول (S1) 🍂</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => changeSemesterTab('S2')}
                      className={`px-3.5 py-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1.5 border ${
                        selectedSemesterTab === 'S2'
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-2xs animate-fade-in'
                          : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-100'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-250 animate-pulse" />
                      <span>السداسي الثاني (S2) 🌱</span>
                    </button>
                  </div>
                </div>
              )}

              {/* 3. Subjects Selector in filtered list */}
              <div className="space-y-1.5 mb-4">
                <label className="text-[11px] font-extrabold text-slate-700 block flex items-center gap-1">
                  <span>3. المقياس الدراسي الشاغر (التابع للتصنيف والسداسي أعلاه):</span>
                  <span className="bg-slate-150 text-slate-700 text-[9.5px] px-2 py-0.5 rounded-md font-extrabold">
                    {selectedCategoryType === 'fondamentale' ? 'مدرج بالمواد الأساسية' : 'مدرج بالمواد الفرعية الأخرى'}
                  </span>
                  <span className="bg-indigo-50 text-indigo-700 text-[9.5px] px-2 py-0.5 rounded-md font-bold">
                    {selectedSemesterTab === 'all' ? 'كامل السداسيات' : selectedSemesterTab === 'S1' ? 'السداسي الأول S1 فقط' : 'السداسي الثاني S2 فقط'}
                  </span>
                </label>
                <select
                  value={selectedSubj}
                  onChange={(e) => handleSubjectChange(e.target.value)}
                  className="w-full bg-white border border-slate-200 px-3.5 py-3 rounded-xl text-xs font-bold text-slate-705 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 cursor-pointer shadow-2xs hover:border-slate-300 transition-colors"
                >
                  {displayedSubjects.length === 0 ? (
                    <option disabled>لا توجد مقاييس متوفرة في هذا السداسي حالياً</option>
                  ) : (
                    displayedSubjects.map(sub => (
                      <option key={sub.id} value={sub.id}>
                        {sub.name} ── [{sub.semester.includes('الأول') ? 'السداسي الأول S1' : 'السداسي الثاني S2'}] ── [{getCategoryLabel(sub.category)}]
                      </option>
                    ))
                  )}
                </select>
              </div>
              {activeSubjectInfo && existingClaimsForSubject.length > 0 && (
                <div className="mt-4 bg-amber-50 border-r-4 border-amber-500 rounded-xl p-3.5 space-y-1 animate-fade-in text-right">
                  <span className="text-[11px] font-extrabold text-amber-900 flex items-center gap-1">
                    <ShieldAlert className="w-4 h-4 text-amber-600 animate-pulse" />
                    <span>⚠️ المقياس مطلوب ومحجوز مسبقاً من طرف زملاء آخرين بالكلية:</span>
                  </span>
                  <div className="text-[10px] text-amber-950 font-sans leading-relaxed space-y-1">
                    <p>هناك زملاء آخرون قاموا باختيار هذا المقياس في بطاقاتهم. يرجى التنسيق الودي معهم لتفادي التعارض البيداغوجي:</p>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {existingClaimsForSubject.map(claim => (
                        <span key={claim.id} className="bg-white border border-amber-200 px-2 py-0.5 rounded-md font-medium text-[10px] inline-block">
                          الأستاذ(ة) <strong>{claim.teacherName}</strong> ({claim.teacherGrade.toUpperCase()}) حجز: <strong className="text-emerald-800">{claim.sessionTypes.map(st => formatSessionLabel(st)).join('، ')}</strong>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Subject metadata (Active Selected Subject options) */}
              {activeSubjectInfo && (
                <div className="bg-white border border-slate-150 rounded-xl p-4 mt-4 space-y-4">
                  
                  {/* Layout grid containing information and checkers */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    
                    {/* Detailed metadata */}
                    <div className="md:col-span-4 space-y-1 text-right">
                      <span className="text-[9px] bg-indigo-50 text-indigo-800 px-2 py-0.5 rounded-md font-bold inline-block border border-indigo-150 mb-1">
                        تفاصيل المقياس المختار
                      </span>
                      <h4 className="text-xs font-extrabold text-slate-800 leading-tight">{activeSubjectInfo.name}</h4>
                      <p className="text-[10px] text-gray-500">
                        السداسي المرتبط: <strong>{activeSubjectInfo.semester}</strong> ・ 
                        الفئة المترابطة: <span className="font-semibold text-indigo-700">{getCategoryLabel(activeSubjectInfo.category)}</span>
                      </p>
                      {activeSubjectInfo.hours && (
                        <span className="text-[10px] text-gray-450 block mt-1">الحجم الساعي الأسبوعي المرصود: {activeSubjectInfo.hours}</span>
                      )}
                    </div>

                    {/* Class Types Choice Checkboxes & Counters */}
                    <div className="md:col-span-5 space-y-2 text-right">
                      <span className="text-[10px] font-extrabold text-slate-600 block font-sans">4. حدد الصِيَغ المطلوبة وعدد الحصص (1.5 ساعة لكل حصة):</span>
                      <div className="flex flex-col gap-2">
                        {activeSubjectInfo.allowedTypes.map(type => {
                          const isChecked = sessionTypes.includes(type);
                          return (
                            <div key={type} className="flex items-center justify-between gap-1.5 bg-slate-50 p-2 rounded-xl border border-slate-150">
                              <button
                                type="button"
                                onClick={() => handleSessionTypeToggle(type)}
                                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border flex items-center gap-1.5 transition-all cursor-pointer ${
                                  isChecked 
                                    ? 'bg-emerald-700 border-emerald-700 text-white shadow-2xs' 
                                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-101'
                                }`}
                              >
                                <span className={`w-1.5 h-1.5 rounded-full ${isChecked ? 'bg-white animate-pulse' : 'bg-slate-400'}`} />
                                <span>{formatSessionLabel(type)}</span>
                              </button>

                              {/* Spin counter if checked */}
                              {isChecked && (
                                <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const val = sessionCountsMap[type] || 1;
                                      if (val > 1) {
                                        setSessionCountsMap({
                                          ...sessionCountsMap,
                                          [type]: val - 1
                                        });
                                      }
                                    }}
                                    className="w-5 h-5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded flex items-center justify-center font-bold text-xs"
                                  >
                                    -
                                  </button>
                                  <span className="text-xs font-bold font-mono min-w-4 text-center">
                                    {sessionCountsMap[type] || 1}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const val = sessionCountsMap[type] || 1;
                                      if (val < 6) {
                                        setSessionCountsMap({
                                          ...sessionCountsMap,
                                          [type]: val + 1
                                        });
                                      }
                                    }}
                                    className="w-5 h-5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded flex items-center justify-center font-bold text-xs"
                                  >
                                    +
                                  </button>
                                  <span className="text-[9px] text-gray-400 pr-1">فوج(أفواج)</span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Add action */}
                    <div className="md:col-span-3 flex justify-end">
                      <button
                        type="button"
                        onClick={addItemToQueue}
                        className="w-full bg-slate-900 text-white hover:bg-slate-800 text-xs py-2.5 rounded-xl font-bold flex items-center justify-center gap-1 hover:gap-1.5 transition-all shadow-xs cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>إضافة المقياس للبطاقة</span>
                      </button>
                    </div>

                  </div>
                </div>
              )}

            </div>

            {/* Real-time Semester Quota Tracking Meters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/60 shadow-xs text-right">
              
              {/* Semester 1 Meter */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-slate-800 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>تغطية نصاب السداسي الأول (S1):</span>
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${s1Count === 6 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                    {s1Count} / 6 حصص ({s1Count * 1.5} ساعة / 9.0 سـ)
                  </span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${s1Count === 6 ? 'bg-emerald-600 animate-pulse' : 'bg-amber-500'}`} 
                    style={{ width: `${Math.min((s1Count / 6) * 100, 100)}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-450">
                  {s1Count === 6 
                    ? '✅ مؤشر ممتاز: تم إكمال النصاب السداسي الأول كاملاً بنجاح.' 
                    : `⚠️ متبقي الحجز: يرجى إضافة مقاييس لتغطية الحجم الساعي المتبقي (${6 - s1Count} حصص).`}
                </p>
              </div>

              {/* Semester 2 Meter */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-slate-800 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>تغطية نصاب السداسي الثاني (S2):</span>
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${s2Count === 6 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                    {s2Count} / 6 حصص ({s2Count * 1.5} ساعة / 9.0 سـ)
                  </span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${s2Count === 6 ? 'bg-emerald-600 animate-pulse' : 'bg-amber-500'}`} 
                    style={{ width: `${Math.min((s2Count / 6) * 100, 100)}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-450">
                  {s2Count === 6 
                    ? '✅ مؤشر ممتاز: تم إكمال النصاب السداسي الثاني كاملاً بنجاح.' 
                    : `⚠️ متبقي الحجز: يرجى إضافة مقاييس لتغطية الحجم الساعي المتبقي (${6 - s2Count} حصص).`}
                </p>
              </div>

            </div>

            {/* Teacher Selections List Bucket */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-extrabold text-slate-700 flex items-center gap-1">
                  <span>المقاييس التي اخترتها لبطاقتك الحالية</span>
                  <span className="bg-emerald-100 text-emerald-800 rounded-full px-2 py-0.5 text-[10px] font-mono font-bold">
                    {queuedItems.length} مقاييس في الانتظار
                  </span>
                </span>
                {queuedItems.length > 0 && (
                  <button 
                    type="button" 
                    onClick={() => setQueuedItems([])}
                    className="text-[10px] text-red-600 hover:underline font-bold"
                  >
                    حذف الكل والبدء من جديد
                  </button>
                )}
              </div>

              {queuedItems.length === 0 ? (
                <div className="border border-dashed border-slate-300 rounded-2xl p-8 text-center text-slate-400">
                  <p className="text-xs">لم تقم بإضافة أي مقاييس لبطاقة رغباتك بعد.</p>
                  <p className="text-[10px] mt-1 text-slate-400/80">استخدم المنشئ أعلاه لتحديد القسم ثم المقياس ونوع الحصص، ثم انقر على "إضافة المقياس للبطاقة".</p>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[280px] overflow-y-auto pr-1">
                  {queuedItems.map((item, index) => {
                    const subj = subjects.find(s => s.id === item.subjectId);
                    const spec = SPECIALTIES.find(s => s.id === item.specialtyId);
                    if (!subj) return null;

                    return (
                      <div 
                        key={item.id} 
                        className="bg-white border border-slate-150 rounded-xl p-3 flex justify-between items-center gap-3 transition-colors hover:border-emerald-200"
                      >
                        <div className="flex items-start gap-3">
                          
                          {/* Priority badge */}
                          <span className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center text-xs font-bold font-mono">
                            {index + 1}
                          </span>

                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <h5 className="text-xs font-extrabold text-gray-800 leading-tight">{subj.name}</h5>
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md border ${getDeptBadgeClass(item.departmentId)} flex items-center gap-0.5`}>
                                {getDeptIcon(item.departmentId)}
                                <span>{DEPARTMENTS.find(d => d.id === item.departmentId)?.name.split(' ')[1] || 'قسم'}</span>
                              </span>
                            </div>

                            <p className="text-[10px] text-slate-400 mt-1">
                              المستوى: <strong className="text-slate-500">{spec?.name}</strong>・
                              مواعيد: <strong className="text-slate-500">{subj.semester}</strong>
                            </p>

                            {/* Session bullet list with counts */}
                            <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                              <span className="text-[9px] text-gray-400">الصيغ البيداغوجية المختارة:</span>
                              {item.sessionTypes.map(st => {
                                const count = item.sessionCounts?.[st] || 1;
                                return (
                                  <span key={st} className="text-[9px] bg-emerald-50 text-emerald-800 border border-emerald-100 px-1.5 py-0.5 rounded-md font-extrabold flex items-center gap-1">
                                    <span>{formatSessionLabel(st)}</span>
                                    <span className="bg-emerald-600 text-white rounded px-1 text-[8px] font-mono">{count} فوج/أفواج</span>
                                  </span>
                                );
                              })}
                            </div>
                          </div>

                        </div>

                        {/* Action delete */}
                        <button
                          type="button"
                          onClick={() => removeItemFromQueue(item.id)}
                          className="w-8 h-8 rounded-lg bg-slate-50 text-gray-400 hover:text-red-600 hover:bg-red-50 flex items-center justify-center transition-colors cursor-pointer"
                          title="حذف هذا المقياس من بطاقتي المعبأة"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                      </div>
                    );
                  })}
                </div>
              )}

            </div>

            {/* Section actions footer */}
            <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs px-4 py-2 rounded-xl font-bold flex items-center gap-1 transition-all cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
                <span>العودة للملف الهوية</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (queuedItems.length === 0) {
                    showAlert('تنبيه بيداغوجي ⚠️', 'الرجاء تعبئة الرغبات وإضافة المقاييس لتغطية نصاب السداسيين أولاً قبل الانتقال لخطوة التثبيت والمراجعة.', 'warning');
                    return;
                  }
                  if (s1Count !== 6 || s2Count !== 6) {
                    showAlert(
                      'نصاب التدريس للفصلين غير تام ومكتمل ⚠️',
                      `تلتزم القوانين بضرورة استكمال نموذج رغباتك وتغطية النصاب الساعي بالكامل (حيث يُشترط 6 حصص كأقصى نصاب في السداسي الأول و 6 حصص في السداسي الثاني) لتفادي أي فراغ بيداغوجي وأي عزوف عن المقاييس.\n\nمن فضلك أضف المزيد من المقاييس من الأقسام المتاحة لإكمال النصاب.\n\nحصصك الحالية الموزعة:\n- السداسي الأول (S1): ${s1Count} حصص من 6 مخصصة\n- السداسي الثاني (S2): ${s2Count} حصص من 6 مخصصة.`,
                      'warning'
                    );
                    return;
                  }
                  setStep(3);
                }}
                className={`text-xs px-6 py-2.5 rounded-xl font-bold flex items-center gap-1.5 transition-all text-right cursor-pointer ${
                  s1Count === 6 && s2Count === 6
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-[0_0_15px_rgba(16,185,129,0.6)] animate-pulse border border-emerald-400 font-extrabold hover:scale-102 duration-300'
                    : 'bg-slate-150 text-slate-400 border border-slate-200/50 cursor-not-allowed'
                }`}
              >
                <span>مراجعة وأرشفة البطاقة</span>
                {s1Count === 6 && s2Count === 6 ? (
                  <CheckCircle className="w-4 h-4 text-emerald-100 animate-bounce" />
                ) : (
                  <ArrowLeft className="w-4 h-4 text-slate-400" />
                )}
              </button>
            </div>

          </div>
        )}

        {/* STEP 3: Confirm Submission */}
        {step === 3 && (
          <form onSubmit={handleSubmit} className="space-y-5">
            
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-4">
              <h3 className="text-xs font-bold text-slate-800 border-b border-slate-150 pb-2">تفاصيل مراجعة رغباتك النهائية:</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs leading-loose">
                <div>
                  <span className="text-gray-400 block">اسم الأستاذ:</span>
                  <strong className="text-slate-800">{teacherName}</strong>
                </div>
                <div>
                  <span className="text-gray-400 block">رتبة الأستاذ العلمية:</span>
                  <strong className="text-slate-800">{GRADES.find(g => g.value === teacherGrade)?.label}</strong>
                </div>
                <div>
                  <span className="text-gray-400 block">البريد الإلكتروني المهني:</span>
                  <strong className="text-slate-800 font-mono text-[10px]">{teacherEmail}</strong>
                </div>
                <div>
                  <span className="text-gray-400 block">رقم هاتف الأستاذ:</span>
                  <strong className="text-slate-800 font-mono text-[11px]">{teacherPhone}</strong>
                </div>
              </div>

              {/* Grid of choices in review */}
              <div className="space-y-1.5">
                <span className="text-[10px] text-gray-400 block">قائمة الرغبات المؤرشفة ({queuedItems.length} مقاييس علمية):</span>
                <div className="bg-white border border-slate-150 rounded-xl divide-y divide-slate-100">
                  {queuedItems.map((item, idx) => {
                    const sub = subjects.find(s => s.id === item.subjectId);
                    const specs = SPECIALTIES.find(s => s.id === item.specialtyId);
                    return (
                      <div key={item.id} className="p-2.5 flex justify-between items-center gap-1.5 text-xs">
                        <div className="font-semibold text-gray-800 flex items-center gap-1.5">
                          <span className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center text-[10px] font-mono">{idx + 1}</span>
                          <span>{sub?.name}</span>
                          <span className="text-[10px] text-slate-400 font-normal">({specs?.name.split('-')[0]})</span>
                        </div>
                        <div className="flex flex-wrap gap-1 justify-end max-w-[50%]">
                          {item.sessionTypes.map(st => {
                            const count = item.sessionCounts?.[st] || 1;
                            return (
                              <span key={st} className="bg-emerald-55/80 text-emerald-950 border border-emerald-150 font-bold text-[9px] px-1.5 py-0.5 rounded-md flex items-center gap-1.5">
                                <span>{formatSessionLabel(st)}</span>
                                <span className="bg-emerald-600 text-white rounded px-1 py-0.1 text-[8px] font-mono">{count}</span>
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Add Custom Teacher Coordinator Comments */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">ملاحظات توجيهية إضافية (أو شروط التنسيق):</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="من فضلك أدخل أي تفاصيل تود توجيهها لرؤساء الأقسام، مثال: أرغب بتنسيق الحصة التطبيقية لمقياس كيمياء تحليلية مع الزملاء، يرجى برمجة المحاضرات في الصباح الباكر..."
                  className="w-full bg-white border border-slate-200 p-3 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 h-[80px]"
                />
              </div>

            </div>

            {/* Legal / Confirmation clause */}
            <div className="flex items-start gap-2 bg-indigo-50/50 border border-indigo-100/60 p-3 rounded-xl">
              <input 
                type="checkbox" 
                id="consent" 
                checked={isConsentChecked} 
                onChange={(e) => setIsConsentChecked(e.target.checked)} 
                className="mt-1 transition-all rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer" 
              />
              <label htmlFor="consent" className="text-[10px] text-indigo-950 font-medium leading-relaxed select-none cursor-pointer">
                أقر بالالتزام بالقوانين البيداغوجية والتشاور والتنسيق السليم لضمان تغطية النصاب الحصصي وتغطية أفواج الطلبة بكلية الرياضيات وعلوم المادة لجامعة ورقلة، وأن اختياراتي قابلة للتسوية الودية مع رؤساء الأقسام.
              </label>
            </div>

            {/* Form actions final */}
            <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs px-4 py-2 rounded-xl font-bold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
                <span>العودة لإضافة مقاييس</span>
              </button>

              <button
                type="submit"
                className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white text-xs px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>تثبيت وإرسال بطاقة رغباتي رسمياً</span>
              </button>
            </div>

          </form>
        )}

      </div>

      {/* Modern, high contrast, smooth Custom React-based Alert Modal */}
      {customModalAlert && (
        <div className="fixed inset-0 z-[120] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-center justify-center min-h-screen p-4 text-center">
            {/* Backdrop */}
            <div className="fixed inset-0 bg-slate-950/70 transition-opacity" aria-hidden="true" onClick={() => setCustomModalAlert(null)} />

            {/* Modal panel */}
            <div className="inline-block relative align-middle bg-white rounded-3xl text-right overflow-hidden shadow-2xl transform transition-all max-w-lg w-full border border-slate-150 animate-fade-in duration-200 z-10">
              <div className="bg-white px-6 pt-6 pb-4 sm:p-6 sm:pb-4 space-y-4">
                <div className="flex items-start gap-4">
                  <div className={`mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full sm:mx-0 sm:h-10 sm:w-10 ${
                    customModalAlert.type === 'success' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                    customModalAlert.type === 'error' ? 'bg-red-50 text-red-600 border border-red-100' :
                    'bg-amber-50 text-amber-600 border border-amber-100'
                  }`}>
                    {customModalAlert.type === 'success' && <CheckCircle className="h-6 w-6" />}
                    {customModalAlert.type === 'error' && <ShieldAlert className="h-6 w-6 animate-pulse" />}
                    {customModalAlert.type === 'warning' && <AlertCircle className="h-6 w-6" />}
                  </div>
                  <div className="mt-1 text-right sm:mt-0 sm:mr-4 flex-1">
                    <h3 className="text-sm font-black text-slate-900 leading-6" id="modal-title">
                      {customModalAlert.title}
                    </h3>
                    <div className="mt-2 text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                      {customModalAlert.message}
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 px-4 py-3 sm:px-6 flex flex-row-reverse gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    const confirmCallback = customModalAlert.onConfirm;
                    setCustomModalAlert(null);
                    if (confirmCallback) {
                      confirmCallback();
                    }
                  }}
                  className={`w-full inline-flex justify-center rounded-xl border border-transparent shadow-sm px-4 py-2 text-xs font-bold text-white transition-all focus:outline-none cursor-pointer sm:w-auto ${
                    customModalAlert.type === 'success' ? 'bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500' :
                    customModalAlert.type === 'error' ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500' :
                    'bg-amber-500 hover:bg-amber-600 focus:ring-amber-500'
                  }`}
                >
                  {customModalAlert.confirmText || 'حسناً'}
                </button>
                {customModalAlert.showCancel && (
                  <button
                    type="button"
                    onClick={() => setCustomModalAlert(null)}
                    className="mt-3 w-full inline-flex justify-center rounded-xl border border-slate-200 shadow-sm px-4 py-2 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 transition-all focus:outline-none cursor-pointer sm:mt-0 sm:w-auto"
                  >
                    {customModalAlert.cancelText || 'إلغاء'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
