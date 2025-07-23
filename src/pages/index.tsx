import { Text } from "@mantine/core";
import { type NextPage } from "next";
import Head from "next/head";

import FileUpload from "~/components/file-upload";
import FileList from "~/components/file-list";
import Chat from "~/components/chat";
import { useUserId } from "~/hooks";

const Home: NextPage = () => {
  const { userId } = useUserId();
  return (
    <>
      <Head>
        <title>Docuchat</title>
        <meta name="description" content="Chat with large documents" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <div className="w-full bg-blue-600 p-8">
        <h1 className="text-white text-3xl text-center">Docuchat</h1>
        <div className="w-1/3 mx-auto text-white">
          <h3><b>What is this?</b></h3>
          <p>Docuchat is a chat application similar to chatgpt where you can upload your documents and chat with its contents</p>

          <h3>How it works?</h3>
          <p>When you upload a document,Docuchat creates something called a <a href="https://en.wikipedia.org/wiki/Word_embedding">Vector Embedding</a> of your document <a href="https://platform.openai.com/docs/guides/embeddings"> using OpenAI&apos;s Gp4o-mini model </a> to understand your documents. It then stores this embedings in a <a href="https://weaviate.cloud">Vector database</a>. Your queries are embedded again using the api </p>
        </div>
      </div>
      <main className="">
        <div className="container flex h-screen">
          <div className="flex w-full max-w-sm flex-col bg-[#FBFBFB] p-4">
            <FileUpload />
            <FileList />
            <Text color="dimmed" size="xs" className="sticky bottom-0 mt-auto">
              {userId}
            </Text>
          </div>
          <div className="flex flex-1 flex-col">
            <Chat />
          </div>
        </div>
      </main>
    </>
  );
};

export default Home;
