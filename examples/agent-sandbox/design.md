# A coding agent on a shared server

**Status: Draft for review · HITD v0.2**

Adapted from an infrastructure design, with the scope limited to runtime selection.

## Goal and scope

I want a coding agent to work on one project on a server that also runs other applications. Can we use the existing server without giving the agent access to its other workloads? Remote access and deployment are separate decisions.

## Intended behavior

The agent can edit the project and run its tests. It cannot read other projects, access host credentials, or connect to host administration services.

## Decision

Use one gVisor container per project with separate network restrictions. A virtual machine would give the agent its own guest operating system but add another system to maintain.

**Can gVisor run on this server?** A disposable container ran under gVisor without KVM. Network isolation remained untested.

**Is the project isolated?** The test environment could still reach host services. We added network restrictions to the design.

## Open questions and risks

**Before implementation:** The server owner decides whether to proceed with gVisor. Assume the existing server for planning only.

**Before release:** The implementer must demonstrate that project tests run while host administration services, host credentials, and other projects remain inaccessible. Until then, the sandbox is unsuitable for real projects.

**Approval: Pending.**
