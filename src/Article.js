import React from "react";
const img_posted = ".srcimg";
const Article = ({ article }) => {
  return (
    <div>
      <p>id：{article.id}</p>
      <p>記事：{article.title}</p>
      <p>内容：{article.comment}</p>
      <img src={img_posted && "¥" && article.img} />
    </div>
  );
};

export default Article;
