export function createSearchIndex(classrooms: Array<{ id: string; name: string }>) {
  return classrooms.map(c => ({ ...c }));
}
