
import BaseLayout from "@/components/layouts/BaseLayout";
import BasePage from "@/components/BasePage";
import Link from "next/link";
import { useGetPosts } from '@/actions';
// import { useGetData } from '@/actions';

const Portfolios = () => {

  // const { posts, error, loading } = useGetPosts();
  // const { data, error, loading } = useGetData('/api/v1/posts');
  const { data, error, loading } = useGetPosts();

  console.log({ data, error, loading })

  const renderPosts = (posts) => {
    return posts.map(post =>
      <li key={post.id}>
        <Link href={`/portfolios/${post.id}`}>

          {post.title}

        </Link>
      </li>
    )
  }
  return (
    <BaseLayout>
      <BasePage>
        <h1>I am portfolios page</h1>
        {loading &&
          <p>Loading data...</p>
        }
        {data &&
          <ul>
            {renderPosts(data)}
          </ul>
        }
        {error &&
          <div className="alert alert-danger">{error.message}</div>
        }
      </BasePage>
    </BaseLayout>
  )
}


// Portfolios.getInitialProps = async () => {
//   let posts = [];
//   try {
//     const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
//     posts = res.data;
//   } catch (e) {
//     console.error(e);
//   }

//   return { posts: posts.slice(0, 10) };
// }

export default Portfolios;