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
    const prof = await( fetchUserProfile());
    const post = await(fetchUserPosts());
  return{
    profile:prof,
    posts:post
  }
}

(async () => {
    console.log(await fetchUserReport())
})(); 
