export class SearchEngine {
  constructor(private classrooms: Array<{ id: string; name: string }>) {}

  search(query: string) {
    return this.classrooms.filter(c =>
      c.id.includes(query) || c.name.includes(query)
    );
  }
}
