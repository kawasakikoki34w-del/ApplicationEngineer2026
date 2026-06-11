console.time("処理時間");

(async () => {const results = await Promise.all([
    fetchUserReport(),
    fetchUserReport(),
    fetchUserReport(),
])
    console.log(results);
    console.timeEnd("処理時間");
})(); 

/*
{
  profile: { id: 1, name: 'Sample User' },
  posts: [ { id: 1, title: '初めての投稿' }, { id: 2, title: 'TypeScript メモ' } ]
}
*/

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
  // ここを実装する
  const userprofile = await fetchUserProfile();
  const postsummary = await fetchUserPosts();
  return {
    profile: userprofile,
    posts: postsummary
  };
}

