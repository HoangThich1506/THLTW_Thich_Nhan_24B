export function flattenCategories(tree) {
  return tree.flatMap((parent) => [
    {
      id: parent.id,
      label: parent.name,
    },
    ...(parent.children ?? []).map((child) => ({
      id: child.id,
      label: `— ${child.name}`,
    })),
  ]);
}