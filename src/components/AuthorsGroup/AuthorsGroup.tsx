import type { FC } from "react";
import { AuthorImage } from "../AuthorImage";
import type { AuthorGroupProps } from "./AuthorsGroup.types";

export const AuthorsGroup: FC<AuthorGroupProps> = ({ authors, className }) => {
  return authors?.map((author, index) => {
    return (
      <div className={className} key={index}>
        <AuthorImage {...author} />
      </div>
    );
  });
};
