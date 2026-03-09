"use client";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-navy-900 font-bold text-sm">SP</span>
              </div>
              <div>
                <span className="text-white font-bold text-lg">STAY PREMIUM</span>
                <span className="text-navy-400 text-xs block -mt-1">VOUCHER</span>
              </div>
            </div>
            <p className="text-sm text-navy-400 leading-relaxed">
              日付指定なしの宿泊前売券で、
              <br />
              もっと自由なホテルステイを。
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-3 text-sm">サービス</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">プラン検索</a></li>
              <li><a href="#" className="hover:text-white transition-colors">マーケットプレイス</a></li>
              <li><a href="#" className="hover:text-white transition-colors">ご利用ガイド</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-3 text-sm">サポート</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">よくある質問</a></li>
              <li><a href="#" className="hover:text-white transition-colors">お問い合わせ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">利用規約</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-3 text-sm">会社情報</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">運営会社</a></li>
              <li><a href="#" className="hover:text-white transition-colors">プライバシーポリシー</a></li>
              <li><a href="#" className="hover:text-white transition-colors">特定商取引法に基づく表記</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-navy-800 mt-8 pt-8 text-center text-xs text-navy-500">
          <p>&copy; 2026 STAY PREMIUM VOUCHER. All rights reserved. (プロトタイプ)</p>
        </div>
      </div>
    </footer>
  );
}
