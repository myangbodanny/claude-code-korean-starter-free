<p align="center">
  <img src="assets/banner.png" alt="코드한잔 · Claude Code 한국어 스타터 무료 샘플 — CLAUDE.md 템플릿 1개와 한국어 스킬 3개(/commit-lite, /review-lite, /explain-ko)" width="100%">
</p>

<p align="center">
  <a href="docs/FIRST-10-MINUTES.md"><b>10분 셋업 가이드</b></a> ·
  <a href="https://myangbodanny.github.io/claude-code-korean-starter-free/"><b>가이드 사이트</b></a> ·
  <a href="#들어-있는-것">들어 있는 것</a> ·
  <a href="#전체-킷과-비교">전체 킷과 비교</a> ·
  <a href="LICENSE">MIT</a>
</p>

# Claude Code 한국어 스타터 — 무료 샘플

Claude Code를 설치하고 <b>"CLAUDE.md에 뭘 쓰지?"</b>에서 멈췄다면, 복사해서 바로 쓰는 설정부터 시작하세요.
개인용 CLAUDE.md 템플릿 1개와 한국어 스킬 3개가 들어 있어요. 모든 주석과 출력은 한국어예요.

```text
❯ /commit-lite
✓ fix: 토큰 만료 시 재로그인
  - 만료된 토큰으로 API를 부르면 빈 화면이 뜨던 문제
  a1b2c3d · 푸시는 하지 않음
```

## 3단계로 써 보기

```bash
git clone https://github.com/myangbodanny/claude-code-korean-starter-free.git
cd claude-code-korean-starter-free

mkdir -p ~/.claude/skills
cp -n templates/CLAUDE.md ~/.claude/CLAUDE.md   # 이미 있으면 덮어쓰지 않아요
cp -R skills/* ~/.claude/skills/
```

그다음 내 프로젝트에서 `claude`를 켜고 `git add` → `/commit-lite`.
Windows 명령과 막힐 때 해결법은 [10분 셋업 가이드](docs/FIRST-10-MINUTES.md)에 있어요.
CLAUDE.md를 직접 고치거나 나만의 명령을 만들고 싶다면 [CLAUDE.md 작성법 예시](https://myangbodanny.github.io/claude-code-korean-starter-free/claude-md-writing-examples/)와 [커스텀 슬래시 커맨드 만들기](https://myangbodanny.github.io/claude-code-korean-starter-free/claude-code-custom-slash-command/)를 보세요.

## 들어 있는 것

- **[`templates/CLAUDE.md`](templates/CLAUDE.md)** — 모든 프로젝트에 적용할 개인 규칙. 한국어 답변, 결론 먼저, 밖으로 나가는 작업은 먼저 묻기.
- **[`/commit-lite`](skills/commit-lite/SKILL.md)** — 스테이징된 diff로 Conventional Commits 한국어 메시지를 만들어 커밋해요. 비밀 키가 보이면 멈추고, 직접 부를 때만 돌아요.
- **[`/review-lite`](skills/review-lite/SKILL.md)** — 커밋 전 변경을 정확성·보안 두 가지만 빠르게 봐요. "커밋 전에 봐줘"라고 해도 동작해요.
- **[`/explain-ko`](skills/explain-ko/SKILL.md)** — 파일·함수를 한 줄 요약 → 흐름 → 주의할 점 순서로 설명해요.
- **[첫 10분 셋업 가이드](docs/FIRST-10-MINUTES.md)** — 설치부터 첫 커밋까지, Windows 명령과 막힐 때 해결법 포함.

## 만들며 정한 원칙 세 가지

1. **CLAUDE.md는 짧게, 확인할 수 있는 규칙만.** "코드를 깔끔하게"보다 "실패하면 출력과 함께 알린다"가 지켜져요.
2. **되돌리기 어려운 스킬은 `disable-model-invocation: true`.** `/commit-lite`는 내가 부를 때만 돌아요. Claude가 알아서 커밋하지 않아요.
3. **컨텍스트는 `` !`명령` ``으로 미리 넣기.** 스킬이 시작될 때 `git diff --cached` 결과가 이미 들어 있어 조회 왕복이 줄어요. 실패해도 멈추지 않게 `|| true`를 붙였어요.

## 전체 킷과 비교

이 샘플은 유료 **Claude Code 한국어 스타터 킷**의 일부를 가볍게 만든 버전이에요. 팀에 들이거나 PR·리포트까지 한국어로 맞추려면 전체 킷을 보세요.

| | 샘플 | 전체 |
|---|:---:|:---:|
| 개인용 CLAUDE.md | ✓ | ✓ |
| 프로젝트용 CLAUDE.md | ✕ | 2종 |
| 커밋 스킬 | 라이트 | ✓ |
| 리뷰 스킬 | 라이트 | ✓ |
| 코드 설명 스킬 | ✓ | ✕ |
| PR 설명 스킬 | ✕ | ✓ |
| HTML 리포트 스킬 | ✕ | ✓ |
| 권한 설정 예시 | ✕ | ✓ |
| 셋업 가이드 | ✓ | ✓ |
| 실전 팁 10개 · 막힐 때 | ✕ | ✓ |
| 업데이트 | — | 1년 |
| 라이선스 | MIT | 한 팀 |
| 가격 | 무료 | $22 |

<sub>라이트 = 이 저장소의 `/commit-lite`(커밋만)·`/review-lite`(정확성·보안만). 전체 킷의 커밋 스킬(`/commit-ko`)은 scope·최근 커밋 스타일을 따라가고, 섞인 변경이면 커밋을 나누자고 제안해요. 리뷰 스킬(`/review-ko`)은 정확성·보안·성능·테스트·가독성을 심각도 3단계로 정리하고 기준 브랜치와 비교해요. PR 설명은 `/pr-ko`, 리포트는 `/report-html`(템플릿 포함), 권한 예시는 `.env` 읽기와 `git push`를 막아요. 프로젝트용 템플릿은 Next.js 프론트·FastAPI 백엔드 예시이고, 라이선스는 본인 또는 한 팀 사용(재배포 불가)이에요.</sub>

<p align="center">
  <a href="https://codehanjan.gumroad.com/l/claude-code-korean-starter-kit?ref=gn-sample"><b>☕ 전체 킷 보기 (Gumroad) →</b></a>
</p>

---

<sub>만든 곳: 코드한잔 (Code Hanjan) · <a href="https://github.com/myangbodanny">@myangbodanny</a> · 라이선스 <a href="LICENSE">MIT</a><br>
이 저장소는 Anthropic의 공식 제품이 아닌 개인 작업물이에요. Claude, Claude Code는 Anthropic의 상표예요. 명령 이름이 바뀌면 <a href="https://code.claude.com/docs">공식 문서</a>를 우선하세요.</sub>
