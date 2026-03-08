import { useState } from 'react';
import { ERAS, type Era } from './data/eras';
import { EraExhibit } from './components/EraExhibit';
import './App.css';

const ERA_ICONS: Record<string, string> = {
  'early-web': '📄',
  'table-era': '🌐',
  'flash-era': '⚡',
  'web2-era': '✨',
  'responsive-era': '📱',
};

const ERA_COLORS: Record<string, string> = {
  'early-web':      '#888',
  'table-era':      '#000080',
  'flash-era':      '#cc4400',
  'web2-era':       '#2563eb',
  'responsive-era': '#0d6efd',
};

export default function App() {
  const [selectedEra, setSelectedEra] = useState<Era | null>(null);
  const [hoveredEra, setHoveredEra] = useState<string | null>(null);

  return (
    <div className="app">
      <header className="museum-header">
        <div className="header-content">
          <div className="museum-logo">
            <span className="logo-icon">🏛</span>
            <div>
              <h1 className="museum-title">デジタル考古学博物館</h1>
              <p className="museum-subtitle">Digital Archaeology Museum — Web History 1991–2018</p>
            </div>
          </div>
          <div className="header-badge">🎟 入館無料</div>
        </div>
      </header>

      <div className="timeline-strip">
        {ERAS.map((era, i) => (
          <div key={era.id} className="timeline-dot" style={{ left: `${(i / (ERAS.length - 1)) * 90 + 5}%` }}>
            <div className="dot-circle" style={{ backgroundColor: ERA_COLORS[era.id] }} />
            <div className="dot-year">{era.year.split('–')[0]}</div>
          </div>
        ))}
        <div className="timeline-line" />
      </div>

      <main className="gallery">
        <div className="gallery-intro">
          <p>インターネット黎明期から現代まで、Webデザインの変遷を体験できる博物館です。<br />
          各展示室をクリックすると、<strong>当時の読み込み速度</strong>でページが表示されます。</p>
          <p className="warning-note">⚠ ダイヤルアップ時代の展示は読み込みに少し時間がかかります</p>
        </div>

        <div className="exhibit-grid">
          {ERAS.map((era) => (
            <div
              key={era.id}
              className={`exhibit-card ${hoveredEra === era.id ? 'hovered' : ''}`}
              onClick={() => setSelectedEra(era)}
              onMouseEnter={() => setHoveredEra(era.id)}
              onMouseLeave={() => setHoveredEra(null)}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && setSelectedEra(era)}
              aria-label={`${era.year} ${era.title}の展示を見る`}
            >
              <div className="card-era-bar" style={{ backgroundColor: ERA_COLORS[era.id] }} />
              <div className="card-body">
                <div className="card-top">
                  <span className="card-icon">{ERA_ICONS[era.id]}</span>
                  <div className="card-delay-badge">
                    {era.loadDelay >= 6000 ? '📡 低速' : era.loadDelay >= 3000 ? '📶 中速' : '⚡ 高速'}
                  </div>
                </div>
                <div className="card-year">{era.year}</div>
                <div className="card-period">{era.period}</div>
                <h2 className="card-title">{era.title}</h2>
                <p className="card-subtitle">{era.subtitle}</p>
                <p className="card-desc">{era.description.slice(0, 60)}...</p>
                <div className="card-tech-preview">
                  {era.techStack.slice(0, 3).map((t, i) => (
                    <span key={i} className="tech-chip">{t}</span>
                  ))}
                </div>
                <button
                  className="enter-btn"
                  style={{ borderColor: ERA_COLORS[era.id], color: ERA_COLORS[era.id] }}
                >
                  展示室に入る →
                </button>
              </div>
            </div>
          ))}
        </div>

        <section className="fun-facts">
          <h2>📚 豆知識コーナー</h2>
          <div className="facts-grid">
            {[
              { fact: '世界初のWebサイト', detail: '1991年8月6日、CERNのティム・バーナーズ=リーが公開。URLは今も閲覧可能。' },
              { fact: 'IEのシェア95%', detail: '2004年ごろ、Internet Explorerがブラウザシェアの約95%を占めていた。' },
              { fact: 'Flashの終焉', detail: '2020年12月31日、Adobe Flashのサポートが正式終了。一つの時代が幕を閉じた。' },
              { fact: '日本発の絵文字', detail: '1999年、NTTドコモの栗田穣崇が世界初の絵文字セット176文字を設計した。' },
            ].map((item, i) => (
              <div key={i} className="fact-card">
                <div className="fact-title">{item.fact}</div>
                <div className="fact-detail">{item.detail}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="museum-footer">
        <p>デジタル考古学博物館 — Webの歴史を後世に伝える</p>
        <p>展示内容は教育目的で当時のデザインを再現しています</p>
      </footer>

      {selectedEra && (
        <EraExhibit era={selectedEra} onClose={() => setSelectedEra(null)} />
      )}
    </div>
  );
}
