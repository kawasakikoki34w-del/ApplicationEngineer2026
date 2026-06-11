
(async () => {
  console.log(await fetchUserReport())
})();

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
  return {
    profile,
    posts
  }
}
async function loadReportsConcurrently(): Promise<UserReport[]> {
  // fetchUserReport を 3 回呼び出し、1.5 秒以内にすべて resolve させてください。
  console.time()
  const that = await Promise.all([
    fetchUserReport(),
    fetchUserReport(),
    fetchUserReport()
  ])
  console.log(console.timeEnd())
  return that
}
loadReportsConcurrently()