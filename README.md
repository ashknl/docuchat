# Docuchat
Docuchat allows you to chat with your documents with your LLM api.

## Usage and Installation
Clone the repo then:

1. Copy the .env.example into .env file and add the following variables:

```bash
WEAVIATE_HOST= # do not use https:// just the domain like bellingcat-xxx.weaviate.network
WEAVIATE_API_KEY=

# cloudflare r2
CLOUDFLARE_ACCOUNT_ID=
CLOUDFLARE_SECRET_KEY=
CLOUDFLARE_SECRET_ACCESS_KEY=

# open ai key
OPENAI_API_KEY=
```

Weaviate is an open source vector database where the documents are vectorized and indexed. You can install it locally or use their [free cloud](https://console.weaviate.cloud/).

Cloudflare R2 is a object storage solution compatible with AWS S3. They have a free tier of 10gb. [More info](https://www.cloudflare.com/products/r2/)

Signup for an OpenAI API key [here](https://platform.openai.com/)

1. Start the tool

```bash
npm run dev
```

## Tech Stack

This is a [T3 Stack](https://create.t3.gg/) project bootstrapped with `create-t3-app`.

- [Next.js](https://nextjs.org)
- [Tailwind CSS](https://tailwindcss.com)
- [tRPC](https://trpc.io)

Additional libraries:

- [Zustand](https://github.com/pmndrs/zustand)
- [Mantine UI](https://mantine.dev)
- [LangChain](https://js.langchain.com/docs/)
