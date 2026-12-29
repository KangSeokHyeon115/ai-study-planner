import { useEffect, useState } from 'react';
import { calcDday, formatDday, isUrgent } from '../utils/dday';

type Exam = { id: number; name: string; date: string };

const STORAGE_KEY = 'exams';

function loadExams(): Exam[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function describe(diff: number): string {
  if (diff === 0) return '오늘이 시험날이에요. 화이팅!';
  return diff > 0 ? `시험까지 ${diff}일 남았어요` : `시험이 ${-diff}일 지났어요`;
}

export default function DdayCounter() {
  const [exams, setExams] = useState<Exam[]>(loadExams);
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);

  // 목록이 바뀔 때마다 브라우저에 저장
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(exams));
  }, [exams]);

  // 다가오는 시험을 가까운 순으로, 지난 시험은 그 뒤에
  const items = exams
    .map((exam) => ({ ...exam, diff: calcDday(exam.date) }))
    .sort((a, b) => Number(a.diff < 0) - Number(b.diff < 0) || Math.abs(a.diff) - Math.abs(b.diff));
  const next = items[0];

  const resetForm = () => {
    setName('');
    setDate('');
    setEditingId(null);
  };

  const saveExam = () => {
    const trimmed = name.trim();
    if (!trimmed || !date) return;
    if (editingId === null) {
      setExams([...exams, { id: Date.now(), name: trimmed, date }]);
    } else {
      setExams(exams.map((exam) => (exam.id === editingId ? { ...exam, name: trimmed, date } : exam)));
    }
    resetForm();
  };

  const startEdit = (exam: Exam) => {
    setEditingId(exam.id);
    setName(exam.name);
    setDate(exam.date);
  };

  const removeExam = (id: number) => {
    setExams(exams.filter((exam) => exam.id !== id));
    if (editingId === id) resetForm();
  };

  return (
    <section className="card">
      <header className="hero">
        {next ? (
          <>
            <p className="hero-name">{next.name}</p>
            <strong className={isUrgent(next.diff) ? 'hero-dday urgent' : 'hero-dday'}>{formatDday(next.diff)}</strong>
            <p>{describe(next.diff)}</p>
          </>
        ) : (
          <>
            <p className="hero-name">⏰ 시험 D-Day</p>
            <p>아래에서 첫 시험을 추가해 보세요</p>
          </>
        )}
      </header>

      <ul className="exam-list">
        {items.map((exam) => (
          <li key={exam.id}>
            <span className={isUrgent(exam.diff) ? 'badge urgent' : 'badge'}>{formatDday(exam.diff)}</span>
            <div className="exam-info">
              <b>{exam.name}</b>
              <small>{exam.date}</small>
            </div>
            <button className="icon" onClick={() => startEdit(exam)} aria-label={`${exam.name} 수정`}>
              ✎
            </button>
            <button className="icon" onClick={() => removeExam(exam.id)} aria-label={`${exam.name} 삭제`}>
              ✕
            </button>
          </li>
        ))}
      </ul>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          saveExam();
        }}
      >
        <label>
          시험 이름
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="예: 네트워크관리사" required />
        </label>
        <label>
          시험 날짜
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </label>
        <button className="submit">{editingId === null ? '시험 추가' : '수정 저장'}</button>
        {editingId !== null && (
          <button type="button" className="cancel" onClick={resetForm}>
            취소
          </button>
        )}
      </form>
    </section>
  );
}
