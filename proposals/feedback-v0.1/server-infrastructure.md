# Server infrastructure: a successful start is a limited result

A small test showed that a container runtime worked on the intended server.
A follow-up check showed that the test environment could still reach host
services, so the design called for additional isolation. The design was still
awaiting approval; the tests did not establish production readiness. See the
[agent sandbox example](../../examples/agent-sandbox/design.md).

**Takeaway:** Test one assumption at a time during design, record what the
result changes, and leave the unproven part visible (§2).
