// Lưu tiến độ học (ý đề cương đã học) và tùy chọn hiển thị vào localStorage.
import { useEffect, useState } from 'react';

const KEY = 'ai-exam-prep:learned';
const FONT_KEY = 'ai-exam-prep:font';

function read(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

export function useLearned() {
  const [learned, setLearned] = useState(() => read(KEY, {}));
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(learned));
    } catch {
      /* bỏ qua khi trình duyệt chặn localStorage */
    }
  }, [learned]);
  const toggle = (k) => setLearned((p) => ({ ...p, [k]: !p[k] }));
  return [learned, toggle, setLearned];
}

export function useFontSize() {
  const [size, setSize] = useState(() => read(FONT_KEY, 'm'));
  useEffect(() => {
    try {
      localStorage.setItem(FONT_KEY, JSON.stringify(size));
    } catch {
      /* bỏ qua */
    }
  }, [size]);
  return [size, setSize];
}

export const itemKey = (topicId, index) => `${topicId}-${index}`;

export function topicProgress(topic, learned) {
  const done = topic.items.filter((_, i) => learned[itemKey(topic.id, i)]).length;
  return { done, total: topic.items.length };
}
