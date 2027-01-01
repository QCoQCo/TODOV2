<p align="center">
  <strong>📋 TODO LIST 2.0</strong>
</p>

<p align="center">
  <a href="#ko">🇰🇷 한국어</a>
  &nbsp;|&nbsp;
  <a href="#ja">🇯🇵 日本語</a>
</p>

---

<span id="ko"></span>

## 🇰🇷 한국어

### 프로젝트 소개

React + Vite로 구축한 할일 관리 웹 애플리케이션입니다. 사용자 인증, 태스크 CRUD, Google 로그인 연동 기능을 지원합니다.

K-Move 이전, 프론트엔드 수업을 듣던 시기에 프론트엔드부터 백엔드와 DB까지 혼자 풀스택으로 만든 개인 프로젝트입니다.

> ⚠️ **운영 종료**  
> AWS RDS(MySQL)로 운영했으나 비용 부담으로 인스턴스를 삭제하고 운영을 종료했습니다. 현재는 코드만 공개하며, 실행하려면 MySQL 서버를 직접 준비해야 합니다.

### 기술 스택

| 구분 | 기술 |
|------|------|
| 프론트엔드 | React, Vite |
| 백엔드 | Node.js, Express |
| 데이터베이스 | MySQL *(운영 당시 AWS RDS)* |

### 프로젝트 구조

```
TODOV2/
├── loc/          # 프론트엔드 (React + Vite)
├── bEnd/         # 백엔드 (Express)
│   ├── config/   # DB 설정
│   ├── routes/   # API 라우트
│   └── quary/    # SQL 스크립트
└── README.md
```

### 로그인 처리

- 비밀번호는 scrypt 해시로 저장합니다. 평문으로 저장된 계정은 로그인할 때 해시로 전환합니다.
- Google 로그인은 서버가 Google에 토큰을 확인한 뒤 가입된 이메일인지 조회합니다.

### 실행 방법

1. `bEnd/quary/db-restore.sql`을 MySQL에서 실행해 `todo_v2` 스키마와 테이블을 만듭니다.
2. 저장소 루트에 `.env` 파일을 만듭니다. 프론트엔드와 백엔드가 함께 사용합니다.

```env
DB_HOST=
DB_PORT=3306
DB_USER=
DB_PASSWORD=
DB_NAME=todo_v2
PORT=4000
VITE_API_URL=http://localhost:4000

# Google 로그인을 사용할 때만 필요
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=
VITE_GOOGLE_CLIENT_ID=
VITE_GOOGLE_REDIRECT_URI=
```

3. 프론트엔드와 백엔드를 각각 실행합니다.

```bash
# 프론트엔드
cd loc && npm install && npm run dev

# 백엔드
cd bEnd && npm install && npm run dev
```

### 알려진 한계

- 회원·할일 API에 로그인 확인이 없어, 그대로 온라인에 공개하면 안 됩니다.
- 아이디·비밀번호 찾기는 DB가 아니라 샘플 데이터(`loc/public/data/users.json`)를 조회합니다.
- 일부 import 경로와 실제 파일명의 대소문자가 달라 Linux에서는 프론트엔드 빌드가 실패합니다.

### 스크린샷

<p display='flex'>
  <img src='./리엑트과제-1.jpg' width='500px' height='auto'>
  <img src='./리엑트과제-2.jpg' width='500px' height='auto'>
</p>

---

<span id="ja"></span>

## 🇯🇵 日本語

### プロジェクト概要

React + Viteで構築したTodo管理Webアプリケーションです。ユーザー認証、タスクのCRUD、Googleログイン連携に対応しています。

K-Move参加以前、フロントエンドの授業を受けていた時期に、フロントエンドからバックエンド、DBまで一人でフルスタックで制作した個人プロジェクトです。

> ⚠️ **運用終了**  
> AWS RDS(MySQL)で運用していましたが、コスト負担のためインスタンスを削除し、運用を終了しました。現在はコードのみを公開しており、実行するにはMySQLサーバーを各自で用意する必要があります。

### 技術スタック

| 種類 | 技術 |
|------|------|
| フロントエンド | React, Vite |
| バックエンド | Node.js, Express |
| データベース | MySQL *(運用当時はAWS RDS)* |

### プロジェクト構成

```
TODOV2/
├── loc/          # フロントエンド (React + Vite)
├── bEnd/         # バックエンド (Express)
│   ├── config/   # DB設定
│   ├── routes/   # APIルート
│   └── quary/    # SQLスクリプト
└── README.md
```

### ログイン処理

- パスワードはscryptハッシュで保存します。平文で保存されたアカウントは、ログイン時にハッシュへ移行します。
- Googleログインは、サーバーがGoogleにトークンを確認したうえで、登録済みのメールアドレスかを照会します。

### 実行方法

1. `bEnd/quary/db-restore.sql` をMySQLで実行し、`todo_v2` スキーマとテーブルを作成します。
2. リポジトリのルートに `.env` ファイルを作成します。フロントエンドとバックエンドで共用します。

```env
DB_HOST=
DB_PORT=3306
DB_USER=
DB_PASSWORD=
DB_NAME=todo_v2
PORT=4000
VITE_API_URL=http://localhost:4000

# Googleログインを使用する場合のみ必要
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=
VITE_GOOGLE_CLIENT_ID=
VITE_GOOGLE_REDIRECT_URI=
```

3. フロントエンドとバックエンドをそれぞれ起動します。

```bash
# フロントエンド
cd loc && npm install && npm run dev

# バックエンド
cd bEnd && npm install && npm run dev
```

### 既知の制限

- ユーザー・タスクAPIにログイン確認がないため、このままオンラインで公開しないでください。
- ID・パスワード検索は、DBではなくサンプルデータ(`loc/public/data/users.json`)を参照します。
- 一部のimportパスと実際のファイル名で大文字・小文字が異なるため、Linuxではフロントエンドのビルドに失敗します。

### スクリーンショット

<p display='flex'>
  <img src='./리엑트과제-1.jpg' width='500px' height='auto'>
  <img src='./리엑트과제-2.jpg' width='500px' height='auto'>
</p>

---

<p align="center">
  <sub>
    <a href="#ko">🇰🇷 한국어</a>
    &nbsp;·&nbsp;
    <a href="#ja">🇯🇵 日本語</a>
  </sub>
</p>
