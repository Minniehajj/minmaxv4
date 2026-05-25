import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { HomeClient } from "@/components/HomeClient";
import { getAllPostSlugs, getAllPosts } from "@/lib/fetch/getPosts";

export async function generateMetadata(): Promise<Metadata> {
  // fetch data
  const allPosts = await getAllPosts(false);

  // optionally access and extend (rather than replace) parent metadata

  const firstImage = allPosts[0]?.heroImage?.url;

  return {
    title: "Welcome to MinMaxBlog.com",
    openGraph: firstImage ? { images: [firstImage] } : undefined,
    description:
      "Check out the latest in hard hitting articles about Magic: The Gathering!",
  };
}

const Home = async () => {
  const { isEnabled } = await draftMode();
  const allPosts = await getAllPosts(isEnabled);
  const { totalPages } = await getAllPostSlugs(isEnabled);
  const heroPost = allPosts[0];
  const morePosts = allPosts.slice(1);

  if (!heroPost) {
    return (
      <main className="mx-auto flex w-full max-w-7xl flex-col px-4 pt-12 pb-12">
        <p>No articles found.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col pt-2 pb-12">
      <HomeClient
        heroPost={heroPost}
        morePosts={morePosts}
        totalPages={totalPages}
      />
    </main>
  );
};
export default Home;
