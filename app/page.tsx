'use client';

import { useState } from 'react';

/** 수업에서 만드는 것과 같은 모양의 예시 앱. 붙여넣으면 표로 정리한다. */
export default function Home() {
  const [raw, setRaw] = useState('');
  const [rows, setRows] = useState<Array<{ name: string; item: string; note: string }>>([]);

  function parse() {
    const out = raw
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [name = '', item = '', note = ''] = line.split(/[,\/|]/).map((s) => s.trim());
        return { name, item, note };
      });
    setRows(out);
  }

  return (
    <main style={{ maxWidth: 760, margin: '0 auto', padding: '48px 20px 80px' }}>
      <p style={{ margin: 0, fontSize: 13, fontWeight: 800, color: '#12A388' }}>내 첫 AI 직원</p>
      <h1 style={{ margin: '10px 0 6px', fontSize: 34, lineHeight: 1.2, letterSpacing: '-0.02em' }}>
        문의 정리 도우미
      </h1>
      <p style={{ margin: '0 0 26px', fontSize: 16, lineHeight: 1.7, color: '#574f45' }}>
        고객 문의를 한 줄씩 붙여넣으면 표로 정리해 드립니다. 쉼표로 이름, 상품, 메모를 구분하세요.
      </p>

      <textarea
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        placeholder={'김민수, 감자탕 대, 매운맛으로\n이수정, 등뼈찜 소, 포장 요청'}
        rows={6}
        style={{
          width: '100%',
          padding: 14,
          fontSize: 15,
          lineHeight: 1.6,
          fontFamily: 'inherit',
          border: '1px solid rgba(29,26,22,.16)',
          borderRadius: 10,
          background: '#fff',
          boxSizing: 'border-box',
        }}
      />

      <button
        onClick={parse}
        style={{
          marginTop: 12,
          padding: '13px 22px',
          fontSize: 15,
          fontWeight: 800,
          fontFamily: 'inherit',
          color: '#FAF7F1',
          background: '#1D1A16',
          border: 'none',
          borderRadius: 999,
          cursor: 'pointer',
        }}
      >
        표로 정리하기
      </button>

      {rows.length > 0 && (
        <table style={{ width: '100%', marginTop: 28, borderCollapse: 'collapse', fontSize: 15 }}>
          <thead>
            <tr style={{ textAlign: 'left', background: '#F4EFE7' }}>
              <th style={{ padding: '11px 12px' }}>이름</th>
              <th style={{ padding: '11px 12px' }}>상품</th>
              <th style={{ padding: '11px 12px' }}>메모</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} style={{ borderTop: '1px solid rgba(29,26,22,.1)' }}>
                <td style={{ padding: '11px 12px' }}>{r.name}</td>
                <td style={{ padding: '11px 12px' }}>{r.item}</td>
                <td style={{ padding: '11px 12px', color: '#574f45' }}>{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
