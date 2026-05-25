import { draftMode } from "next/headers";
import { PaginatedClient } from "@/components/PaginatedClient";
import { getAllPostSlugs, getAllPosts } from "@/lib/fetch/getPosts";

const PaginatedPage = async ({
  params,
}: {
  params: Promise<{ page: string }>;
}) => {
  const { page } = await params;
  const currentPage = Number(page);
  const { isEnabled } = await draftMode();
  const allPosts = await getAllPosts(isEnabled, currentPage);
  const { totalPages } = await getAllPostSlugs(isEnabled);
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col pt-2 pb-12">
      <PaginatedClient
        posts={allPosts}
        totalPages={totalPages}
        params={{ page: currentPage }}
      />
    </main>
  );
};
export default PaginatedPage;
