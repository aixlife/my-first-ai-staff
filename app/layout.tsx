export const metadata = {
  title: '문의 정리 도우미',
  description: '고객 문의를 붙여넣으면 표로 정리해 주는 AI 직원',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body
        style={{
          margin: 0,
          fontFamily:
            "system-ui, -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif",
          background: '#FAF7F1',
          color: '#1D1A16',
        }}
      >
        {children}
      </body>
    </html>
  );
}
