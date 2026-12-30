# Operations software: split the review and name the gates

One change separated server behavior from its operator UI. The UI could be
reviewed against the server contract even though the two shipped together. A
separate import design distinguished implementation approval, test acceptance,
and production cutover. Its notes reported that native acceptance was still
open; local tests alone did not establish it.

**Takeaway:** Split where a part can be reviewed and approved independently;
separate delivery is unnecessary (§2). State which stage each unresolved issue
blocks so design approval does not imply readiness for release (§5).
