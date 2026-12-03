import type { Root } from 'test-renderer';

// React internals (stable across React 18/19): fiber tags of components that run user code, and
// the PerformedWork flag React sets on a fiber whose render function actually ran this commit.
const COMPONENT_TAGS = new Set([0, 1, 11, 15]);
const HOST_ROOT_TAG = 3;
const PERFORMED_WORK = 1;

interface FiberLike {
  tag: number;
  flags: number;
  child: FiberLike | null;
  sibling: FiberLike | null;
  return: FiberLike | null;
  alternate: FiberLike | null;
  stateNode: unknown;
}

interface FiberRootLike {
  current: FiberLike;
}

const findFiberRoot = (root: Root): FiberRootLike | null => {
  const first = root.container.children.find((node) => typeof node !== 'string');
  let fiber = (typeof first === 'object' ? first.unstable_fiber : null) as FiberLike | null;
  while (fiber && fiber.tag !== HOST_ROOT_TAG) fiber = fiber.return;
  return fiber ? (fiber.stateNode as FiberRootLike) : null;
};

// Same walk React DevTools uses to highlight updates: a subtree whose child pointer did not change
// was bailed out as a whole and is skipped.
const countRendered = (fiber: FiberLike | null): number => {
  let count = 0;
  for (let node = fiber; node; node = node.sibling) {
    const isMount = node.alternate === null;
    if (COMPONENT_TAGS.has(node.tag) && (isMount || (node.flags & PERFORMED_WORK) !== 0)) {
      count += 1;
    }
    if (isMount || node.child !== node.alternate?.child) count += countRendered(node.child);
  }
  return count;
};

/** Number of component functions/classes that rendered in the last commit of `root`. */
export const countLastCommitRenders = (root: Root) => {
  const fiberRoot = findFiberRoot(root);
  return fiberRoot ? countRendered(fiberRoot.current.child) : Number.NaN;
};
