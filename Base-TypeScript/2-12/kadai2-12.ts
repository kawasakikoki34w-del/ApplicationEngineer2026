interface UserProfile {
    id: number;
    name: string;
}
interface Postsummary {
    id: number;
    title: string;
}
interface UserReport {
    profile: UserProfile;
    posts: Postsummary[];
}
function delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function fetchUserProfile(): Promise<UserProfile> {
    await delay(500);
    return { id: 1, name: "Sample User" };
}
async function fetchUserPosts(): Promise<Postsummary[]> {
    await delay(500);
    return [
        { id: 1, title: "初めての投稿" },
        { id: 2, title: "Typescript メモ" },
    ];
}
async function fetchUserReport(): Promise<UserReport> {
    const profiledata = await fetchUserProfile();
    const postsdata = await fetchUserPosts();
    return { profile: profiledata, posts: postsdata };
}
async function fetch3UserReports() {
    console.time("fetch3UserReports");
    const [report1, report2, report3] = await Promise.all([
        fetchUserReport(),
        fetchUserReport(),
        fetchUserReport()
    ]);
    console.timeEnd("fetch3UserReports");
    return [report1, report2, report3];
}
(async () => {
    const results = await fetch3UserReports();
    console.dir(results, { depth: null }); 
})(); 