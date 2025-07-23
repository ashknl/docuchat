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

This tool uses the [Weaviate](https://weaviate.cloud) vector store for indexing and storing the vector embeddings which are then used by the LLM for answering queries. Set it up locally or start a free cluster.

Also sign up for cloudflare and OpenAI (or another openai compatible) API.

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
