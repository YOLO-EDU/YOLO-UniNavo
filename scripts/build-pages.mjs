import { fileURLToPath } from "node:url";
import { build } from "vite";

const base = "/YOLO-UniNavo/";
const source = fileURLToPath(new URL("../src/", import.meta.url));
const plannerCopy = [
  ["태율이의 한 주", "주간 리포트"],
  ["태율이의 한 달", "월간 리포트"],
  ["태율이가 수정한 계획", "내가 수정한 계획"],
  ["태율이만의 방향으로", "나만의 방향으로"],
  ["태율이만의 이야기를", "나만의 이야기를"],
  ["태율이만의 관심 대학을", "관심 대학을"],
  ["태율이에게 도움이 되는 시험 준비", "나에게 맞는 시험 준비"],
  ["태율이에게 맞는", "나에게 맞는"],
  ["태율이의 ", ""],
  ["태율이 기준", "내 점수"],
  ["선은 태율이 ", "선은 내 SAT "],
  ["태율이 ", "내 SAT "],
  ["Taeyul's week", "Weekly report"],
  ["Taeyul's month", "Monthly report"],
  ["Taeyul · SAT", "My SAT"],
  ["Taeyul ", "My SAT "],
];

function generalizeCopy(code) {
  for (const [from, to] of plannerCopy) code = code.replaceAll(from, to);
  return code;
}

await build({ base });
await build({
  base: `${base}planner/`,
  build: { outDir: "dist/planner", emptyOutDir: true },
  plugins: [
    {
      name: "uninavo-general-planner",
      enforce: "pre",
      transformIndexHtml: generalizeCopy,
      transform(code, id) {
        if (!id.startsWith(source) || !id.endsWith(".ts")) return;
        // The public planner has separate browser storage and no shared-record client.
        if (id === `${source}sync.ts`) {
          return `
            export async function startSync() {}
            export function noteWrite() {}
            export const syncStatus = () => "local";
            export const syncLabel = () => "이 기기에만 저장";
          `;
        }
        if (id === `${source}storage.ts`) {
          return code.replaceAll("uninavo:v1:", "uninavo:planner:v1:");
        }
        return generalizeCopy(code);
      },
      generateBundle(_, bundle) {
        for (const entry of Object.values(bundle)) {
          const content = entry.type === "chunk" ? entry.code : entry.source;
          if (typeof content === "string" && /태율|tae[\s-]?yul/i.test(content)) {
            this.error(`A personal name remains in ${entry.fileName}`);
          }
        }
      },
    },
  ],
});
