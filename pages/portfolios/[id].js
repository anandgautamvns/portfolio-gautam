import BaseLayout from "@/components/layouts/BaseLayout";
import BasePage from "@/components/BasePage";
import { useRouter } from "next/router";
import axios from "axios";
import { useGetData, useGetPostById } from '@/actions';

const Portfolio = () => {
  const router = useRouter();

  // const { data: portfolio, error, loading } = useGetData(router.query.id ? `/api/v1/posts/${router.query.id}` : null);
  const { data: portfolio, error, loading } = useGetPostById(router.query.id);

  return (
    <BaseLayout>
      <BasePage>
        {loading && <p>Loading Data...</p>}
        {error && <div className="alert alert-danger">{error.message}</div>}
        {portfolio &&
          <>
            <h1>I am Portfolio page</h1>
            <h1>{portfolio.title}</h1>
            <p>BODY: {portfolio.body}</p>
            <p>ID: {portfolio.id}</p>
          </>
        }
      </BasePage>
    </BaseLayout>
  )
}

// Portfolio.getInitialProps = async ({ query }) => {
//   let post = {};

//   try {
//     const res = await axios.get(`https://jsonplaceholder.typicode.com/posts/${query.id}`);
//     post = res.data;
//   } catch (e) {
//     console.error(e);
//   }

//   return { portfolio: post };
// }

export default Portfolio;