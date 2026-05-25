import { draftMode } from "next/headers";
import { PaginatedClient } from "@/components/PaginatedClient";
import {
  getAllPostSlugsByAuthor,
  getAllPostsByAuthor,
} from "@/lib/fetch/getPosts";

const AuthorPosts = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const { isEnabled } = await draftMode();
  const posts = await getAllPostsByAuthor(slug, 1, isEnabled);
  const { totalPages } = await getAllPostSlugsByAuthor(slug, isEnabled);

  return (
    <main className="pt-2 pb-12">
      <PaginatedClient
        posts={posts}
        totalPages={totalPages}
        params={{ slug }}
      />
    </main>
  );
};

export default AuthorPosts;
