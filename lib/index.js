import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "新家验收";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "new_home_check",
    description: "新家验收：按参数返回搬家搬迁方案。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const items = ["水电表读数记录", "门窗开关灵活", "墙面地面有无裂缝", "水龙头/马桶试水", "电路插座试电", "燃气阀门检查", "空调/热水器试机", "钥匙数量核对"];
  return { output: { checkList: items, note: "新家验收：先记录水电表→检查门窗墙面→试水电燃→试家电→核对钥匙；发现问题拍照留存找房东/中介。" } };
})(args),
  }));
}

export { apply, inject, name };
