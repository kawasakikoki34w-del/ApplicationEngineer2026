function groupByTag(items: Array<{ name: string; tags: string[] }>): Record<string, string[]> {
    let list :string[]=[]
    for (const item of items){
        for (const item_1 of item.tags) {
            if (!list.includes(item_1)){
                list.push(item_1);//listに取りうるtagsの要素を抽出
            }
        }
    }
    const result:Record<string,string[]> ={};//回答をresultに入力していく
    for (const list_content of list){
        for (const item of items){
            if (result[list_content] === undefined ){
                result[list_content] = []//作られてなかったら、新しくリストを作る
            }
            if (item.tags.includes(list_content)){
                result[list_content].push(item.name)
            }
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
