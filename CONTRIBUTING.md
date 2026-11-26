# Contributing to Open SG BTT

Thank you for helping learners and foreign licence holders pass the Singapore Basic Theory Test (BTT)!

---

## 1. Golden Rules for Legal & Geometric Accuracy

Every contribution MUST strictly adhere to Singapore law and Left-Hand Traffic (LHT) / Right-Hand Drive (RHD) conventions (see [`docs/official-facts-sheet.md`](./docs/official-facts-sheet.md) for the full verified reference):

1. **Left-Hand Traffic (LHT) Geometry**:
   - Vehicles drive on the **LEFT** side of the road (`Lane 1` overtaking lane is on the **extreme RIGHT**; expressway exits and road shoulders are on the **LEFT**).
   - Roundabouts (`交通圈`) circulate **CLOCKWISE** (`顺时针`) — vehicles enter left and give way to traffic approaching from the **RIGHT**.
2. **Right-Hand Drive (RHD) Hand Signals**:
   - In Singapore, the driver sits on the **RIGHT** side of the cabin; manual driver hand signals extend the **RIGHT arm** out of the **RIGHT window**.
3. **Authentic SG BTT Question Format**:
   - Official BTT questions use **3 plausible options** (`options.length === 3`) with balanced `correctIndex` distribution across `0`, `1`, and `2`.
   - Always provide both accurate **Official Singapore English** (`en`) and **Simplified Chinese** (`zh`), plus an optional `cnDriverTrap` callout whenever Right-Hand-Traffic habits would mislead a driver.

---

## 2. Adding or Updating Questions

All questions conform to `BttQuestion` in [`src/types/schema.ts`](./src/types/schema.ts):

```ts
import type { BttQuestion } from '../../types/schema';

export const exampleQuestion: BttQuestion = {
  id: 'CNS-099',
  category: 'cn-to-sg-special-traps',
  stem: {
    en: 'At a signalised junction displaying a steady red traffic light with no green arrow and no slip road, may you turn left if the road is clear?',
    zh: '在亮红灯的交通灯路口（无绿色左转箭头，也无独立分流辅道），若道路畅通，你可以左转吗？',
  },
  options: [
    {
      en: 'Yes, after stopping and giving way to pedestrians and traffic from the right.',
      zh: '可以，停车让行人与右侧来车后即可左转。',
    },
    {
      en: 'No, turning left on a red light is strictly prohibited and counts as beating a red light.',
      zh: '不可以，红灯左转严令禁止，属于闯红灯违例（扣12分）。',
    },
    {
      en: 'Yes, between 11:00 PM and 7:00 AM when traffic is light.',
      zh: '可以，在晚 11:00 至早 7:00 车流稀少时段允许。',
    },
  ],
  correctIndex: 1,
  explanation: {
    en: 'In Singapore, turning left on a red light is strictly illegal unless a green left-turn arrow is illuminated or there is a separate channelised slip road governed by a Give Way sign.',
    zh: '在新加坡，红灯严禁直接左转（违者按闯红灯扣12分并罚款$400），除非亮起绿色左转箭头灯，或红绿灯前设有带让路标志(Give Way)的独立左转辅道。',
  },
  cnDriverTrap: {
    en: 'In Mainland China, turning right on a circular red light is allowed by default. Never mirror that habit to turning left on red in Singapore!',
    zh: '国内圆形红灯默认允许右转，千万不要在新加坡镜像套用成“红灯可以左转”！',
  },
  btdReference: 'BTD Ch. 5 & Ch. 8',
  visualId: 'scenario-red-light-no-left-turn',
  difficulty: 2,
  tags: ['red-light', 'left-turn', 'cn-trap'],
};
```

---

## 3. Adding Vector Signs or Scenarios

1. Add metadata (`VisualItemMeta`) to `src/visuals/catalog.ts` (or its modular sub-catalogs).
2. Add the corresponding responsive SVG case in `src/visuals/VisualRenderer.tsx` (`viewBox="0 0 200 200"` for signs; `viewBox="0 0 320 220"` for road markings and scenarios).

---

## 4. Pre-PR Validation Checklist

Before opening a Pull Request, run the full check suite locally:

```bash
npm run typecheck
npm test
npm run build
```

`tests/questionBank.test.ts` automatically verifies:
- Zero duplicate question IDs or visual IDs
- Valid `correctIndex` bounds and balanced answer distribution
- Non-empty bilingual `stem`, `options`, and `explanation`
- Every `visualId` referenced by any question exists in `VISUAL_MAP`
