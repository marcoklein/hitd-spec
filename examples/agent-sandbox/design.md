# A coding agent on a shared server

**Draft for review · HITD v0.2** · Adapted from a real infrastructure design, narrowed to the choice of runtime.

## Goal and scope

I want a coding agent to work on one project on a server that also runs other applications. Can we use the existing server without giving the agent access to its other workloads? Remote access and deployment are separate decisions.

## Intended behavior

The agent can edit the project and run its tests. It cannot read other projects, access host credentials, or connect to host administration services.

## Decision

Use one container per project with gVisor. A separate virtual machine would let us give the agent its own guest operating system, but would add another system to maintain. The first question was whether gVisor would run on this server at all.

**First experiment: can it run here?** A disposable container ran under gVisor on the target server without KVM. That was enough to keep gVisor in the design. It told us little about which services the agent could reach.

**Second experiment: is the project isolated?** The test environment could still reach host services. We revised the design to require separate network restrictions. Starting a container successfully is insufficient evidence of isolation.

## Open questions and risks

**Before build:** The server owner decides whether to proceed with gVisor. Assume the existing server for planning only.

**Before release:** The implementer must demonstrate that project tests run while host administration services, host credentials, and other projects remain inaccessible. Until then, the sandbox is unsuitable for real projects.

**Approval: Pending.**
