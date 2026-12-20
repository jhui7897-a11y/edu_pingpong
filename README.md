# 슬기로운 핑퐁체험 단계별 학습 웹사이트

인공지능과 자율주행을 배우고, 핑퐁로봇 드로잉봇과 오토카를 조립·연결·코딩하는 수업을 단계별로 따라갈 수 있는 정적 웹사이트입니다.

## 구성

- `index.html` — 전체 학습 내용 (AI · 자율주행 · 로봇 코딩 가이드)
- `.nojekyll` — GitHub Pages에서 Jekyll 처리를 건너뛰기 위한 파일

## 로컬에서 실행하기

빌드 도구가 필요 없습니다. 폴더에서 간단한 웹 서버를 실행하세요.

```bash
cd edu_pingpong
python3 -m http.server 8000
```

브라우저에서 `http://localhost:8000` 을 열면 됩니다. `index.html`을 파일로 바로 열어도 대부분 동작하지만, 진행 기록 저장(localStorage)은 웹 서버나 GitHub Pages에서 여는 쪽이 안정적입니다.

## GitHub에 올리고 Pages 켜기

저장소 이름은 `edu_pingpong`입니다.

1. 이 폴더의 파일들을 `edu_pingpong` 저장소의 `main` 브랜치 루트에 올립니다. (`index.html`이 저장소 맨 위에 있어야 합니다.)
2. GitHub 저장소에서 **Settings > Pages**로 이동합니다.
3. **Build and deployment**의 Source를 **Deploy from a branch**로 선택합니다.
4. Branch를 **main**, 폴더를 **/ (root)** 로 선택하고 **Save**를 누릅니다.
5. 잠시 뒤 Pages 주소가 표시됩니다. 보통 `https://<GitHub 사용자 이름>.github.io/edu_pingpong/` 형태입니다.

> 주의: 비공개(private) 저장소에서 GitHub Pages를 사용할 수 있는지와 사이트 공개 범위는 계정 요금제에 따라 달라질 수 있습니다. 학생 사진 등 공개하면 안 되는 내용이 없는지, 공개 범위를 먼저 확인하세요.

## 학습 기능

- 왼쪽 목차에서 단계로 바로 이동, 단계 이름 검색
- 이전/다음 버튼과 키보드 방향키(←/→) 이동
- 단계별 완료 체크와 진행률 표시 (브라우저 localStorage에 저장)
- 모바일 반응형 화면, 인쇄 시 전체 단계 출력
