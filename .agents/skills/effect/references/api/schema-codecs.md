# Typed Schema codecs

- **Match the call-site type.** Use typed decode when the input is the schema's `Encoded` type and typed encode when it is the schema's `Type`. Pick the `Effect`, `Sync`, `Exit`, `Option`, `Result`, or `Promise` variant from installed declarations.
- **Reserve unknown codecs for truly unknown values.** Use them only for untyped JSON, external messages, or persistence results whose declared type is `unknown`. Never use an unknown codec to bypass a static `Schema.Class` mismatch; construct or map the proper value first.
- **Document justified suppressions locally.** Keep any required lint-suppression explanation at the untyped boundary rather than duplicating it across contract consumers.
