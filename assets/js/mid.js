/* 中途採用：カード→モーダル詳細 */
(function(){
  const $ = (s, r=document)=> r.querySelector(s);
  const $$ = (s, r=document)=> Array.from(r.querySelectorAll(s));

  // ---- サンプル職種データ（文言は自由に編集OK） ----
  const ROLES = {
    'inside-sales': {
      title: 'インサイドセールス',
      overview: 'マーケティングと連携し、商談機会の最大化を担います。',
      duties: [
        'リードナーチャリング／架電・メールでの初回接点形成',
        '商談化率/KPIのモニタリングと改善',
        'SFA/CRM（例：Salesforce）でのデータ整備'
      ],
      must: [
        '法人顧客対応の経験（職種不問）',
        '基本的なITリテラシー（表計算/ビジネスメール）'
      ],
      plus: [
        'SaaS/IT商材の経験',
        'SalesforceやMAツールの運用経験'
      ]
    },
    'field-sales': {
      title: 'フィールドセールス',
      overview: '顧客課題の深掘りから提案・クロージングまで一気通貫で担当。',
      duties: [
        '商談設計（課題ヒアリング〜提案書作成）',
        '見積/契約/導入プロジェクトの並走',
        'リテンション/アップセル戦略の推進'
      ],
      must: [
        'IT/無形商材での提案営業経験',
        'ドキュメント作成力（提案書/見積）'
      ],
      plus: [
        'SI/基幹システムの提案経験',
        '大型案件の受注経験'
      ]
    },
    'sales-manager': {
      title: 'セールスマネージャー',
      overview: '戦略設計からメンバー育成、KPIマネジメントを推進。',
      duties: [
        'セールスプロセス設計・改善',
        'メンバーの育成/コーチング/評価',
        'パイプライン/KPIの可視化と意思決定'
      ],
      must: [
        '営業組織でのリーダー/マネジメント経験',
        '定量/定性に基づく意思決定力'
      ],
      plus: [
        '0→1/1→10フェーズのセールス組織立ち上げ',
        '部門横断プロジェクトの推進'
      ]
    },
    'dev-engineer': {
      title: '開発エンジニア',
      overview: '要件定義〜設計〜実装〜運用までをリード。',
      duties: [
        'Web/業務システムの設計・実装・レビュー',
        '品質担保（テスト/CI/CD）',
        '運用/改善の継続的な推進'
      ],
      must: [
        'いずれかの言語での開発経験（例：Java/JS/TS/Python 等）',
        'RDB/クラウド基礎知識'
      ],
      plus: [
        'SPA/モダンフロントエンド',
        'アーキテクチャ設計/技術選定の経験'
      ]
    },
    'inhouse-engineer': {
      title: '社内エンジニア',
      overview: '社内IT環境の整備・運用・自動化で生産性向上を実現。',
      duties: [
        '社内システムの運用/アカウント管理/ヘルプデスク',
        'SaaS連携やスクリプトによる自動化',
        'セキュリティ/ガバナンスの強化'
      ],
      must: [
        '社内IT/情報システムまたは近しい業務経験',
        '基本的なネットワーク/端末管理の知識'
      ],
      plus: [
        'Google Workspace/Intune などの運用',
        'スクリプト（Shell/PowerShell/Python 等）'
      ]
    },
    'infra-engineer': {
      title: 'インフラエンジニア',
      overview: 'クラウド/ネットワーク/セキュリティ基盤を設計・運用。',
      duties: [
        'クラウド基盤の設計/構築（例：AWS/Azure）',
        'ネットワーク/セキュリティの設計/運用',
        '監視/自動化/可観測性の整備'
      ],
      must: [
        'サーバ/ネットワークの設計/構築/運用経験',
        '監視/バックアップ/DRの基礎'
      ],
      plus: [
        'IaC（Terraform/Ansible 等）',
        'セキュリティ資格やクラウド認定'
      ]
    }
  };

  // ---- モーダル構築 ----
  const modal = $('#role-modal');
  const titleEl = $('#modal-title');
  const bodyEl = $('#modal-desc');
  let lastFocus = null;

  function openModal(key){
    const data = ROLES[key];
    if(!data) return;

    titleEl.textContent = data.title;
    bodyEl.innerHTML = `
      <p>${data.overview}</p>
      <h4>主な業務</h4>
      <ul>${data.duties.map(li=>`<li>${li}</li>`).join('')}</ul>
      <h4>必須スキル</h4>
      <ul>${data.must.map(li=>`<li>${li}</li>`).join('')}</ul>
      <h4>歓迎スキル</h4>
      <ul>${data.plus.map(li=>`<li>${li}</li>`).join('')}</ul>
    `;

    lastFocus = document.activeElement;
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';

    // フォーカスをモーダルへ
    const focusables = $$('#role-modal a, #role-modal button, #role-modal [tabindex]:not([tabindex="-1"])');
    setTimeout(()=> (focusables[0]||$('.modal-close')).focus(), 0);
  }

  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    if(lastFocus) lastFocus.focus();
  }

  // カード/ボタンから開く
  $$('.role-more').forEach(btn=> btn.addEventListener('click', (e)=>{
    const key = btn.dataset.open;
    openModal(key);
  }));

  // オーバーレイ/×で閉じる
  $$('#role-modal [data-close]').forEach(el=> el.addEventListener('click', closeModal));

  // Escで閉じる / Tabのフォーカストラップ
  document.addEventListener('keydown', (e)=>{
    if(modal.getAttribute('aria-hidden') === 'true') return;
    if(e.key === 'Escape'){ closeModal(); }
    if(e.key === 'Tab'){
      const focusables = $$('#role-modal a, #role-modal button, #role-modal [tabindex]:not([tabindex="-1"])');
      if(!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if(e.shiftKey && document.activeElement === first){ last.focus(); e.preventDefault(); }
      else if(!e.shiftKey && document.activeElement === last){ first.focus(); e.preventDefault(); }
    }
  });

  // Deep link: careers-mid.html#dev-engineer などで直接開く
  window.addEventListener('DOMContentLoaded', ()=>{
    const key = (location.hash||'').replace('#','');
    if(key && ROLES[key]) openModal(key);
  });
})();