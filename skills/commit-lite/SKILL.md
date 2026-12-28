---
name: commit-lite
description: 스테이징된 변경을 읽고 Conventional Commits 형식의 한국어 커밋 메시지를 만들어 커밋한다. 사용자가 /commit-lite 로 직접 부를 때만 사용.
argument-hint: "[덧붙일 설명(선택)]"
disable-model-invocation: true
allowed-tools: Bash(git diff *) Bash(git commit *)
---

# 한국어 커밋 (라이트)

## 스테이징된 파일
!`git diff --cached --stat || true`

## 스테이징된 변경
!`git diff --cached || true`

## 사용자가 덧붙인 설명
$ARGUMENTS

## 지시사항
1. 스테이징된 변경이 없으면 커밋하지 말고 "`git add`로 올릴 파일을 먼저 골라 주세요"라고 안내하고 끝낸다. 직접 `git add`하지 않는다.
2. 비밀 키·토큰·`.env` 내용이 diff에 보이면 커밋하지 말고 어느 파일인지 알려 준다.
3. 아래 형식으로 메시지를 만든다.

```
<type>: <한국어 요약, 50자 이내, 마침표 없음>

- 왜 바꿨는지 1~2줄
```

   - type: `feat` 기능 / `fix` 버그 / `refactor` 구조 개선 / `docs` 문서 / `test` 테스트 / `chore` 설정·빌드
4. `git commit -m "<제목>" -m "<본문>"`으로 커밋하고, 커밋 해시와 제목을 한 줄로 알려 준다.
5. 푸시는 하지 않는다.
