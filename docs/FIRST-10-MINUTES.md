# 첫 10분 셋업 가이드

> 목표: 이 샘플의 CLAUDE.md 1개와 스킬 3개를 깔고, 내 프로젝트에서 `/commit-lite`를 한 번 돌려 보기.
> 기준: Claude Code 공식 문서(code.claude.com/docs, 2026년 12월 확인). 버전에 따라 메뉴 이름이 다를 수 있어요.

## 0. 준비물 (1분)

- Claude Code가 포함된 Claude 플랜(Pro·Max·Team·Enterprise) 또는 Anthropic Console 계정
- Git

## 1. Claude Code 설치 (2분)

이미 설치했다면 `claude --version`으로 확인만 하고 넘어가세요.

```bash
# macOS · Linux · WSL
curl -fsSL https://claude.ai/install.sh | bash
```

```powershell
# Windows PowerShell
irm https://claude.ai/install.ps1 | iex
```

설치 후 아무 프로젝트 폴더에서 `claude`를 실행해 로그인하세요. 문제가 있으면 `claude doctor`.

## 2. 샘플 받기 (30초)

```bash
git clone https://github.com/myangbodanny/claude-code-korean-starter-free.git
cd claude-code-korean-starter-free
```

## 3. CLAUDE.md 넣기 (2분)

CLAUDE.md는 Claude가 **세션을 시작할 때마다 읽는 규칙 파일**이에요.

```bash
mkdir -p ~/.claude
# 이미 파일이 있으면 덮어쓰지 않아요(-n). 그때는 필요한 줄만 옮겨 붙이세요.
cp -n templates/CLAUDE.md ~/.claude/CLAUDE.md
```

Windows: `Copy-Item templates\CLAUDE.md $HOME\.claude\CLAUDE.md` (이미 있으면 먼저 내용을 확인하세요)

파일을 열어 `## 내 환경`의 `<꺾쇠>` 부분만 고치면 돼요.

## 4. 스킬 설치 (1분)

```bash
mkdir -p ~/.claude/skills
cp -R skills/* ~/.claude/skills/
```

Windows: `Copy-Item -Recurse skills\* $HOME\.claude\skills\`

Claude Code를 켜 둔 상태라면 재시작한 뒤 `/skills`로 `commit-lite`, `review-lite`, `explain-ko`가 보이는지 확인하세요.

## 5. 써 보기 (3분)

내 프로젝트 폴더로 가서:

```bash
cd ~/my-app
claude
```

1. **코드 설명** — `/explain-ko src/main.ts` (아무 파일이나)
2. **커밋 전 확인** — 파일 하나를 고친 뒤 `/review-lite`
3. **커밋** — `git add <파일>` 후 `/commit-lite`
   → `fix: 로그인 토큰 만료 처리` 같은 메시지로 커밋되고, 푸시는 하지 않아요.

| 스킬 | 언제 부르나 | Claude가 알아서 부를 수 있나 |
|---|---|---|
| `/commit-lite` | `git add` 후 | 아니요. 직접 부를 때만 (`disable-model-invocation: true`) |
| `/review-lite` | 커밋 전 | 예. "커밋 전에 봐줘"라고 해도 동작 |
| `/explain-ko` | 처음 보는 코드 | 예. "이 코드 설명해줘"라고 해도 동작 |

커밋처럼 되돌리기 어려운 스킬은 직접 부를 때만 돌게 막아 두었어요. Claude가 알아서 커밋하는 일을 막기 위해서예요.

## 막힐 때

- **스킬이 목록에 안 보여요** → 폴더 구조가 `~/.claude/skills/<이름>/SKILL.md`인지 확인(파일 이름 대문자). 그다음 재시작.
- **CLAUDE.md를 안 따르는 것 같아요** → `/memory`로 어떤 파일이 로드됐는지 확인. 규칙을 더 짧고 구체적으로 바꿔 보세요.
- **커밋 메시지가 영어로 나와요** → 최근 커밋이 모두 영어인 저장소일 수 있어요. `/commit-lite 한국어로`처럼 덧붙여 보세요.

## 다음 단계

- 같은 지시를 세 번 쳤다면 스킬로 만들 때예요. 이 폴더의 `SKILL.md`를 복사해 고치는 게 가장 빨라요.
- 막아야 하는 건 CLAUDE.md가 아니라 `settings.json`의 `permissions.deny`에 두세요. CLAUDE.md는 "지침"이고 권한은 "강제"예요.
- 공식 문서: [메모리(CLAUDE.md)](https://code.claude.com/docs/en/memory) · [스킬](https://code.claude.com/docs/en/skills) · [설정·권한](https://code.claude.com/docs/en/settings)
