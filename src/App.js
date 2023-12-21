import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useForm } from "react-hook-form";

function App() {
  const [articles, setArticles] = useState([
    { id: "", title: "", comment: "", img: "" },
  ]);
  
  const [file, setFile] = useState(null);
  const { register, handleSubmit } = useForm();
  const onSubmit = async (data) => {
    setArticles({
      id: uuidv4(),
      title: data.title,
      comment: data.comment
    });
    const formData = new FormData();
    formData.append('file', file);

    fetch('http://localhost:3001/upload', {
      method: 'POST',
      body: formData,
    })
      .then(response => response.json())
      .then(data => {
        console.log('Upload successful:', data);
      })
      .catch(error => {
        console.error('Error uploading file:', error);
      });


  };


  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    const image = `<img src=${URL.createObjectURL(selectedFile)}>`
    document.getElementById("preview").innerHTML = image
  };

  
  return (
   

    <>
      <div>プレビュー
      <p>{articles.id}</p>
      <p>{articles.title}</p>
      <p>{articles.comment}</p>
      <div id="preview"></div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        
        <input type="text" id="title" {...register("title")} />
        <input type="text" id="comment" {...register("comment")} />
        <p>画像</p>
        <p>（ファイル形式はjpeg, png, jpgのみアップロード可能です。）</p>

        <label>画像アップロード </label>
        <input type="file" accept="image/*" onChange={handleFileChange} />

        <button type="submit">記事を追加</button>
        <button>削除</button>
      </form>
      <script src="main.js"></script>
    </>
  );
}

export default App;
