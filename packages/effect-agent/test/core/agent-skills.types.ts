import * as Skill from "effect/ai/Skill";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";

import * as Agent from "../../src/core/Agent.ts";

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Assert<A extends true> = A;

class BillingService extends Context.Service<BillingService, string>()(
  "skill-types/BillingService",
) {}

const refunds = Skill.make({
  frontmatter: {
    name: "refunds",
    description: "Check refund eligibility and approval requirements.",
  },
  instructions: "Read references/policy.md before deciding eligibility.",
  files: {
    "references/policy.md": "Refunds over $100 require approval.",
  },
});

const billing = Agent.make("billing", {
  input: Schema.String,
  output: Schema.String,
  instructions: "Help customers understand their refund eligibility.",
  toolkit: Toolkit.empty,
  skills: [refunds],
});

const plain = Agent.make("plain", {
  input: Schema.String,
  output: Schema.String,
  instructions: "Answer.",
  toolkit: Toolkit.empty,
});

const emptySkills = Agent.make("empty-skills", {
  input: Schema.String,
  output: Schema.String,
  instructions: "Answer.",
  toolkit: Toolkit.empty,
  skills: [],
});

const LookupInvoice = Tool.make("lookup_invoice", {
  parameters: Schema.Struct({ id: Schema.String }),
  success: Schema.String,
  dependencies: [BillingService],
});

const combined = Agent.make("combined", {
  input: Schema.String,
  output: Schema.String,
  updates: Schema.String,
  instructions: "Help with billing.",
  toolkit: Toolkit.make(LookupInvoice),
  skills: [refunds],
});

// Without skills, a custom app tool named load_skill still requires its handler.
const CustomLoad = Tool.make("load_skill", {
  parameters: Schema.Struct({ key: Schema.String }),
  success: Schema.String,
});

const customWithoutSkills = Agent.make("custom-without-skills", {
  input: Schema.String,
  output: Schema.String,
  instructions: "Use custom loader.",
  toolkit: Toolkit.make(CustomLoad),
});

const contextualDefinition = <A extends Agent.AnyDefinition>(definition: A) => definition;

const contextualWithSkills = contextualDefinition(
  Agent.make("contextual-skills", {
    input: Schema.String,
    output: Schema.String,
    instructions: () => Effect.succeed("Help."),
    toolkit: Toolkit.empty,
    skills: [refunds],
  }),
);

const proofs: [
  Assert<Equal<keyof Agent.Tools<typeof billing>, "load_skill" | "read_skill_file">>,
  Assert<Equal<keyof Agent.Tools<typeof plain>, never>>,
  Assert<Equal<keyof Agent.Tools<typeof emptySkills>, never>>,
  Assert<
    Equal<
      keyof Agent.Tools<typeof combined>,
      "lookup_invoice" | "emit_update" | "load_skill" | "read_skill_file"
    >
  >,
  Assert<
    Equal<Tool.Parameters<typeof billing.toolkit.tools.load_skill>, { readonly name: string }>
  >,
  Assert<
    Equal<
      Tool.Parameters<typeof billing.toolkit.tools.read_skill_file>,
      {
        readonly name: string;
        readonly path: string;
        readonly offset?: number;
        readonly limit?: number;
      }
    >
  >,
  Assert<Equal<Agent.DefinitionRequirements<typeof billing>, never>>,
  Assert<
    Equal<
      Agent.DefinitionRequirements<typeof combined>,
      Tool.Handler<"lookup_invoice"> | BillingService
    >
  >,
  Assert<
    Equal<Agent.DefinitionRequirements<typeof customWithoutSkills>, Tool.Handler<"load_skill">>
  >,
  Assert<Equal<Agent.DefinitionRequirements<typeof contextualWithSkills>, never>>,
] = [true, true, true, true, true, true, true, true, true, true];

export const verifySkillToolsAreTypedAndExcludedFromApplicationRequirements = () => {
  void proofs.every(Boolean);
};
