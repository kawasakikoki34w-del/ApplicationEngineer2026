//課題1
interface UserProfile {
  id: number;
  name: string;
}

interface PostSummary {
  id: number;
  title: string;
}

interface UserReport {
  profile: UserProfile;
  posts: PostSummary[];
}


function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchUserProfile(): Promise<UserProfile> {
  await delay(500);
  return { id: 1, name: "Sample User" };
}

async function fetchUserPosts(): Promise<PostSummary[]> {
  await delay(500);
  return [
    { id: 1, title: "初めての投稿" },
    { id: 2, title: "TypeScript メモ" },
  ];
}

async function fetchUserReport(): Promise<UserReport> {
    const profile = await fetchUserProfile();
    const posts = await fetchUserPosts();
    return { profile, posts };
}

(async () => {
    console.log(await fetchUserReport())
})(); 
/*
{
  profile: { id: 1, name: 'Sample User' },
  posts: [ { id: 1, title: '初めての投稿' }, { id: 2, title: 'TypeScript メモ' } ]
}
*/

//課題2

async function loadReportsConcurrently(): Promise<UserReport[]> {
    const reportPromises = [fetchUserReport(), fetchUserReport(), fetchUserReport()];
    return Promise.all(reportPromises);
}

(async () => {
    console.time("loadReportsConcurrently");
    const results = await loadReportsConcurrently();
    console.log(results);
    console.timeEnd("loadReportsConcurrently");
})();