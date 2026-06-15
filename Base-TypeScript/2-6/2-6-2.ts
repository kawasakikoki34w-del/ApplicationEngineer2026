function groupByTag(items: Array<{ name: string; tags: string[] }>)
: Record<string, string[]>{
    const result :Record<string,string[]> ={};
    for (const item of items) {
        for (const tag of item.tags) {
            if (!result[tag]){
                result[tag]=[];
            }
            result[tag].push(item.name);
        }
    }   
    return result;
}

const items = [
  { name: "Article", tags: ["tech", "typescript"] },
  { name: "Workshop", tags: ["tech"] },
  { name: "Memo", tags: [] },
];
console.log(groupByTag(items));
// { tech: ['Article', 'Workshop'], typescript: ['Article'] }

