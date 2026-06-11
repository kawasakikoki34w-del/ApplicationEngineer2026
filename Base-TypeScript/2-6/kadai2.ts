const items = [
  { name: "Article", tags: ["tech", "typescript"] },
  { name: "Workshop", tags: ["tech"] },
  { name: "Memo", tags: [] },
];
function groupByTag(items: Array<{ name: string; tags: string[] }>): Record<string, string[]>{
    const sort:Record<string, string[]> = {};
    for (const item of items){
        for(const tag of item.tags){
            if (sort[tag]===undefined){
                sort[tag]=[];
            }
            sort[tag].push(item.name);
        }
    }
    return sort;
}
console.log(groupByTag(items));