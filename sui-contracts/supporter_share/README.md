# Supporter Share - Suiブロックチェーン スマートコントラクト

サポーター共有プラットフォームのためのSui Moveスマートコントラクトです。

## 概要

このコントラクトは、クリエイターとサポーターをつなぐ分散型プラットフォームを実現します。以下の機能を提供します:

- サポーター登録
- プラットフォームへの登録
- SUIトークンでのサポート送金
- プラットフォーム手数料管理(10%)
- サポート記録の自動生成

## コントラクト構造

### 主要な構造体

#### `Supporter`
サポーター情報を管理
- `name`: サポーター名
- `owner`: 所有者アドレス
- `total_support`: 総受領額
- `supporter_count`: サポーター数

#### `SupporterPlatform`
プラットフォーム全体を管理
- `supporters`: 登録サポーターのテーブル
- `total_supporters`: 総サポーター数
- `platform_balance`: プラットフォーム手数料残高
- `admin`: 管理者アドレス

#### `SupportRecord`
各サポートの記録
- `supporter_address`: サポーター対象アドレス
- `supporter_name`: サポーター名
- `amount`: 支援額
- `supporter`: サポート実施者アドレス
- `timestamp`: タイムスタンプ

## 主要機能

### 1. サポーター作成
```bash
sui client call \
  --package <PACKAGE_ID> \
  --module supporter_share \
  --function create_supporter \
  --args "My Creator Name"
```

### 2. プラットフォーム登録
```bash
sui client call \
  --package <PACKAGE_ID> \
  --module supporter_share \
  --function register_to_platform \
  --args <PLATFORM_OBJECT_ID>
```

### 3. サポート送信
```bash
sui client call \
  --package <PACKAGE_ID> \
  --module supporter_share \
  --function support_creator \
  --args <SUPPORTER_OBJECT_ID> <PLATFORM_OBJECT_ID> <COIN_OBJECT_ID>
```

### 4. プラットフォーム手数料引き出し(管理者のみ)
```bash
sui client call \
  --package <PACKAGE_ID> \
  --module supporter_share \
  --function withdraw_platform_fees \
  --args <PLATFORM_OBJECT_ID> <AMOUNT>
```

## ビルド方法

```bash
cd supporter_share
sui move build
```

## テスト

```bash
sui move test
```

## デプロイ

### 1. ローカルネットワーク
```bash
sui client publish --gas-budget 100000000
```

### 2. Testnet
```bash
sui client publish --gas-budget 100000000
```

### 3. Mainnet
```bash
sui client publish --gas-budget 100000000
```

## セキュリティ機能

- 管理者のみがプラットフォーム手数料を引き出し可能
- 不正な金額の検証
- 残高不足の検証

## 手数料構造

- プラットフォーム手数料: 10%
- クリエイター受取: 90%

## 開発環境

- Sui CLI: 1.60.0
- Move Edition: 2024.beta
- Framework: Sui Framework (mainnet)

## ライセンス

このプロジェクトはオープンソースです。

## サポート

問題や質問がある場合は、Issueを作成してください。
