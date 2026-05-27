// 2.6 課題2
function groupByTags(items: Array<{name: string, tags: string[]}>): Record<string, string[]> {
    const res: Record<string, string[]> = {};
    for (const item of items) {
        for (const tag of item.tags) {
            if (tag in res) {
                res[tag]?.push(item.name);
            } else {
                res[tag] = [item.name];
            }
        }
    }
    return res;
}

const items = [
    {name: "Article", tags: ["tech", "typescript"]},
    {name: "Workshop", tags: ["tech"]},
    {name: "Memo", tags: []},
];
const grouped = groupByTags(items);
console.log(grouped);
