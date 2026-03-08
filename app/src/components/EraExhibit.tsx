import { useState, useEffect } from 'react';
import type { Era } from '../data/eras';
import './EraExhibit.css';

interface Props {
  era: Era;
  onClose: () => void;
}

export function EraExhibit({ era, onClose }: Props) {
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    const steps = 20;
    const interval = era.loadDelay / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setLoadProgress(Math.floor((step / steps) * 100));
      if (step >= steps) {
        clearInterval(timer);
        setLoading(false);
      }
    }, interval);
    return () => clearInterval(timer);
  }, [era.loadDelay]);

  useEffect(() => {
    if (!loading) {
      const items = [0, 1, 2, 3, 4, 5];
      items.forEach((i, idx) => {
        setTimeout(() => {
          setVisibleItems(prev => [...prev, i]);
        }, idx * 200);
      });
    }
  }, [loading]);

  const style: React.CSSProperties = {
    backgroundColor: era.style.bg,
    color: era.style.text,
    fontFamily: era.style.font,
  };

  return (
    <div className="era-exhibit-overlay" onClick={onClose}>
      <div
        className="era-exhibit-window"
        style={style}
        onClick={e => e.stopPropagation()}
      >
        {loading ? (
          <div className="era-loading" style={{ backgroundColor: era.style.bg, color: era.style.text, fontFamily: era.style.font }}>
            <div className="loading-title" style={{ color: era.style.accent }}>
              {era.id === 'table-era' ? '★ WEBページを読み込み中 ★' :
               era.id === 'flash-era' ? 'LOADING...' :
               era.id === 'early-web' ? 'Retrieving document...' :
               'Loading...'}
            </div>
            <div className="loading-bar-outer">
              <div
                className="loading-bar-inner"
                style={{
                  width: `${loadProgress}%`,
                  backgroundColor: era.style.accent,
                }}
              />
            </div>
            <div className="loading-percent">{loadProgress}%</div>
            {era.id === 'table-era' && (
              <div className="modem-text" style={{ color: era.style.accent }}>
                ダイヤルアップ接続中... ピーーーガガガーーー
              </div>
            )}
            {era.id === 'flash-era' && (
              <div className="modem-text" style={{ color: era.style.accent }}>
                Macromedia Flash Player 8 が必要です
              </div>
            )}
          </div>
        ) : (
          <div className="era-content">
            <EraContent era={era} visibleItems={visibleItems} onClose={onClose} />
          </div>
        )}
      </div>
    </div>
  );
}

function EraContent({ era, visibleItems, onClose }: { era: Era; visibleItems: number[]; onClose: () => void }) {
  const style: React.CSSProperties = {
    backgroundColor: era.style.bg,
    color: era.style.text,
    fontFamily: era.style.font,
  };

  if (era.id === 'early-web') {
    return (
      <div className="exhibit-early-web" style={style}>
        <div className="ew-header">
          <h1>WELCOME TO {era.title.toUpperCase()}</h1>
          <hr />
          <p><em>Last Updated: October 14, 1993</em></p>
        </div>
        <hr />
        {visibleItems.includes(0) && (
          <div className="ew-section">
            <h2>ABOUT THIS PAGE</h2>
            <p>This page contains information about the World Wide Web project at CERN.
            The WWW project was started to allow high energy physicists to share data, news, and documentation.</p>
            <p>We are very excited about this new technology! <a href="#" style={{ color: era.style.linkColor }}>Click here</a> to learn more.</p>
          </div>
        )}
        <hr />
        {visibleItems.includes(1) && (
          <div className="ew-section">
            <h2>LINKS</h2>
            <ul>
              {['The WWW Virtual Library', 'CERN Document Server', 'Tim Berners-Lee Home Page', 'Internet Resources'].map((l, i) => (
                <li key={i}><a href="#" style={{ color: era.style.linkColor }}>{l}</a></li>
              ))}
            </ul>
          </div>
        )}
        <hr />
        {visibleItems.includes(2) && (
          <div className="ew-tech">
            <h2>TECHNICAL NOTES</h2>
            {era.techStack.map((t, i) => <p key={i}>• {t}</p>)}
          </div>
        )}
        {visibleItems.includes(3) && (
          <div className="ew-quirks">
            <hr />
            <h2>ERA CHARACTERISTICS</h2>
            {era.quirks.map((q, i) => <p key={i}>→ {q}</p>)}
          </div>
        )}
        <hr />
        <div className="ew-footer">
          <p>This document was created by: webmaster@cern.ch</p>
          <p>Visitors: 0000042</p>
          <button onClick={onClose} style={{ background: '#c0c0c0', border: '2px solid #000', padding: '4px 12px', cursor: 'pointer', fontFamily: era.style.font }}>
            [BACK TO MUSEUM]
          </button>
        </div>
      </div>
    );
  }

  if (era.id === 'table-era') {
    return (
      <div className="exhibit-table-era" style={{ ...style, padding: 0 }}>
        <table width="100%" cellPadding="0" cellSpacing="0" style={{ borderCollapse: 'collapse' }}>
          <tbody>
            <tr>
              <td colSpan={2} style={{ backgroundColor: '#ff0000', padding: '8px', textAlign: 'center' }}>
                <span className="blink-text" style={{ color: '#ffff00', fontSize: '20px', fontWeight: 'bold' }}>
                  ★ ようこそ！私のホームページへ！ ★
                </span>
              </td>
            </tr>
            <tr>
              <td width="150" style={{ backgroundColor: '#003399', padding: '8px', verticalAlign: 'top' }}>
                {visibleItems.includes(0) && (
                  <>
                    <p style={{ color: '#00ffff', fontWeight: 'bold' }}>MENU</p>
                    {['トップ', 'プロフィール', 'BBS', 'お気に入り', '日記', 'リンク集'].map((m, i) => (
                      <p key={i}><a href="#" style={{ color: '#ffff00' }}>■ {m}</a></p>
                    ))}
                  </>
                )}
              </td>
              <td style={{ padding: '12px', verticalAlign: 'top' }}>
                {visibleItems.includes(1) && (
                  <div>
                    <p style={{ color: '#00ffff', fontSize: '18px', fontWeight: 'bold' }}>★ {era.title} ★</p>
                    <p>{era.description}</p>
                    <hr style={{ borderColor: '#ffff00' }} />
                  </div>
                )}
                {visibleItems.includes(2) && (
                  <div>
                    <p style={{ color: '#ff8800', fontWeight: 'bold' }}>【技術スタック】</p>
                    <table style={{ border: '1px solid #ffff00', width: '100%' }}>
                      <tbody>
                        {era.techStack.map((t, i) => (
                          <tr key={i} style={{ backgroundColor: i % 2 === 0 ? '#000066' : '#000044' }}>
                            <td style={{ color: '#ffffff', padding: '4px' }}>・{t}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {visibleItems.includes(3) && (
                  <div style={{ marginTop: '12px' }}>
                    <p style={{ color: '#ff0000', fontWeight: 'bold' }}>【この時代のあるある】</p>
                    {era.quirks.map((q, i) => (
                      <p key={i} style={{ color: '#00ff00' }}>◆ {q}</p>
                    ))}
                  </div>
                )}
                {visibleItems.includes(4) && (
                  <div style={{ marginTop: '12px', border: '3px dashed #ff0000', padding: '8px' }}>
                    <p className="blink-text" style={{ color: '#ff0000', fontWeight: 'bold' }}>🚧 このサイトは現在建設中です 🚧</p>
                    <p style={{ color: '#ffff00' }}>訪問者数：<span style={{ color: '#00ff00' }}>00042867</span></p>
                  </div>
                )}
              </td>
            </tr>
            <tr>
              <td colSpan={2} style={{ backgroundColor: '#000033', textAlign: 'center', padding: '8px' }}>
                <span style={{ color: '#888888', fontSize: '12px' }}>
                  このページはNetscape Navigator 3.0で最適に表示されます / 推奨解像度: 800×600
                </span>
                <br />
                <button onClick={onClose} style={{ marginTop: '8px', background: '#ffff00', border: '2px solid #ff0000', padding: '4px 16px', cursor: 'pointer', fontWeight: 'bold' }}>
                  ◀ 博物館に戻る
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  if (era.id === 'flash-era') {
    return (
      <div className="exhibit-flash-era" style={{ ...style, minHeight: '500px' }}>
        <div className="flash-intro">
          <div className="flash-logo" style={{ color: era.style.accent }}>
            <div className="flash-spin">◈</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', letterSpacing: '4px' }}>{era.title.toUpperCase()}</div>
          </div>
          {visibleItems.includes(0) && (
            <div className="flash-warning" style={{ border: `2px solid ${era.style.accent}`, padding: '12px', margin: '16px 0' }}>
              <p style={{ color: era.style.accent }}>⚠ このサイトを表示するには</p>
              <p>Adobe Flash Player 8.0 以降が必要です</p>
              <a href="#" style={{ color: era.style.accent }}>→ Flashをダウンロード</a>
            </div>
          )}
          {visibleItems.includes(1) && (
            <div style={{ textAlign: 'left' }}>
              <p style={{ color: '#aaaaaa', fontSize: '13px' }}>{era.description}</p>
            </div>
          )}
          {visibleItems.includes(2) && (
            <div className="flash-nav" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', margin: '12px 0' }}>
              {['HOME', 'ABOUT', 'WORKS', 'CONTACT', 'BBS', 'GALLERY'].map((n, i) => (
                <button key={i} className="flash-btn" style={{
                  background: `linear-gradient(to bottom, ${era.style.accent}, #883300)`,
                  border: 'none',
                  color: '#ffffff',
                  padding: '6px 16px',
                  cursor: 'pointer',
                  fontFamily: era.style.font,
                  borderRadius: '4px',
                  fontWeight: 'bold',
                }}>{n}</button>
              ))}
            </div>
          )}
          {visibleItems.includes(3) && (
            <div style={{ border: '1px solid #444', padding: '12px', marginTop: '8px' }}>
              <p style={{ color: era.style.accent, fontWeight: 'bold' }}>この時代のトレンド</p>
              {era.quirks.map((q, i) => (
                <p key={i} style={{ color: '#cccccc', fontSize: '13px', margin: '4px 0' }}>◉ {q}</p>
              ))}
            </div>
          )}
          {visibleItems.includes(4) && (
            <div style={{ marginTop: '16px', textAlign: 'center' }}>
              <p style={{ color: '#888888', fontSize: '12px' }}>Copyright © 2004 All Rights Reserved. IE6推奨.</p>
              <button onClick={onClose} style={{
                marginTop: '8px',
                background: `linear-gradient(to bottom, ${era.style.accent}, #883300)`,
                border: 'none', color: '#fff', padding: '8px 20px', cursor: 'pointer',
                fontFamily: era.style.font, borderRadius: '4px', fontWeight: 'bold',
              }}>
                ← 博物館に戻る
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (era.id === 'web2-era') {
    return (
      <div className="exhibit-web2" style={{ ...style }}>
        <div className="web2-header" style={{
          background: 'linear-gradient(to bottom, #6ea8fe, #0d6efd)',
          color: '#fff', padding: '16px 24px', borderRadius: '8px 8px 0 0',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="web2-logo-circle" style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #fff, #aad4ff)', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }} />
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '22px' }}>{era.title}</div>
              <div style={{ fontSize: '13px', opacity: 0.9 }}>{era.subtitle}</div>
            </div>
          </div>
        </div>
        <div style={{ padding: '20px', background: '#f8f9fa' }}>
          {visibleItems.includes(0) && <p style={{ color: '#555' }}>{era.description}</p>}
          {visibleItems.includes(1) && (
            <div className="web2-tags" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', margin: '12px 0' }}>
              {era.techStack.map((t, i) => (
                <span key={i} style={{
                  background: 'linear-gradient(to bottom, #e8f4fe, #c8e0fe)',
                  border: '1px solid #a0c8fe', borderRadius: '12px',
                  padding: '3px 12px', fontSize: '13px', color: '#0d6efd',
                }}>{t}</span>
              ))}
            </div>
          )}
          {visibleItems.includes(2) && (
            <div style={{ margin: '16px 0' }}>
              <div style={{ fontWeight: 'bold', color: '#333', marginBottom: '8px' }}>この時代の特徴</div>
              {era.quirks.map((q, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 0', borderBottom: '1px solid #eee' }}>
                  <span style={{ color: '#ffd700', fontSize: '16px' }}>★</span>
                  <span style={{ color: '#555' }}>{q}</span>
                </div>
              ))}
            </div>
          )}
          {visibleItems.includes(3) && (
            <div style={{
              background: 'linear-gradient(to bottom, #fff, #f0f0f0)',
              border: '1px solid #ddd', borderRadius: '8px', padding: '12px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
            }}>
              <p style={{ fontWeight: 'bold', color: '#333', margin: '0 0 4px' }}>このページをRSSで購読</p>
              <div style={{ display: 'flex', gap: '8px' }}>
                {['RSS', 'Atom', 'JSON Feed'].map((f, i) => (
                  <button key={i} style={{
                    background: 'linear-gradient(to bottom, #ff9900, #cc6600)',
                    border: 'none', color: '#fff', padding: '4px 12px',
                    borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold',
                  }}>{f}</button>
                ))}
              </div>
            </div>
          )}
          <div style={{ marginTop: '16px', textAlign: 'center' }}>
            <button onClick={onClose} style={{
              background: 'linear-gradient(to bottom, #6ea8fe, #0d6efd)',
              border: 'none', color: '#fff', padding: '8px 24px',
              borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold',
              boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
            }}>
              ← 博物館に戻る
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Flat / Responsive era
  return (
    <div className="exhibit-flat" style={style}>
      <nav style={{ background: '#0d6efd', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: '#fff', fontWeight: 'bold', fontSize: '18px' }}>{era.title}</span>
        <span style={{ color: '#fff', fontSize: '24px', cursor: 'pointer' }}>☰</span>
      </nav>
      <div className="flat-hero" style={{ background: 'linear-gradient(135deg, #0d6efd, #6ea8fe)', color: '#fff', textAlign: 'center', padding: '40px 20px' }}>
        {visibleItems.includes(0) && (
          <>
            <h1 style={{ fontSize: '28px', fontWeight: '300', margin: '0 0 8px' }}>{era.subtitle}</h1>
            <p style={{ opacity: 0.9, maxWidth: '400px', margin: '0 auto 20px' }}>{era.description}</p>
            <button style={{ background: '#fff', color: '#0d6efd', border: 'none', padding: '12px 32px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
              詳しく見る
            </button>
          </>
        )}
      </div>
      <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
        {visibleItems.includes(1) && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', margin: '16px 0' }}>
            {era.techStack.map((t, i) => (
              <div key={i} style={{ background: '#f8f9fa', border: '1px solid #dee2e6', borderRadius: '4px', padding: '12px', textAlign: 'center' }}>
                <div style={{ color: '#0d6efd', fontWeight: 'bold', marginBottom: '4px' }}>●</div>
                <div style={{ fontSize: '13px', color: '#555' }}>{t}</div>
              </div>
            ))}
          </div>
        )}
        {visibleItems.includes(2) && (
          <div>
            <h3 style={{ color: '#212529', borderBottom: '2px solid #0d6efd', paddingBottom: '4px' }}>この時代の特徴</h3>
            {era.quirks.map((q, i) => (
              <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid #dee2e6', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#0d6efd' }}>›</span>
                <span style={{ color: '#555' }}>{q}</span>
              </div>
            ))}
          </div>
        )}
        {visibleItems.includes(3) && (
          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <button onClick={onClose} style={{ background: '#0d6efd', border: 'none', color: '#fff', padding: '10px 28px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              ← 博物館に戻る
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
