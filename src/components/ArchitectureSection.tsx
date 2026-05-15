import { GitBranch, Layers3 } from "lucide-react";

const steps = [
  "开发者问题",
  "基于 mock API 文档做关键词检索",
  "OpenAI 兼容 LLM 生成回答",
  "生成可执行代码示例",
  "收集用户反馈",
  "反馈分类",
  "文档 / 产品负责人摘要",
];

export function ArchitectureSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-12 pt-4 sm:px-6 lg:px-8">
      <div className="rounded-lg border border-[#d7ded2] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-2">
          <Layers3 className="h-5 w-5 text-[#2f6f58]" aria-hidden="true" />
          <h2 className="text-xl font-semibold text-[#17201a]">关于 / 架构</h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-md border border-[#e1e6dd] bg-[#fbfcfa] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#526158]">
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              文本架构图
            </div>
            <div className="mt-4 space-y-2">
              {steps.map((step, index) => (
                <div key={step} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e7efe8] text-xs font-semibold text-[#2f6f58]">
                    {index + 1}
                  </span>
                  <p className="text-sm font-medium text-[#26352b]">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 text-sm leading-7 text-[#526158]">
            <p>
              这个演示有意使用本地 mock 文档和简单检索，让系统行为保持透明。在生产系统里，这一层可以替换成文档索引、向量检索、权限感知检索、分析看板和工作流集成。
            </p>
            <p>
              重点不是做一个通用聊天机器人，而是展示开发者体验工作流：回答要有文档依据，代码示例要帮助开发者真正接入 API，反馈要能转成负责人可以处理的行动项。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
