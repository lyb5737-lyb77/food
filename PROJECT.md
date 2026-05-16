# 오늘의 레시피 (CookLog) — 프로젝트 인수인계 문서

> 태블릿 최적화 한국어 실시간 요리 기록 앱. 조리하면서 타이머·재료 투입량을 실시간으로 기록하고, 나중에 그 기록을 레시피 가이드로 활용한다.

---

## 1. 기술 스택

| 항목 | 버전 | 비고 |
|------|------|------|
| React | 19.2 | StrictMode 사용 |
| TypeScript | 6.0 | strict |
| Vite | 8.0 | `npm run dev` / `npm run build` |
| Tailwind CSS | 3.4 | `tailwind.config.js` 커스텀 테마 |
| Zustand | 5.0 | persist 미들웨어 (localStorage) |
| Framer Motion | 12.x | AnimatePresence — `mode="wait"` **금지** (React 19 + FM12 버그) |
| React Router | 7.x | BrowserRouter, Outlet 구조 |

### 개발 서버
```bash
npm run dev     # http://localhost:5173
npm run build   # 타입체크 + 빌드
```

---

## 2. 디자인 토큰 (Tailwind 커스텀 색상)

```
cream       #FFF8F0   전체 배경
peach       #FFD6A5   보조 배경, 테두리
coral       #FF8B6B   주요 액션(선택, 버튼)
coral-dark  #E56A4E
mint        #A8E6CF   보조 강조
butter      #FFE08C   타이머 바, 이어하기 배너
cocoa       #6B4F3A   기본 텍스트
cocoa-soft  #9A8472   보조 텍스트
alert       #FF6B6B   위험/완료 알림
```

`rounded-3xl = 1.5rem`, `rounded-4xl = 2rem`  
`shadow-card`, `shadow-btn` 커스텀 정의됨  
`min-h-touch = 72px` — 터치 영역 최소 높이

폰트: **Noto Sans KR** (index.html에서 Google Fonts 로드)

---

## 3. 라우팅 구조

```
AppLayout (Outlet)
├── /              HomeScreen
├── /maker         MakerScreen  (레시피 제작 마법사)
├── /recipes       RecipeListScreen
├── /recipes/:id   RecipeDetailScreen
├── /cook/:id      CookGuideScreen  (저장된 레시피 따라하기)
├── /cook/:id/finish  CookFinishScreen
└── /settings      SettingsScreen
```

`AppLayout`은 `useTimerTick()` (500ms interval tick)과 `useFontScale()`을 전역 실행한다.  
상단 `TopBar` + 타이머 실행 중일 때 표시되는 `MiniTimerBar`가 레이아웃에 포함된다.

---

## 4. 타입 정의 (`src/types/index.ts`)

### 핵심 타입

```typescript
type CookMethod = 'boil'|'steam'|'simmer'|'stirfry'|'deepfry'|'grill'|'mix'|'marinate'
type IngredientCategory = 'meat'|'vegetable'|'seafood'|'grain'|'dairy'|'etc'
type SeasoningCategory  = 'salty'|'sweet'|'sour'|'spicy'|'umami'|'oil'|'etc'
type MakerPhase = 'title'|'ingredients'|'seasonings'|'method-select'|'cooking'|'satisfaction'|'done'
type TimerStatus = 'idle'|'running'|'paused'|'finished'
```

### 주요 인터페이스

**RecipeItemRef** — 레시피에 사용된 재료/조미료 참조
```typescript
interface RecipeItemRef {
  refId: ID; name: string; emoji: string
  kind: 'ingredient' | 'seasoning'
  prepMethod?: string   // 준비방법 (얇게 썰기, 다지기 등)
}
```

**AddedItem** — 조리 중 투입 기록 (시점 포함)
```typescript
interface AddedItem {
  id: ID; refId: ID; kind: 'ingredient'|'seasoning'
  name: string; emoji: string; amount: number; unit: string
  atSecond: number   // 0 = 조리 시작 전, >0 = 경과 초
}
```

**CookStep** — 실제 조리 단계 기록
```typescript
interface CookStep {
  id: ID; order: number; method: CookMethod
  waterMl?: number
  plannedDurationSec: number; actualDurationSec: number; extendedSec: number
  addedItems: AddedItem[]
}
```

**GuideStep** — CookStep에서 변환된 안내 단계 (RecipeDetailScreen, CookGuideScreen에서 사용)
```typescript
interface GuideStep {
  id: ID; order: number; method: CookMethod
  title: string; instruction: string
  initialItems: AddedItem[]     // atSecond === 0인 항목
  timingEvents: GuideTimingEvent[]  // atSecond > 0인 항목 → 타이밍 안내
  timerSec: number; waterMl?: number
}
```

**MakerDraft** — 제작 중인 레시피 임시 데이터
```typescript
interface MakerDraft {
  recipeId: ID; title: string; emoji: string
  ingredients: RecipeItemRef[]; seasonings: RecipeItemRef[]
  steps: CookStep[]
  currentStepDraft?: Partial<CookStep>   // 현재 조리 중인 단계
  satisfaction: number; comment: string; createdAt: ISODate
}
```

---

## 5. 상태 관리 (Zustand Stores)

### useMakerStore — 레시피 제작 마법사

`localStorage key: cooklog:maker`  
`partialize: { draft, phase }` (persist)

**phase 상태 머신:**
```
title → ingredients → seasonings → method-select → cooking → satisfaction → done
                                        ↑                         ↓
                                     (단계 완료 후 되돌아옴)
```

**주요 액션:**
- `startNew()` — 새 draft 생성, phase='title'
- `toggleIngredient(def)` / `toggleSeasoning(def)` — 재료/조미료 추가·제거
- `setPrepMethod(refId, method)` — 재료 준비방법 설정 (빈 문자열 → undefined)
- `beginStep(method)` — currentStepDraft 생성, phase='cooking'
- `setStepConfig(cfg)` — waterMl, plannedDurationSec 등 설정
- `addItemToStep(item)` — 투입 기록 추가
- `commitStep(actualSec)` — currentStepDraft → steps 배열에 추가, phase='method-select'
- `setSatisfaction(n, comment?)` — 만족도 설정
- `finishAndSave()` — buildRecipe() → useRecipeStore.add(), phase='done'

### useCatalogStore — 재료·조미료 카탈로그

`localStorage key: cooklog:catalog`  
`partialize: { customIngredients, customSeasonings }` (persist)  
**custom merge 함수 필수** — Zustand 5 persist의 Object.assign merge는 getter를 처리 못함

```typescript
// merge 함수가 allIngredients/allSeasonings를 재계산
merge: (persisted, current) => ({
  ...current,
  customIngredients, customSeasonings,
  allIngredients: [...DEFAULT_INGREDIENTS, ...customIngredients],
  allSeasonings:  [...DEFAULT_SEASONINGS,  ...customSeasonings],
})
```

**주요 액션:**
- `addCustomIngredient(name, emoji, category)` — defaultUnit: 'g'
- `addCustomSeasoning(name, emoji, category)` — defaultUnit: 'ml'

### useTimerStore — 멀티 타이머 엔진

persist 없음 (메모리 전용)

**드리프트 보정:** `startedAtEpoch`(epoch ms) 기반으로 `tick()`에서 `remainingSec` 계산  
pause 시 남은 시간을 `durationSec`으로 재설정 → resume 시 새 epoch 기준으로 재계산

**주요 액션:**
- `create(opts)` → timerId 반환
- `start(id)` / `pause(id)` / `resume(id)` / `finish(id)` / `remove(id)`
- `addTime(id, sec)` — 완료 후 연장 (+1분/+3분/+5분)
- `tick()` — 500ms마다 `useTimerTick` hook에서 호출, 완료 시 소리·진동

### useRecipeStore — 레시피 저장소

`localStorage key: cooklog:recipes`

**주요 액션:**
- `add(r)` / `update(id, patch)` / `remove(id)` / `getById(id)`
- `search(q, filter?, sort?)` — 제목 검색 + 조리법 필터 + 정렬(newest/satisfaction/name)

### useSettingsStore

`localStorage key: cooklog:settings`  
`fontScale: 'normal'|'large'|'xlarge'` / `soundEnabled` / `soundId` / `vibrationEnabled`

---

## 6. 제작 모드 화면 흐름 (MakerScreen)

`MakerScreen`이 phase에 따라 컴포넌트를 교체. `AnimatePresence`로 슬라이드 전환.  
**주의:** `AnimatePresence`에 `mode="wait"` 절대 금지 (React 19 StrictMode + FM12 버그 — enter 애니메이션 실행 안 됨).

```
TitleStep         요리 제목 + 이모지 입력
IngredientStep    재료 선택 (카테고리별) + 준비방법 지정
SeasoningStep     조미료 선택 (카테고리별)
MethodSelectStep  조리법 선택 (끓이기/볶기/...)
CookingStep       실시간 조리 + 타이머 + 투입 기록
SatisfactionStep  만족도 슬라이더 + 코멘트 → 저장
```

---

## 7. CookingStep 상세 동작

가장 복잡한 컴포넌트. `src/components/maker/CookingStep.tsx`

### 조리 전 단계 (`!started`)
- 물량 Stepper (method.usesWater인 경우)
- 조리 시간 Stepper (method.usesTimer인 경우)
- **재료 탭 / 조미료 탭** — 선택한 모든 재료·조미료 목록 표시, 수량 입력
  - 재료: `Stepper` (unitStep: ea→1, ml→5, g→50)
  - 조미료: "안 넣기" + `SEASONING_ML_PRESETS` [0.5, 1.25, 2.5, 5, 15ml] 프리셋 버튼
- "▶ 시작하기!" → `handleStart()` 호출

### handleStart()
1. `setStepConfig({ waterMl, plannedDurationSec })`
2. `recordItems(draftIng, 'ingredient', preIngAmt, 0)` — amount > 0인 항목만 addItemToStep
3. `recordItems(draftSea, 'seasoning', preSeaAmt, 0)`
4. `create({ label, durationSec })` → `start(id)` — 타이머 시작
5. `startTimeRef.current = Date.now()` — elapsed 계산 기준

### 조리 중 단계 (`started`)
- **[🥦 재료] [🧂 조미료]** 토글 버튼 — 클릭 시 해당 패널 열림 (같은 버튼 클릭 → 닫힘)
- 패널 열렸을 때: 전체 재료/조미료 목록 + 수량 입력 + "지금 투입 기록하기" 버튼
  - 버튼: `hasAnyAddAmt`가 false이면 disabled
  - 기록 시 `elapsed` 초를 `atSecond`로 저장
- 패널 닫혔을 때: 📋 조리 로그 (투입된 항목 시간순)
- 오른쪽 패널: TimerCircle + [⏸ 일시정지 / ▶ 재개] + [✓ 단계 완료]

### 단계 완료 → handleFinish()
- 타이머 remove
- `commitStep(elapsed)` — 실제 소요시간 기록
- phase가 'method-select'로 돌아감 → 추가 단계 선택 또는 만족도 단계로

---

## 8. 데이터 변환 (`src/lib/recipeTransform.ts`)

`buildRecipe(draft)` — MakerDraft → Recipe

```
CookStep.addedItems
  ├── atSecond === 0  → GuideStep.initialItems (지금 넣을 것)
  └── atSecond > 0   → GuideStep.timingEvents (N분 후: X 넣기)
```

`generateInstruction(step, initialItems)` — 조리법별 한국어 안내 문장 자동 생성  
`pickEmoji(draft)` — 첫 번째 조리법 또는 재료 이모지를 레시피 대표 이모지로 사용

---

## 9. 데이터 파일

### `src/data/methods.ts`
8가지 `CookMethod`의 메타데이터. `usesWater`, `usesTimer` 플래그 포함.

### `src/data/ingredients.ts`
`DEFAULT_INGREDIENTS: IngredientDef[]` — 카테고리별 기본 재료 목록  
`INGREDIENT_CATEGORY_LABEL` — 카테고리 한국어 레이블

### `src/data/seasonings.ts`
`DEFAULT_SEASONINGS: SeasoningDef[]` — 기본 조미료 목록  
`SEASONING_ML_PRESETS = [0.5, 1.25, 2.5, 5, 15] as const`  
`ML_PRESET_LABELS` — ml → 한국어 레이블 (5ml = "1티스푼", 15ml = "1테이블스푼")

### `src/data/prepMethods.ts`
`PREP_METHODS_BY_CATEGORY` — IngredientCategory별 준비방법 목록  
`PREP_METHODS_BY_ID` — 특정 재료 ID별 세부 오버라이드 (양파, 마늘, 돼지고기 등)  
`getPrepMethods(ingredientId, category)` — ID 오버라이드 우선, 없으면 카테고리 기본값

---

## 10. 공통 컴포넌트

| 컴포넌트 | 설명 |
|----------|------|
| `BigButton` | `variant: primary\|secondary\|danger\|ghost`, `fullWidth`, `disabled`. min-h 72px |
| `Stepper` | ＋/− 버튼 + 값 표시 + 단위. `min/max/step` props |
| `Chip` | 선택 가능한 태그 버튼. `size: sm\|md\|lg`. 선택 시 coral, ✓ 뱃지 |
| `Modal` | AnimatePresence 모달. `size: sm\|md\|lg`. 배경 클릭으로 닫기 |
| `EmptyState` | 빈 상태 표시. title + description + action |
| `Mascot` | SVG 마스코트. `mood: cook\|cheer\|sleep\|think`. `bounce` prop |
| `CategoryRail` | 수직 카테고리 탭 레일 |

### 타이머 컴포넌트
| 컴포넌트 | 설명 |
|----------|------|
| `TimerCircle` | SVG 원형 프로그레스 타이머. `remainingSec/totalSec/status/size` props |
| `TimerAlertModal` | 타이머 완료 시 자동 표시 모달. +1/+3/+5분 연장 또는 완료 |
| `MiniTimerBar` | 상단 레이아웃에 실행 중인 타이머 표시 |

### 카탈로그/제작 컴포넌트
| 컴포넌트 | 설명 |
|----------|------|
| `AddCustomItemModal` | 커스텀 재료/조미료 추가 모달. 이모지 팔레트 + 이름 + 카테고리 |
| `PrepMethodPicker` | 재료별 준비방법 선택. 프리셋 칩 + 직접 입력(Enter/Escape) |
| `AddItemModal` | (구형, 미사용) CookingStep이 인라인 UI로 대체함 |

---

## 11. 유틸리티

### `src/lib/time.ts`
- `formatMMSS(sec)` → "MM:SS"
- `formatDuration(sec)` → "N분 M초"
- `formatAmount(amount, unit)` → 5ml="1티스푼", 15ml="1테이블스푼", g/ea 포맷
- `now()` → ISO 날짜 문자열

### `src/lib/id.ts`
- `uuid()` → crypto.randomUUID()

### `src/lib/sound.ts`
- `playSound(soundId)` — Web Audio API로 소리 재생
- `vibrate(pattern)` — navigator.vibrate

---

## 12. 알려진 이슈 및 주의사항

1. **`AnimatePresence mode="wait"` 금지** — React 19 StrictMode + Framer Motion 12 조합에서 enter 애니메이션이 실행되지 않는 버그. `MakerScreen.tsx`에서 이미 제거됨. 다른 곳에도 추가하지 말 것.

2. **Zustand 5 + persist custom merge 필수** — `useCatalogStore`에서 `allIngredients`/`allSeasonings`는 persist하지 않고 custom `merge` 함수에서 재계산. persist된 customIngredients/customSeasonings를 바탕으로 초기화. 이 패턴을 깨면 재부팅 시 카탈로그가 비어 보이거나 JS getter 문제 발생.

3. **`AddItemModal.tsx`는 데드코드** — CookingStep이 인라인 UI로 전환되면서 더 이상 사용되지 않음. 추후 삭제 가능.

4. **타이머 epoch 기반 드리프트 보정** — `startedAtEpoch`를 저장해 두고 `tick()`에서 `Date.now() - startedAtEpoch`로 실제 경과시간을 계산. pause 시 남은 시간을 `durationSec`으로 재설정해 오차 누적 방지.

5. **Windows 환경 개발** — PowerShell에서 `&`는 셸 특수문자. 백그라운드 실행 시 `Start-Process` 사용 필요.

---

## 13. 미완성/향후 작업

### 기능적으로 미완성인 부분

- **`SettingsScreen` 글자 크기** — `useSettingsStore`에 `fontScale` 설정은 있으나 실제 적용 로직(`useFontScale` hook)의 구현이 불명확. 확인 필요.
- **`useTimerStore.setSoundConfig`** — SettingsScreen의 소리 설정이 TimerStore의 `setSoundConfig`를 호출해야 동기화됨. 현재 별개로 관리되어 실제 소리 재생 시 useSettingsStore 값을 반영하는지 확인 필요.
- **`CookGuideScreen` 타이머** — 단계 변경 시 이전 타이머를 remove하지 않고 새 타이머를 생성함. 연속 사용 시 고아 타이머 발생 가능. `useEffect` cleanup에서 이전 timerId를 remove해야 함.

### 원래 로드맵의 미완성 Phase

- **Phase 6**: 애니메이션 polish (페이지 전환 개선), 태블릿 QA (화면 회전 대응), 가로 모드 경고

### 개선 아이디어
- 재료 목록에 검색/필터 추가 (현재 카테고리 탭만 있음)
- 레시피 수정 기능 (현재 보기/삭제만 가능)
- 레시피 JSON 가져오기 (내보내기는 있음)
- 조미료 양 단위 다양화 (현재 ml 프리셋 고정)
- 재료별 단위 변경 기능 (현재 defaultUnit 고정)

---

## 14. 파일 구조 요약

```
src/
├── App.tsx                          라우터 설정
├── main.tsx                         진입점 (StrictMode)
├── types/index.ts                   모든 타입 정의
├── data/
│   ├── ingredients.ts               기본 재료 목록
│   ├── seasonings.ts                기본 조미료 목록 + ML_PRESET_LABELS
│   ├── methods.ts                   CookMethod 메타데이터
│   └── prepMethods.ts               준비방법 데이터 + getPrepMethods()
├── store/
│   ├── useMakerStore.ts             제작 마법사 상태
│   ├── useCatalogStore.ts           재료/조미료 카탈로그 (custom merge 중요)
│   ├── useRecipeStore.ts            레시피 저장소
│   ├── useTimerStore.ts             멀티 타이머 엔진
│   └── useSettingsStore.ts          앱 설정
├── lib/
│   ├── id.ts                        uuid()
│   ├── time.ts                      formatMMSS, formatAmount, now()
│   ├── sound.ts                     playSound, vibrate
│   ├── recipeTransform.ts           buildRecipe (MakerDraft → Recipe)
│   └── instructionGen.ts            generateInstruction (조리법별 안내 문장)
├── hooks/
│   ├── useTimerTick.ts              500ms 타이머 tick
│   └── useFontScale.ts              글자 크기 적용
├── screens/
│   ├── HomeScreen.tsx               홈 (이어하기 배너)
│   ├── MakerScreen.tsx              제작 마법사 컨테이너
│   ├── RecipeListScreen.tsx         검색/정렬 목록
│   ├── RecipeDetailScreen.tsx       레시피 상세 + 가이드 타임라인
│   ├── CookGuideScreen.tsx          단계별 따라하기 + 타이머
│   ├── CookFinishScreen.tsx         조리 완료 축하
│   └── SettingsScreen.tsx           글자크기/소리/데이터 내보내기
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx            TopBar + MiniTimerBar + Outlet
│   │   ├── TopBar.tsx               상단 바
│   │   └── MiniTimerBar.tsx         실행 중 타이머 미니 표시
│   ├── common/
│   │   ├── BigButton.tsx            주요 CTA 버튼
│   │   ├── Stepper.tsx              ＋/− 수량 입력
│   │   ├── Chip.tsx                 선택 태그
│   │   ├── Modal.tsx                공통 모달
│   │   ├── EmptyState.tsx           빈 상태
│   │   └── Mascot.tsx               캐릭터 SVG
│   ├── catalog/
│   │   ├── CategoryRail.tsx         카테고리 탭 레일
│   │   └── AddCustomItemModal.tsx   커스텀 재료/조미료 추가
│   ├── maker/
│   │   ├── TitleStep.tsx            제목/이모지 입력
│   │   ├── IngredientStep.tsx       재료 선택 + 준비방법
│   │   ├── SeasoningStep.tsx        조미료 선택
│   │   ├── MethodSelectStep.tsx     조리법 선택
│   │   ├── CookingStep.tsx          실시간 조리 (핵심)
│   │   ├── SatisfactionStep.tsx     만족도 입력
│   │   ├── PrepMethodPicker.tsx     재료별 준비방법 선택
│   │   ├── StepProgressBar.tsx      phase 진행 표시
│   │   └── AddItemModal.tsx         (미사용, 삭제 가능)
│   ├── recipe/
│   │   └── RecipeCard.tsx           목록용 카드
│   └── timer/
│       ├── TimerCircle.tsx          원형 타이머 SVG
│       └── TimerAlertModal.tsx      완료 알림 모달
```
