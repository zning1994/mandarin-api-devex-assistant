import { Bot, FileCode2, Route, ShieldCheck } from "lucide-react";

export function Hero() {
  const capabilities = [
    { icon: Bot, label: "中文 API 问答" },
    { icon: Route, label: "本地文档检索" },
    { icon: FileCode2, label: "代码示例生成" },
    { icon: ShieldCheck, label: "反馈分类流转" },
  ];

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pb-8 pt-8 sm:px-6 lg:px-8 lg:pt-12">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c9d4c4] bg-white/75 px-3 py-1 text-sm font-medium text-[#2f6f58]">
            <span className="h-2 w-2 rounded-full bg-[#2f6f58]" />
            OpenAI 兼容 API 演示
          </div>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-normal text-[#122018] sm:text-5xl lg:text-6xl">
              中文 API 开发者体验助手
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-[#526158]">
              这个演示帮助中文开发者理解 API 文档、生成代码示例，并把反馈整理成文档和产品团队可以处理的改进事项。
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-lg border border-[#d7ded2] bg-white/80 p-4 shadow-sm"
              >
                <Icon className="mb-4 h-5 w-5 text-[#2f6f58]" aria-hidden="true" />
                <p className="text-sm font-semibold text-[#26352b]">{item.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
