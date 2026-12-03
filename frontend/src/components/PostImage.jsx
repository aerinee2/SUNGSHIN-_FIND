import { useState } from "react";
import { CategoryIcon } from "./CategoryIcon";

// 게시물 사진 (#68)
// 사진이 없거나(image: null) 불러오다 실패하면 물건 종류 아이콘으로 대신 보여줌
export function PostImage({ post, iconSize = 52, className = "" }) {
  const [broken, setBroken] = useState(false);

  if (!post.image || broken) {
    return <CategoryIcon category={post.category} size={iconSize} strokeWidth={iconSize > 40 ? 1.3 : 1.5} />;
  }
  return (
    <img
      src={post.image}
      alt={`${post.title} 사진`}
      className={`post-image ${className}`}
      loading="lazy"
      onError={() => setBroken(true)}
    />
  );
}
