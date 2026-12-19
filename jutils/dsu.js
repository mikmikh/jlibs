export class DSU {
  constructor(n) {
    this.n = n;
    this.parent = [...new Array(n)].map((_, i) => i);
    this.rank = [...new Array(n)].map(() => 0);
  }
  find(lhs) {
    if (lhs !== this.parent[lhs]) {
      this.parent[lhs] = this.find(this.parent[lhs]);
    }
    return this.parent[lhs];
  }
  union(lhs, rhs) {
    lhs = this.find(lhs);
    rhs = this.find(rhs);
    if (lhs === rhs) {
      return false;
    }
    if (this.rank[lhs] < this.rank[rhs]) {
      this.parent[lhs] = rhs;
    } else if (this.rank[lhs] > this.rank[rhs]) {
      this.parent[rhs] = lhs;
    } else {
      this.parent[rhs] = lhs;
      this.rank[lhs]++;
    }
    return true;
  }
}
