export interface Era {
  id: string;
  year: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  quirks: string[];
  loadDelay: number;
  style: {
    bg: string;
    text: string;
    accent: string;
    font: string;
    linkColor: string;
  };
}

export const ERAS: Era[] = [
  {
    id: 'early-web',
    year: '1991–1995',
    period: '黎明期',
    title: 'The Early Web',
    subtitle: 'インターネットの夜明け',
    description: 'HTML 1.0の時代。テキストが並ぶだけのシンプルなページ。画像すら珍しかった。CERNのティム・バーナーズ=リーが世界を変えた。',
    techStack: ['HTML 1.0', 'HTTP/0.9', 'NCSA Mosaic', 'モノクロモニター'],
    quirks: ['画像なし（テキストのみ）', 'リンクは全部青い下線', 'ページタイトルが全て大文字', 'スタイルシートという概念がない'],
    loadDelay: 4000,
    style: {
      bg: '#c0c0c0',
      text: '#000000',
      accent: '#0000ff',
      font: 'Times New Roman, serif',
      linkColor: '#0000ff',
    },
  },
  {
    id: 'table-era',
    year: '1996–2000',
    period: 'テーブルレイアウト時代',
    title: 'Table Layout Era',
    subtitle: 'アナログからデジタルへ',
    description: 'Netscape Navigator全盛期。テーブルタグでレイアウト、点滅するマーキーテキスト、GIFアニメが爆発的に普及。「建設中」の看板が定番。',
    techStack: ['HTML 3.2', 'Netscape Navigator', 'Internet Explorer 3', 'GIF89a'],
    quirks: ['点滅するテキスト（blink タグ）', '「建設中」バナー', 'カウンター付きページ', 'ネオンカラーの背景', '訪問者数カウンター'],
    loadDelay: 6000,
    style: {
      bg: '#000080',
      text: '#ffff00',
      accent: '#ff0000',
      font: 'Arial, sans-serif',
      linkColor: '#00ffff',
    },
  },
  {
    id: 'flash-era',
    year: '2001–2006',
    period: 'Flashの黄金時代',
    title: 'Flash Golden Age',
    subtitle: 'インタラクティブWebの夢',
    description: 'Adobe Flash全盛。派手なイントロアニメ、ローディング画面、「このサイトはFlashが必要です」。Web 2.0前夜のカオスな時代。',
    techStack: ['Flash 5-8', 'Internet Explorer 6', 'ActiveX', 'JavaScript 1.3'],
    quirks: ['スキップできないイントロアニメ', 'Flashゲームの全盛期', '「IE6を推奨します」の文字', 'マウスカーソルが勝手に変わる', 'ポップアップ広告'],
    loadDelay: 8000,
    style: {
      bg: '#1a1a1a',
      text: '#ffffff',
      accent: '#ff6600',
      font: 'Verdana, sans-serif',
      linkColor: '#ff9900',
    },
  },
  {
    id: 'web2-era',
    year: '2007–2012',
    period: 'Web 2.0 時代',
    title: 'Web 2.0 Era',
    subtitle: 'グラデーションと角丸の革命',
    description: 'RSSフィード、Ajax、グラデーションボタン、反射エフェクト。ユーザー参加型Webの誕生。iPhoneが登場しモバイル対応が課題に。',
    techStack: ['Ajax', 'jQuery', 'RSS', 'CSS 2.1', 'iPhone OS'],
    quirks: ['ピカピカのグラデーションボタン', '反射エフェクト', 'RSSフィード必須', '星形レーティング', 'ブログトラックバック'],
    loadDelay: 3000,
    style: {
      bg: '#f5f5f5',
      text: '#333333',
      accent: '#3b82f6',
      font: 'Helvetica, Arial, sans-serif',
      linkColor: '#2563eb',
    },
  },
  {
    id: 'responsive-era',
    year: '2013–2018',
    period: 'レスポンシブ・フラットデザイン時代',
    title: 'Flat & Responsive Era',
    subtitle: 'モバイルファーストの時代',
    description: 'Bootstrap、フラットデザイン、ハンバーガーメニュー。全てのサイトが似たように見え始める「デザインの均質化」時代。SPAの台頭。',
    techStack: ['Bootstrap', 'AngularJS', 'React 初期', 'CSS3', 'SVG'],
    quirks: ['全部同じBootstrapレイアウト', 'ハンバーガーメニュー', '無限スクロール', 'ヒーロー画像必須', 'パターン：ログイン → ダッシュボード'],
    loadDelay: 1500,
    style: {
      bg: '#ffffff',
      text: '#212529',
      accent: '#0d6efd',
      font: 'system-ui, -apple-system, sans-serif',
      linkColor: '#0d6efd',
    },
  },
];
