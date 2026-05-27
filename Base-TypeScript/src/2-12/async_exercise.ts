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
  return {profile: profile, posts: posts};
}

// (async () => {
//     const report = await fetchUserReport()
//     console.log(report);
// })();

(async () => {
  const start = Date.now();
  const promises: Promise<UserReport>[] = [];
  for (let i = 0; i < 3; i++) {
    promises.push(fetchUserReport());
  }
  Promise.all(promises).then(results => {
    results.forEach((v, i, a) => console.log(v));
  }).then(() => {
    const end = Date.now();
    console.log(end - start);
  });
})();